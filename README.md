# ESTÜ Blockchain

Eskişehir Teknik Üniversitesi Blockchain öğrenci kulübü için Next.js (App Router) tabanlı tanıtım sitesi. Ekip, etkinlikler ve hackathon galerisi bir Postgres veritabanından okunur ve `/admin` üzerinden şifreyle korunan bir panelden düzenlenebilir.

## Geliştirme

Bir Postgres'e ihtiyacınız var (yerelde kurulu bir Postgres ya da Neon/Supabase gibi hosted bir servis).

```bash
cp .env.example .env.local   # DATABASE_URL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET değerlerini doldurun
psql "$DATABASE_URL" -f lib/schema.sql   # tabloları oluşturur
DATABASE_URL="..." node lib/seed.mjs     # eski placeholder içerikle doldurur (sadece boşsa)
npm install
npm run dev
```

`http://localhost:3000` adresinde site, `http://localhost:3000/admin` adresinde yönetim paneli açılır.

## Build

```bash
npm run build
npm run start
```

## Deploy (Vercel)

1. **Postgres bağlayın**: Vercel projesinde *Storage* sekmesinden bir Postgres (Neon) veritabanı oluşturup projeye bağlayın — bu `DATABASE_URL` (veya benzeri) ortam değişkenini otomatik ekler; adı `DATABASE_URL` değilse Project → Settings → Environment Variables'tan kendiniz `DATABASE_URL` olarak ekleyin.
2. **Şema ve seed'i çalıştırın**: O veritabanının bağlantı dizesiyle yerelden bir kez çalıştırın:
   ```bash
   psql "<DATABASE_URL>" -f lib/schema.sql
   DATABASE_URL="<DATABASE_URL>" node lib/seed.mjs
   ```
3. **`ADMIN_PASSWORD` ve `ADMIN_SESSION_SECRET`** ortam değişkenlerini Vercel proje ayarlarına ekleyin (uzun, rastgele değerler).
4. Deploy edin. Bu üç değişken tanımlı olmadan site **çalışmaz** (her istek veritabanına bağlanmaya çalışır) — deploy'dan önce mutlaka tamamlayın.
