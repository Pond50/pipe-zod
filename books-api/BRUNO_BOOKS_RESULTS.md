# Bruno test results: Books API

Base URL: `http://localhost:3000`

| Request | Status |
|---|---:|
| `GET /v1/books?page=1&limit=3` | 200 OK |
| `GET /v1/books?category=programming` | 200 OK |
| `GET /v1/books?page=0` | 400 Bad Request |
| `GET /v1/books?limit=100` | 400 Bad Request |
| `GET /v1/books/99` | 404 Not Found |
| `DELETE /v1/books/1` | 204 No Content |

## Response bodies

### GET /v1/books?page=1&limit=3 — 200 OK

```json
{
  "data": [
    {
      "id": 1,
      "title": "สถาปัตยกรรมคอมพิวเตอร์",
      "author": "ธนกฤต วงศ์เรือง",
      "category": "hardware",
      "price": 320,
      "year": 2562
    },
    {
      "id": 2,
      "title": "ระบบปฏิบัติการสมัยใหม่",
      "author": "ปวีณา สุขเจริญ",
      "category": "system",
      "price": 450,
      "year": 2563
    },
    {
      "id": 3,
      "title": "โครงสร้างข้อมูลและอัลกอริทึม",
      "author": "ธนกฤต วงศ์เรือง",
      "category": "programming",
      "price": 390,
      "year": 2564
    }
  ],
  "meta": {
    "page": 1,
    "limit": 3,
    "total": 10,
    "totalPages": 4
  }
}
```

### GET /v1/books?category=programming — 200 OK

```json
{
  "data": [
    {
      "id": 3,
      "title": "โครงสร้างข้อมูลและอัลกอริทึม",
      "author": "ธนกฤต วงศ์เรือง",
      "category": "programming",
      "price": 390,
      "year": 2564
    },
    {
      "id": 6,
      "title": "การเขียนโปรแกรมเชิงวัตถุ",
      "author": "สิรินทร์ ใจงาม",
      "category": "programming",
      "price": 300,
      "year": 2563
    },
    {
      "id": 8,
      "title": "การพัฒนาเว็บแอปพลิเคชัน",
      "author": "สิรินทร์ ใจงาม",
      "category": "programming",
      "price": 420,
      "year": 2566
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 3,
    "totalPages": 1
  }
}
```

### GET /v1/books?page=0 — 400 Bad Request

```json
{
  "statusCode": 400,
  "message": "ข้อมูลที่ส่งมาไม่ถูกต้อง",
  "errors": [
    {
      "field": "page",
      "message": "page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป"
    }
  ]
}
```

### GET /v1/books?limit=100 — 400 Bad Request

```json
{
  "statusCode": 400,
  "message": "ข้อมูลที่ส่งมาไม่ถูกต้อง",
  "errors": [
    {
      "field": "limit",
      "message": "limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50"
    }
  ]
}
```

### GET /v1/books/99 — 404 Not Found

```json
{
  "message": "ไม่พบหนังสือรหัส 99",
  "error": "Not Found",
  "statusCode": 404
}
```

### DELETE /v1/books/1 — 204 No Content

Body: empty (0 bytes)

> The delete was sent successfully. This API currently stores records in memory, so the deletion lasts until the server restarts.
