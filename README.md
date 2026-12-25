# Juftlik.app: er-xotinlar uchun Telegram Mini App

Brend nomi va maskot (Uchqun) vaqtinchalik. Narxlar `[NARX]`: hozircha test uchun 1 Star.

| Qism | Texnologiya |
| --- | --- |
| Mini App | React 18 + Vite + TypeScript (`web/src`) |
| Admin panel | React, `/admin` sahifasi (`web/src/admin`) |
| Backend | Node + Express (`server/`), initData HMAC tekshiruvi, o'z sessiya tokeni |
| Bot | grammY: `/start`, menyu tugmasi, Telegram Stars to'lovlari, xabar yuborish |
| Ma'lumot | `data/db.json` (local test uchun JSON ombor; prod'da `server/db.ts` ni PostgreSQL bilan almashtiring) |
| Tillar | o'zbek, rus, ingliz (`web/src/i18n`) |

`shared/types.ts` va `web/src/shared/api.ts` framework'ga bog'liq emas: keyingi React Native ilovada qayta ishlatiladi.

## 1. Kompyuterda ishga tushirish (Telegram'siz)

Kerak: Node.js 20+.

```bash
cd "yaqin-app"
npm install
cp .env.example .env   # bir marta
npm run dev
```

- Mini App: http://localhost:5173 (DEV rejimda soxta Telegram foydalanuvchisi bilan avtomatik kiradi)
- Ikkinchi foydalanuvchi (juftni sinash): http://localhost:5173/?dev_user=2 (boshqa brauzer yoki inkognito oynada)
- Admin panel: http://localhost:5173/admin (parol `.env` dagi `ADMIN_PASSWORD`, default `admin`)
- DEV rejimda to'lov tugmasi Telegram o'rniga tasdiqlash oynasini ochadi va Premium beradi.
- Bazani tozalash: serverni to'xtating, `npm run reset-data`, keyin yana `npm run dev`.

## 2. Telegram ichida ochish

1. **Bot yarating:** Telegram'da @BotFather → `/newbot` → tokenni oling.
2. **HTTPS tunnel:** Telegram faqat `https://` manzilni ochadi. Yangi terminalda:
   ```bash
   brew install cloudflared
   cloudflared tunnel --url http://localhost:5173
   ```
   Chiqqan `https://....trycloudflare.com` manzilni nusxalang.
3. **Mini App ro'yxatdan o'tkazish:** @BotFather → `/newapp` → botingizni tanlang → URL sifatida tunnel manzilini bering → qisqa nom (masalan `app`).
4. **`.env` ni to'ldiring:**
   ```
   BOT_TOKEN=123456:ABC...
   WEBAPP_URL=https://....trycloudflare.com
   BOT_USERNAME=sizning_botingiz
   APP_SHORT_NAME=app
   ```
   Token qo'yilganda DEV rejim o'chadi: kirish faqat Telegram imzolagan initData bilan.
5. `npm run dev` ni qayta ishga tushiring, botga `/start` yozing va "Ilovani ochish" tugmasini bosing.

Eslatma: bepul cloudflared manzili har safar o'zgaradi. O'zgarsa, `.env` dagi `WEBAPP_URL` va BotFather'dagi Mini App URL'ini yangilang.

## 3. To'lovlar (Telegram Stars)

- Invoys: `createInvoiceLink`, valyuta `XTR`, provider token bo'sh.
- Premium faqat bot `successful_payment` olgandan keyin beriladi; to'lov yozuvlari saqlanadi.
- Admin → To'lovlar sahifasidan `refundStarPayment` orqali qaytarish mumkin.
- Narxlar: `.env` dagi `PRICE_YEAR`, `PRICE_MONTH`, `PRICE_DAY` (hozir 1 Star, sinov uchun).

## 4. Prod uchun

```bash
npm run build      # dist/ ga yig'adi
npm start          # server dist/ ni ham beradi (bitta port)
```

Prod'dan oldin: `SESSION_SECRET` va `ADMIN_PASSWORD` ni almashtiring, JSON omborni PostgreSQL bilan almashtiring, botni webhook rejimiga o'tkazing, admin panelga kirishni cheklang.

