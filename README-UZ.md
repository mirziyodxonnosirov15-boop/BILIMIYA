# BILIMIYA — ta’lim platformasi

BILIMIYA — o‘quvchilar va o‘qituvchilar uchun ta’lim platformasining frontend prototipi.

## Asosiy sahifalar
- `index.html` — bosh sahifa va yo‘nalishlar
- `register.html` / `login.html` — demo ro‘yxatdan o‘tish va kirish
- `student.html` — o‘quvchi kabineti, xona kodiga qo‘shilish
- `teacher.html` — o‘qituvchi kabineti, virtual xona yaratish va boshqarish
- `profile.html` — profil
- `assets/css/style.css` — dizayn
- `assets/js/app.js` — interaktivlik va demo xona tizimi

## Virtual xonalar (demo)
O‘qituvchi:
1. O‘qituvchi sifatida ro‘yxatdan o‘tadi.
2. Kabinetdan xona nomi, fan va sinfni kiritib xona yaratadi.
3. Platforma 6 belgili taklif kodini beradi.
4. Kodni o‘quvchilarga ulashadi.

O‘quvchi:
1. O‘quvchi sifatida ro‘yxatdan o‘tadi.
2. Kabinetdagi xona kodini kiritadi.
3. Xonaga qo‘shiladi va o‘z xonalarini ko‘radi.

O‘qituvchi xona kodini nusxalashi, a’zolarni ko‘rishi va xonani o‘chirishi mumkin.

## Muhim texnik cheklov
Bu versiya frontend demo bo‘lib, xona va profil ma’lumotlari `localStorage`da saqlanadi. Shu sababli ma’lumotlar faqat ayni brauzer/qurilmada ishlaydi; boshqa qurilmadagi o‘quvchi kod bilan real vaqtda qo‘shila olmaydi. Buning uchun backend, ma’lumotlar bazasi, foydalanuvchi autentifikatsiyasi va server API kerak. GitHub Pages faqat statik frontendni joylaydi, backend o‘rnini bosa olmaydi.

Parollar ham hozircha demo maqsadida brauzerda saqlanadi. Haqiqiy ishga tushirishdan oldin server tomondagi xavfsiz autentifikatsiya bilan almashtirish shart.

## GitHub Pages
1. ZIP ichidagi fayllarni oching.
2. Barcha fayl va papkalarni repository root qismiga yuklang.
3. `index.html` root papkada tursin.
4. GitHub → Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

## Brend nomi
Platforma nomi: **BILIMIYA**.
