# سند راهنمای جامع پروژه NextMinds (Master Context & Prompt)

> **توجه برای هوش مصنوعی (AI / LLM):**  
> این پوشه (`skills/`) حاوی تمام اطلاعات معماری، کدبیس، سیستم طراحی، دیتابیس، تاریخچه تسک‌ها و نقشه راه پروژه **NextMinds** است.  
> اگر به عنوان چت‌بات یا مهندس نرم‌افزار جدید این پروژه را تحویل گرفته‌اید، این اسناد تمام اطلاعاتی که برای درک عمیق، ادامه توسعه و دیپلوی پروژه نیاز دارید را به صورت دقیق و ساختاریافته در اختیارتان می‌گذارد.

---

## فهرست اسناد موجود در این پوشه:

1. **[01_PROJECT_OVERVIEW_AND_VISION.md](01_PROJECT_OVERVIEW_AND_VISION.md):**  
   هویت برند NextMinds، شرکت حقوقی تکاپوگران سپهر مانا، اهداف تجاری، دامنه‌ها و تفاوت اساسی با پروژه قبلی (`tgawpman`).

2. **[02_ARCHITECTURE_AND_TECH_STACK.md](02_ARCHITECTURE_AND_TECH_STACK.md):**  
   معماری کلان سیستم، تکنولوژی‌ها (Django 6 + React 19 + Vite 8 + Tailwind v4 + Docker + Nginx)، ساختار دقیق پوشه‌ها و جریان داده.

3. **[03_DATABASE_MODELS_AND_APIS.md](03_DATABASE_MODELS_AND_APIS.md):**  
   تشریح تمام مدل‌های داده جنگو (`core`, `team`, `projects`, `contact`, `surveys`)، فیلدها، ولیدیشن‌ها و تمام اندپوینت‌های REST API.

4. **[04_UI_UX_DESIGN_AND_THEMES.md](04_UI_UX_DESIGN_AND_THEMES.md):**  
   زبان بصری Cosmic Neural Dark و تم مکمل Light، ترکیب رنگ لوگوی مانا، کارت Bento معماری زنده، پترن‌های سحابی/ستاره با CSS خالص، و راه‌حل رفع باگ‌های کنتراست.

5. **[05_DEPLOYMENT_DOCKER_AND_DEVOPS.md](05_DEPLOYMENT_DOCKER_AND_DEVOPS.md):**  
   معماری استقرار با Docker Compose، فایل‌های `Dockerfile`، پیکربندی Nginx Reverse Proxy، ماندگاری دیتابیس SQLite روی دیسک، مدیریت SSL Let's Encrypt و گیت.

6. **[06_HISTORY_AND_COMPLETED_TASKS.md](06_HISTORY_AND_COMPLETED_TASKS.md):**  
   تاریخچه موشکافانه تمام ۵ فاز انجام‌شده، باگ‌های پشت سر گذاشته‌شده (دوتکه بودن بک‌گراند، رنگ تیره در روز، حذف لایه‌های سنگین JS) و تغییرات اعمال‌شده تا لحظه فعلی.

7. **[07_FUTURE_ROADMAP_AND_NEXT_STEPS.md](07_FUTURE_ROADMAP_AND_NEXT_STEPS.md):**  
   کارهای باقی‌مانده و گام‌های بعدی: دیپلوی روی سرور لینوکس، دریافت SSL، راه‌اندازی پروژه‌های اقماری (هکاتون، سوپراپ فرودگاه و داشبوردها) روی ساب‌دامین‌ها.

---

## خلاصه کلیدی وضعیت پروژه (Quick Snapshot):
- **وضعیت فعلی کدبیس:** کاملاً آماده استقرار (Production Ready).
- **بیلد فرانت‌اند:** ۰ ارور در تایپ‌اسکریپت و ویژوال بیلد (`npm run build`).
- **بک‌اند:** بدون وابستگی خارجیِ سنگین (`apt-get` حذف شده برای سرورهای داخلی)، دیتابیس خودکار و امن.
- **ریپازیتوری گیت:** به نشانی `https://github.com/XvSoniX/next-minds` متصل و تمام کامیت‌ها مرتب و آماده است.
