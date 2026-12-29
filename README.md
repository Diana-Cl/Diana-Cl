# Diana-Cl

یادداشت‌های شخصی دیانا، با [VitePress](https://vitepress.dev).

## اجرا

```bash
npm ci
npm run dev
npm run build
```

Node 20 یا بالاتر. انتشار با GitHub Actions ـه؛ push روی `main` سایت رو
دوباره می‌سازه و می‌ذاره روی GitHub Pages.

## ساختار

- `docs/topics/` یادداشت‌های فارسی، `docs/en/topics/` نسخه‌های انگلیسی
- `docs/.vitepress/config.mts` تنظیمات و سایدبار
- `docs/.vitepress/theme/` تم سایت
- `docs/public/` عکس‌ها و فونت

## یادداشت تازه

یه فایل `.md` توی `docs/topics/` بساز و اولش اینا رو بذار:

```yaml
---
title: 'عنوان یادداشت'
description: 'یه خط توضیح'
date: 2026-01-01
---
```

همین. خودش میاد توی صفحه‌ی اصلی و فهرست یادداشت‌ها. برای سایدبار هم
یه خط به `config.mts` اضافه کن.
