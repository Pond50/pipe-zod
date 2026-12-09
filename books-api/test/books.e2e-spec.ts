import { type INestApplication, ValidationPipe, VersioningType } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';

describe('Books API (e2e) - Worksheet Section 5.3', () => {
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

  it('GET /v1/books?page=1&limit=3 returns 200 with ids 1..3 and meta', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/books?page=1&limit=3')
      .expect(200);
    expect(res.body.data.map((b: { id: number }) => b.id)).toEqual([1, 2, 3]);
    expect(res.body.meta).toEqual({
      page: 1,
      limit: 3,
      total: 10,
      totalPages: 4,
    });
  });

  it('GET /v1/books?category=programming returns 200 with ids 3, 6, 8', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/books?category=programming')
      .expect(200);
    expect(res.body.data.map((b: { id: number }) => b.id)).toEqual([3, 6, 8]);
    expect(res.body.meta.total).toBe(3);
  });

  it('GET /v1/books?page=0 returns 400', async () => {
    const res = await request(app.getHttpServer()).get('/v1/books?page=0').expect(400);
    expect(res.body.statusCode).toBe(400);
    expect(res.body.message).toBe('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  });

  it('GET /v1/books?limit=100 returns 400', async () => {
    const res = await request(app.getHttpServer()).get('/v1/books?limit=100').expect(400);
    expect(res.body.statusCode).toBe(400);
    expect(res.body.message).toBe('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50');
  });

  it('GET /v1/books/search?q=ฐานข้อมูล returns 200 with ids 4, 10', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/books/search?q=ฐานข้อมูล')
      .expect(200);
    expect(res.body.data.map((b: { id: number }) => b.id)).toEqual([4, 10]);
  });

  it('GET /v1/books/search without q returns 400', async () => {
    const res = await request(app.getHttpServer()).get('/v1/books/search').expect(400);
    expect(res.body.statusCode).toBe(400);
    expect(res.body.message).toBe('ต้องระบุคำค้น q ใน Query String');
  });

  it('GET /v1/books/3 returns 200 with book object directly', async () => {
    const res = await request(app.getHttpServer()).get('/v1/books/3').expect(200);
    expect(res.body.id).toBe(3);
    expect(res.body.data).toBeUndefined();
  });

  it('GET /v1/books/99 returns 404', async () => {
    const res = await request(app.getHttpServer()).get('/v1/books/99').expect(404);
    expect(res.body.statusCode).toBe(404);
    expect(res.body.message).toBe('ไม่พบหนังสือรหัส 99');
  });

  it('GET /v1/books/abc returns 400', async () => {
    const res = await request(app.getHttpServer()).get('/v1/books/abc').expect(400);
    expect(res.body.statusCode).toBe(400);
  });

  it('POST /v1/books -> PATCH /v1/books/3 -> DELETE /v1/books/11', async () => {
    const created = await request(app.getHttpServer())
      .post('/v1/books')
      .send({
        title: 'วิศวกรรมซอฟต์แวร์',
        author: 'สิรินทร์ ใจงาม',
        category: 'programming',
        price: 440,
        year: 2567,
      })
      .expect(201);
    expect(created.body.id).toBe(11);

    const patched = await request(app.getHttpServer())
      .patch('/v1/books/3')
      .send({ price: 350 })
      .expect(200);
    expect(patched.body.price).toBe(350);
    expect(patched.body.title).toBe('โครงสร้างข้อมูลและอัลกอริทึม');

    await request(app.getHttpServer()).delete('/v1/books/11').expect(204);
  });

  it('GET /books/3 without /v1 returns 404', async () => {
    const res = await request(app.getHttpServer()).get('/books/3').expect(404);
    expect(res.body.statusCode).toBe(404);
  });
});
