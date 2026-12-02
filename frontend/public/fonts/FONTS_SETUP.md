# فونت‌های NextMinds

تایپوگرافی سایت به‌صورت کامل محلی (self-hosted) بارگذاری می‌شود و هیچ درخواستی به Google Fonts ارسال نمی‌کند؛ بنابراین روی لوکال‌هاست و سرور ایران یکسان نمایش داده می‌شود.

- فارسی: **Sahel** (وزن‌های Light/Regular/Bold) و **Vazirmatn** به‌عنوان جایگزین، از بسته‌های npm داخل `node_modules` و از طریق `src/index.css` بارگذاری می‌شوند.
- لاتین: **Space Grotesk** و **Plus Jakarta Sans** به‌صورت فایل متغیر در همین پوشه قرار دارند:
  - `space-grotesk-var.woff2` (وزن ۳۰۰ تا ۸۰۰)
  - `plus-jakarta-sans-var.woff2` (وزن ۳۰۰ تا ۸۰۰)

متغیرهای CSS مربوطه در `src/index.css`:

```css
--font-persian: 'Sahel', 'Vazirmatn', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-en: 'Space Grotesk', 'Plus Jakarta Sans', 'Sahel', 'Vazirmatn', sans-serif;
```

برای افزودن فونت فارسی اختصاصی (مثلاً Dana یا Peyda)، فایل `.woff2` را در همین پوشه بگذارید و یک قاعدهٔ `@font-face` با همان نام در `src/index.css` اضافه کنید، سپس نام آن را ابتدای `--font-persian` قرار دهید.