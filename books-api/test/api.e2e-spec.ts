import { type INestApplication, ValidationPipe, VersioningType } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';

describe('Week02 Lab APIs (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/v1/equipments', () => {
    it('GET /v1/equipments returns 10 items with default pagination meta', async () => {
      const res = await request(app.getHttpServer()).get('/v1/equipments').expect(200);
      expect(res.body.data).toHaveLength(10);
      expect(res.body.meta).toEqual({
        page: 1,
        limit: 10,
        total: 10,
        totalPages: 1,
      });
    });

    it('GET /v1/equipments caps limit at 50 and filters type+status', async () => {
      const capRes = await request(app.getHttpServer())
        .get('/v1/equipments?page=1&limit=999')
        .expect(200);
      expect(capRes.body.meta.limit).toBe(50);

      const filterRes = await request(app.getHttpServer())
        .get('/v1/equipments?type=camera&status=available')
        .expect(200);
      expect(filterRes.body.data.length).toBeGreaterThan(0);
      for (const item of filterRes.body.data) {
        expect(item.type).toBe('camera');
        expect(item.status).toBe('available');
      }
    });

    it('GET /v1/equipments returns 400 for invalid type or status', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments?type=drone')
        .expect(400);
      expect(res.body).toHaveProperty('statusCode', 400);
      expect(res.body).toHaveProperty('message');
    });

    it('GET /v1/equipments/search?q= searches name case-insensitively', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments/search?q=SONY')
        .expect(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].name).toContain('Sony');
    });

    it('GET/POST/PATCH/DELETE /v1/equipments full lifecycle', async () => {
      await request(app.getHttpServer()).get('/v1/equipments/999').expect(404);

      const created = await request(app.getHttpServer())
        .post('/v1/equipments')
        .send({
          name: 'Canon XA60',
          type: 'camera',
          status: 'available',
          pricePerDay: 900,
          year: 2567,
        })
        .expect(201);
      const id = created.body.id;

      const updated = await request(app.getHttpServer())
        .patch(`/v1/equipments/${id}`)
        .send({ status: 'borrowed' })
        .expect(200);
      expect(updated.body.status).toBe('borrowed');

      await request(app.getHttpServer()).delete(`/v1/equipments/${id}`).expect(204);
      await request(app.getHttpServer()).get(`/v1/equipments/${id}`).expect(404);
    });
  });

  describe('/v1/menus', () => {
    it('GET /v1/menus filters shop and maxPrice together', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus?shop=Pa%20Lek&maxPrice=60')
        .expect(200);
      expect(res.body.data.length).toBeGreaterThan(0);
      for (const item of res.body.data) {
        expect(item.shop.toLowerCase()).toContain('pa lek');
        expect(item.price).toBeLessThanOrEqual(60);
      }
    });

    it('GET /v1/menus returns 400 for invalid maxPrice', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus?maxPrice=-1')
        .expect(400);
      expect(res.body).toHaveProperty('statusCode', 400);
      expect(res.body).toHaveProperty('message');
    });

    it('GET /v1/menus/search?q= searches name and shop case-insensitively', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/menus/search?q=CHA%20YEN')
        .expect(200);
      expect(res.body.data.length).toBe(2);
    });

    it('POST/PATCH/DELETE /v1/menus and 400 validation', async () => {
      await request(app.getHttpServer())
        .post('/v1/menus')
        .send({ name: 'Bad', shop: 'Shop', category: 'snack', price: 5, spicyLevel: 9 })
        .expect(400);

      const created = await request(app.getHttpServer())
        .post('/v1/menus')
        .send({
          name: 'Green Curry',
          shop: 'Pa Lek Kitchen',
          category: 'rice',
          price: 70,
          spicyLevel: 4,
        })
        .expect(201);
      const id = created.body.id;

      await request(app.getHttpServer())
        .patch(`/v1/menus/${id}`)
        .send({ price: 75 })
        .expect(200);
      await request(app.getHttpServer()).delete(`/v1/menus/${id}`).expect(204);
    });
  });

  describe('/v1/bookings', () => {
    it('GET /v1/bookings filters room and date together', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings?room=R301&date=2026-12-08')
        .expect(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].room).toBe('R301');
      expect(res.body.data[0].date).toBe('2026-12-08');
    });

    it('GET /v1/bookings returns 400 for invalid date format', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings?date=08-12-2026')
        .expect(400);
      expect(res.body).toHaveProperty('statusCode', 400);
      expect(res.body).toHaveProperty('message');
    });

    it('GET /v1/bookings/search?q= searches bookedBy case-insensitively', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/bookings/search?q=NATTAPONG')
        .expect(200);
      expect(res.body.data.length).toBe(2);
    });

    it('POST/PATCH/DELETE /v1/bookings and 400 validation', async () => {
      await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          room: 'R301',
          bookedBy: 'Tester',
          date: '2026-02-30',
          startHour: 22,
          hours: 2,
        })
        .expect(400);

      const created = await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          room: 'R302',
          bookedBy: 'Kanya Meechai',
          date: '2026-12-15',
          startHour: 10,
          hours: 2,
        })
        .expect(201);
      const id = created.body.id;

      await request(app.getHttpServer())
        .patch(`/v1/bookings/${id}`)
        .send({ startHour: 11 })
        .expect(200);
      await request(app.getHttpServer()).delete(`/v1/bookings/${id}`).expect(204);
    });
  });
});
