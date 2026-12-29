# Diana-Cl

یادداشت‌های شخصی دیانا — سایتی با [VitePress](https://vitepress.dev)،
فارسی (راست‌به‌چپ) و انگلیسی.

Personal notes on technology and security, built with VitePress.
Most notes are in Persian; some have English versions under `docs/en/`.

## اجرا

```bash
npm ci
npm run dev      # توسعه
npm run build    # خروجی در docs/.vitepress/dist
npm run preview  # پیش‌نمایش خروجی
```

نیازمند Node 20 یا بالاتر. انتشار با GitHub Actions انجام می‌شود
(`.github/workflows/deploy.yml`)؛ هر push روی `main` که `docs/` را تغییر
دهد سایت را دوباره می‌سازد و روی GitHub Pages می‌گذارد.

## ساختار

- `docs/topics/` — یادداشت‌های فارسی، هر فایل یک یادداشت
- `docs/en/topics/` — نسخه‌های انگلیسی
- `docs/.vitepress/config.mts` — تنظیمات سایت، منو و سایدبار
- `docs/.vitepress/posts.data.js` — فهرست یادداشت‌ها برای صفحه‌ی اصلی و
  صفحه‌ی «یادداشت‌ها»؛ خودکار از روی فایل‌ها ساخته می‌شود
- `docs/.vitepress/theme/` — تم: `vars.css` پالت رنگ، `fonts.css` فونت
  وزیرمتن (خودمیزبان)، `custom.css` تایپوگرافی داخل یادداشت،
  `styles.css` قاب سایت و صفحه‌ی اصلی
- `docs/public/` — عکس‌ها و فونت؛ هرچه این‌جاست عیناً منتشر می‌شود

## یادداشت تازه

یک فایل `.md` در `docs/topics/` بسازید و اولش این‌ها را بگذارید:

```yaml
---
title: 'عنوان یادداشت'
description: 'یک خط توضیح'
date: 2026-01-01
---
```

با همین، یادداشت در صفحه‌ی اصلی و فهرست یادداشت‌ها ظاهر می‌شود.
اگر می‌خواهید در سایدبار هم باشد، یک خط به فهرست سایدبار در
`config.mts` اضافه کنید — ترتیب آن‌جا دستی است.
