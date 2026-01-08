# Parfüm E-Ticaret Projesi

NestJS (Backend) + React (Frontend) ile geliştirilmiş parfüm satış platformu.

## Özellikler

- Kullanıcı kayıt/giriş sistemi
- Admin ve Müşteri rolleri
- Marka yönetimi (CRUD)
- Parfüm yönetimi (CRUD)
- Sepet sistemi ve sipariş yönetimi
- Stok takibi
- Kategori filtreleme

## Teknolojiler

**Backend:**
- NestJS
- TypeORM
- SQLite
- TypeScript

**Frontend:**
- React
- TypeScript
- Vite
- Axios

## Kurulum

### Backend
\\\ash
cd backend
npm install
npm run dev
\\\

### Frontend
\\\ash
cd frontend
npm install
npm run dev
\\\

## Test Hesapları

- **Admin:** admin@test.com / admin123
- **Müşteri:** customer@test.com / customer123

## Veritabanı Yapısı

- **User:** Kullanıcılar (Admin/Customer)
- **Brand:** Parfüm markaları
- **Perfume:** Parfüm ürünleri
- **Order:** Siparişler
- **OrderItem:** Sipariş detayları (miktar bilgisi)

## İlişkiler

- User → Order (1-N)
- Brand → Perfume (1-N)
- Order → OrderItem (1-N)
- Order ↔ Perfume (N-N, OrderItem üzerinden)
