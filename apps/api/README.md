# KULMITALA Backend

Backend REST API untuk aplikasi rental alat outdoor KULMITALA menggunakan Express, Prisma, dan MySQL.

Database yang digunakan: `PENYEWAAN_OUTDOOR` (nama tanpa spasi agar kompatibel dengan Prisma).

## Struktur

- `prisma/schema.prisma`: tujuh tabel database: users, products, stocks, prices, orders, transactions, reviews.
- `src/config`: konfigurasi environment dan Prisma Client.
- `src/utils`: JWT, hashing password, validasi Zod, dan error handler.
- `src/middleware`: autentikasi JWT dan pembatasan role admin.
- `src/controllers`: logika auth, produk, stok, harga, dan pesanan.
- `src/routes`: endpoint API.

## Menjalankan dengan MySQL

Isi `.env` dengan kredensial MySQL Anda. Jika password mengandung karakter khusus, URL-encode password tersebut.

```env
PORT=4000
DATABASE_URL="mysql://USERNAME:PASSWORD@localhost:3306/PENYEWAAN_OUTDOOR"
JWT_SECRET="ganti-dengan-rahasia-yang-panjang"
CORS_ORIGIN="http://localhost:5173"
```

Kemudian jalankan dari folder `apps/api`:

```powershell
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

API tersedia di `http://localhost:4000` dan health check di `GET /health`. `migrate dev` membuat tabel pada database MySQL yang sudah Anda buat.

## Endpoint utama

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`
- `GET /api/products`, `GET /api/products/:id`
- `POST`, `PUT`, `DELETE /api/products` untuk admin
- `GET /api/stock`, `PUT /api/stock/:productId` untuk admin
- `GET /api/prices`, `PUT /api/prices/:productId` untuk admin
- `GET`, `POST /api/orders`, `POST /api/orders/:id/payment-proof`
- `PATCH /api/orders/:id/status` untuk admin
- `PATCH /api/orders/:id/payment` untuk verifikasi pembayaran admin
- `GET /api/reviews/product/:productId`, `POST /api/reviews/product/:productId/order/:orderId`

Bukti pembayaran dikirim sebagai JSON `{ "paymentProofUrl": "https://..." }`. Verifikasi pembayaran admin memakai `{ "status": "PAID" }`. Password default seed admin: `Admin123!`, ubah sebelum deployment.
