# REST API Toko Buku

REST API lengkap untuk mengelola koleksi buku dengan Express.js

## Instalasi

```bash
npm install
```

## Menjalankan Server

```bash
# Mode produksi
npm start

# Mode development (dengan auto-reload)
npm run dev
```

Server akan berjalan di `http://localhost:3000`


### GET /books
Mendapatkan semua buku

**Response:**
```json
{
  "success": true,
  "message": "Berhasil mendapatkan semua buku",
  "count": 3,
  "data": [...]
}
```

### GET /books/:id
Mendapatkan buku berdasarkan ID

**Response:**
```json
{
  "success": true,
  "message": "Berhasil mendapatkan buku",
  "data": {
    "id": 1,
    "title": "Laskar Pelangi",
    "author": "Andrea Hirata",
    "year": 2005,
    "isbn": "978-979-1227-93-2"
  }
}
```

### POST /books
Menambahkan buku baru

**Request Body (JSON):**
```json
{
  "title": "Judul Buku",
  "author": "Nama Penulis",
  "year": 2024,
  "isbn": "978-xxx-xxx"
}
```

> **Catatan:** `title` dan `author` wajib diisi (divalidasi oleh middleware)

**Response:**
```json
{
  "success": true,
  "message": "Buku berhasil ditambahkan",
  "data": {...}
}
```

### PUT /books/:id
Mengupdate buku berdasarkan ID

**Request Body (JSON):**
```json
{
  "title": "Judul Baru",
  "author": "Penulis Baru"
}
```

### DELETE /books/:id
Menghapus buku berdasarkan ID

## Testing dengan Postman

### 1. GET Semua Buku
- Method: `GET`
- URL: `http://localhost:3000/books`

### 2. GET Buku by ID
- Method: `GET`
- URL: `http://localhost:3000/books/1`

### 3. POST Buku Baru
- Method: `POST`
- URL: `http://localhost:3000/books`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "Filosofi Teras",
  "author": "Henry Manampiring",
  "year": 2018
}
```

### 4. PUT Update Buku
- Method: `PUT`
- URL: `http://localhost:3000/books/1`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "year": 2006
}
```

### 5. DELETE Buku
- Method: `DELETE`
- URL: `http://localhost:3000/books/1`


### 6. Test Validasi (akan return 400)
- Method: `POST`
- URL: `http://localhost:3000/books`
- Body (raw JSON):
```json
{
  "title": "Hanya Title"
}
```