## Kontent qoidalari

Barcha tasvirlar abstrakt (ikki ellips), matnlar intim bo'lmagan, munosabat va salomatlik yo'nalishida. Onboardingda 18+ va nikoh tasdig'i bor. Admin orqali yuklanadigan rasmlar ham abstrakt bo'lishi shart: aniq tasvirlar botning bloklanishiga va do'konlardan rad etilishga olib keladi. Tibbiy maqolalarni shifokor tekshirishi kerak; `[Shifokor ismi]` joylarini haqiqiy mualliflar bilan almashtiring.

## Tuzilma

```
server/            index.ts, auth.ts (initData), bot.ts, users.ts, db.ts, seed.ts, routes/app.ts, routes/admin.ts
shared/types.ts    umumiy turlar
web/index.html     Mini App, web/admin.html admin
web/src/screens    13 ta ekran
web/src/i18n       uz / ru / en matnlar
```

## Qo'llanma

- Pastki menyudagi **Qo'llanma** bo'limida 3 tab bor: Pozalar (50 ta, tirnab ochiladi), O'pish (15 ta) va Quchoqlash (15 ta). O'pish va quchoqlashda har turdan 5 tasi bepul.
- Hammasi bitta `positions` ro'yxatida, turi `kind` maydonida (`position` / `kiss` / `hug`). `GET /api/positions` kind'siz faqat pozalarni qaytaradi, `?kind=kiss` kabi filtr bor.
- Boshlang'ich matnlar `server/tutorials.data.ts` da, rasmlar `web/public/tutorials/` da. Videolar: `server/tutorialVideos.data.ts` va `web/public/videos/` (har turdan 2 ta, ovozi o'zbekcha). Mavjud bazaga server birinchi ishga tushganda bir marta qo'shiladi, oldin nusxa olinadi (`<fayl>.v2.bak`).

## Qisqa videolar

- Ilovada: pastki menyudagi **Video** bo'limi (Hammasi / Erkaklar / Ayollar / O'pish / Quchoqlash). Har bir videoda like, saqlash, ulashish, keyingi va 3 variantli savol bor (to'g'ri javob +5 XP, har videoga bir marta).
- Admin: `/admin` → **Qisqa videolar**. MP4 / WebM / MOV yuklang (300 MB gacha, vertikal 9:16, 15–60 soniya tavsiya), uch tilda sarlavha, mavzu, subtitr va savolni kiriting, to'g'ri javobni belgilang, Bepul/Premium tanlang.
- Fayllar `data/uploads/` ga saqlanadi. Prod uchun ularni obyekt xotiraga (S3 / R2) ko'chirish tavsiya etiladi.
- Namuna videolarda fayl yo'q: o'rnida Uchqun animatsiyasi ko'rinadi. Kontent faqat sog'liq va munosabatlar haqida, ochiq-sochiq tasvirsiz bo'lishi shart.
- Ulashish havolasi `startapp=v_<id>` orqali to'g'ridan-to'g'ri shu videoni ochadi.

## Railway'ga chiqarish

1. Railway'da yangi loyiha → GitHub repodan deploy. `railway.json` build (`npm run build`) va start (`npm start`) ni o'zi sozlaydi, health check: `/api/health`.
2. Servisga **Volume** qo'shing, mount path: `/data`.
3. Variables:
   - `BOT_TOKEN`, `BOT_USERNAME`, `APP_SHORT_NAME`
   - `WEBAPP_URL` = Railway bergan domen (https://….up.railway.app)
   - `SESSION_SECRET` (kamida 24 tasodifiy belgi), `ADMIN_PASSWORD` (kamida 10 belgi)
   - `DATA_FILE=/data/db.json`, `UPLOADS_DIR=/data/uploads`
   - `PRICE_YEAR`, `PRICE_MONTH`, `PRICE_DAY` (Stars narxlari)
4. Prod rejimda server standart parol/sirlar bilan ishga tushmaydi (xato chiqarib to'xtaydi).
5. Bot long polling bilan ishlaydi: bitta token bilan faqat **bitta** server ishlasin (lokal `npm run dev` ni to'xtating).
