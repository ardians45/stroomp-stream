# Stroomp - Livestreaming Platform

## Instruksi Menjalankan Aplikasi

### Prasyarat

Sebelum memulai, pastikan Anda telah menginstal:

- Node.js 18+ 
- Docker dan Docker Compose
- Git

### 1. Clone Repository

```bash
git clone <repository-url>
cd stroomp-stream
```

### 2. Instal Dependensi

```bash
npm install
```

### 3. Setup Variabel Lingkungan

Salin file `.env.example` ke `.env`:

```bash
cp .env.example .env
```

### 4. Jalankan Database dengan Docker

```bash
npm run db:up
```

Perintah ini akan menjalankan PostgreSQL dalam container Docker dengan kredensial default.

### 5. Push Skema Database

```bash
npm run db:push
```

Perintah ini akan membuat tabel-tabel yang diperlukan dalam database.

### 6. Jalankan Server Development

```bash
npm run dev
```

### 7. Akses Aplikasi

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## Struktur Aplikasi

Aplikasi ini memiliki struktur sebagai berikut:

- `app/` - Halaman dan API routes Next.js
- `components/` - Komponen React
- `db/` - Konfigurasi database dan skema
- `lib/` - Fungsi utilitas
- `public/` - File statis

## API Endpoints

### Autentikasi
- `POST /api/auth/sign-in` - Masuk pengguna
- `POST /api/auth/sign-up` - Daftar pengguna

### Stream
- `POST /api/stream` - Buat stream baru
- `PUT /api/stream` - Update status stream
- `GET /api/stream` - Dapatkan daftar stream

### Chat
- `POST /api/chat` - Kirim pesan chat
- `GET /api/chat` - Dapatkan pesan chat

### Donasi
- `POST /api/donation` - Proses donasi
- `GET /api/donation` - Dapatkan daftar donasi

### Profil
- `POST /api/profile` - Buat/update profil pengguna
- `GET /api/profile` - Dapatkan profil pengguna

### Dashboard
- `GET /api/dashboard` - Dapatkan data dashboard

## Development dengan Docker

### Jalankan Seluruh Stack

```bash
npm run docker:up
```

### Lihat Logs

```bash
npm run docker:logs
```

### Hentikan Semua Container

```bash
npm run docker:down
```

## Deployment Produksi

### Deploy dengan Docker Compose

1. Clone dan setup di server Anda:
   ```bash
   git clone <your-repo>
   cd stroomp-stream
   cp .env.example .env
   ```

2. Konfigurasi variabel lingkungan:
   ```bash
   # Edit .env dengan nilai produksi
   DATABASE_URL=postgresql://postgres:your_secure_password@postgres:5432/postgres
   POSTGRES_DB=postgres
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=your_secure_password
   BETTER_AUTH_SECRET=your-very-secure-secret-key
   BETTER_AUTH_URL=https://yourdomain.com
   NEXT_PUBLIC_BETTER_AUTH_URL=https://yourdomain.com
   ```

3. Deploy:
   ```bash
   npm run docker:up
   ```

## Troubleshooting

### Masalah Database

Jika Anda mengalami masalah dengan database, coba reset database:

```bash
npm run db:reset
```

### Masalah Docker

Jika container Docker tidak merespons, hentikan dan restart:

```bash
npm run docker:down
npm run docker:up
```