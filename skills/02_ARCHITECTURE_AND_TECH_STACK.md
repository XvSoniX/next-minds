# ۲. معماری فنی و استک تکنولوژی (Architecture & Tech Stack)

---

## ۱. استک فنی (Technology Stack)

### بک‌اند (Backend)
- **زبان و فریم‌ورک:** Python 3.13 + Django 6.1.3
- **وب‌سرویس و API:** Django REST Framework (DRF) 3.18
- **وب‌سرور پروداکشن:** Gunicorn 27.0 (با ۳ ورکر پردازشی)
- **دیتابیس:** SQLite 3 (با قابلیت ارتقا به PostgreSQL؛ در حال حاضر دیتابیس به صورت ماندگار روی دیسک هاست مانت شده است)
- **مدیریت استاتیک و مدیا:** WhiteNoise و Nginx با تنظیم خودکار `collectstatic`

### فرانت‌اند (Frontend)
- **کتابخانه اصلی:** React 19 + TypeScript
- **ابزار بیلد:** Vite 8.4 (با خروجی بسیار بهینه و فشرده)
- **استایل‌دهی:** Tailwind CSS v4 (مجهز به `@custom-variant dark` برای دارک‌مود سلکتورمحور کلاس `.dark`)
- **آیکون‌ها:** Lucide React
- **بین‌المللی‌سازی (i18n):** `i18next` و `react-i18next` (مسیرهای پیشونددار `/fa` و `/en` با تنظیم اتوماتیک جهت `dir="rtl"` و `dir="ltr"`)
- **تایپوگرافی:** فونت‌های فارسی استاندارد و زیبای **Peyda** و **Dana** و **Vazirmatn** در کنار **Space Grotesk** و **Plus Jakarta Sans** برای متون انگلیسی.

### زیرساخت و دوآپس (DevOps & Infrastructure)
- **کانتینرسازی:** Docker & Docker Compose
- **وب‌سرور معکوس (Reverse Proxy):** Nginx Alpine با فشرده‌سازی خودکار Gzip
- **امنیت شبکه:** پیکربندی Let's Encrypt و Certbot برای صدور خودکار SSL رایگان HTTPS.

---

## ۲. معماری شبکه و پورت‌ها

```mermaid
flowchart TD
    Client["کاربر اینترنت (مرورگر)"] -->|پورت 80 / 443| Nginx["Nginx Reverse Proxy"]
    
    subgraph Docker_Network["شبکه داخلی داکر"]
        Nginx -->| مسیرهای / و فایل‌های استاتیک | FrontDist["React Build (HTML/JS/CSS)"]
        Nginx -->| مسیر /api/v1/ | Backend["Django Gunicorn (:8000)"]
        Nginx -->| مسیر /nextminds-admin/ | Backend
        Nginx -->| مسیر /media/ و /static/ | Volumes["ولوم‌های استاتیک و مدیا"]
        Backend --> DB["پایگاه داده (db.sqlite3 مانت شده روی سرور)"]
    end
```

---

## ۳. ساختار درختی پوشه‌ها (Directory Tree)

```text
nextminds/
├── backend/                  # سورس بک‌اند جنگو
│   ├── config/               # تنظیمات اصلی جنگو (settings.py, urls.py, wsgi.py)
│   ├── core/                 # اطلاعات عمومی سایت (SiteConfig)
│   ├── team/                 # مدل‌ها و API اعضای تیم و مدیران
│   ├── projects/             # مدل‌ها و API پروژه‌ها و پلتفرم‌ها
│   ├── contact/              # فرم تماس و همکاری
│   ├── surveys/              # نظرسنجی‌ها و فرم‌های تحقیقاتی
│   ├── media/                # عکس‌های آپلود شده (لوگو، عکس تیم و پروژه‌ها)
│   ├── Dockerfile            # داکرفایل بهینه بدون نیازمندی apt-get
│   ├── seed_data.py          # اسکریپت تزریق اولیه داده‌ها
│   └── requirements.txt      # پکیج‌های پایتونی
│
├── frontend/                 # سورس فرانت‌اند ری‌اکت و تایپ‌اسکریپت
│   ├── public/               # استاتیک‌ها (فونت‌ها، تصاویر پروژه‌ها، لوگوی مانا)
│   ├── src/
│   │   ├── api/              # متدهای ارتباط با API و داده‌های fallback آفلاین
│   │   ├── components/       # کامپوننت‌ها (Header, Footer, BentoHero, Team, etc.)
│   │   ├── layouts/          # قالب مادر (RootLayout با بک‌گراند کهکشانی پیوسته)
│   │   ├── locales/          # فایل‌های ترجمه (fa.json, en.json)
│   │   ├── pages/            # صفحات سایت (Home, Projects, Team, Dashboards, ...)
│   │   ├── index.css         # استایل‌های سراسری، متغیرها و گرادیان‌های کهکشانی
│   │   └── App.tsx           # مدیریت مسیرها (Routing)
│   ├── Dockerfile            # بیلد چندمرحله‌ای ری‌اکت
│   └── package.json          # پکیج‌های npm
│
├── nginx/                    # تنظیمات انجین‌ایکس
│   └── nginx.conf            # کانفیگ پروکسی، مسیرهای دامین، SSL و کش استاتیک
│
├── skills/                   # پوشه حاضر حاوی مستندات مرجع پروژه برای AI
├── docker-compose.prod.yml   # ارکستراسیون ۳ سرویس بک‌اند، فرانت‌اند و انجین‌ایکس
├── README-DEPLOY.md          # راهنمای مرحله‌به‌مرحله استقرار روی سرور لینوکس
├── .env.prod.example         # نمونه فایل تنظیمات محیطی
└── .gitignore                # ایگنورهای امنیتی و فایل‌های سنگین
```
