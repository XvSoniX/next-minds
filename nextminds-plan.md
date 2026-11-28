# پلن پروژه NextMinds — nextminds.ir

> **Stack:** Django 5 (Backend API) + React 18 + TypeScript (Frontend)  
> **برند:** NextMinds | **شرکت حقوقی:** تکاپوگران سپهر مانا  
> **دوزبانه:** فارسی (RTL) + English (LTR)  
> **سرور:** اختصاصی (IP-based تا فعال شدن دامین)

---

## معماری کلی

```
nextminds.ir/
├── /                     → ریدایرکت به /fa
├── /fa  /en              → Homepage دوزبانه
├── /fa/about             → درباره ما (نام تکاپوگران اینجاست)
├── /fa/services          → خدمات
├── /fa/solutions         → راهکارها
├── /fa/team              → تیم + پروفایل‌ها
├── /fa/projects          → لیست پروژه‌ها
├── /fa/projects/:slug    → صفحه تکی پروژه (یا redirect به subdomain)
├── /fa/dashboards        → داشبوردهای PowerBI
├── /fa/hackathon         → رویداد هکاتون (یا subdomain)
├── /fa/collaboration     → فرم همکاری / تماس
├── /fa/surveys           → نظرسنجی‌ها
├── /admin                → Django Admin (یا custom panel)
└── /api/v1/              → Django REST API
```

**سرویس‌های Docker:**
```
nginx (reverse proxy + static)
  ├── django (gunicorn) → :8000
  └── react (build static) → served by nginx
```

---

## فازبندی پروژه

---

### 🔷 فاز ۱ — راه‌اندازی پایه (Backend + Frontend skeleton)

#### ۱-۱ | ساخت پروژه Django

- [x] ایجاد Django project: `nextminds_backend`
- [x] تنظیم `settings/base.py`, `settings/dev.py`, `settings/prod.py`
- [x] نصب: `djangorestframework`, `django-cors-headers`, `python-dotenv`, `gunicorn`, `Pillow`
- [x] تعریف `LANGUAGE_CODE`, `LANGUAGES = [('fa', ...), ('en', ...)]`
- [x] ساخت `.env.example`

#### ۱-۲ | ساخت پروژه React

- [x] `npm create vite@latest nextminds_frontend -- --template react-ts`
- [x] نصب: `react-router-dom`, `i18next`, `react-i18next`, `axios`, `lucide-react`, `framer-motion`
- [x] تنظیم Tailwind CSS
- [x] تنظیم RTL/LTR با `react-i18next` و فونت `Vazirmatn`
- [x] ساختار پوشه‌بندی: `pages/`, `components/`, `layouts/`, `hooks/`, `api/`, `locales/`

#### ۱-۳ | i18n پایه

- [x] فایل‌های ترجمه: `locales/fa.json`, `locales/en.json`
- [x] Route‌ها با prefix: `/fa/...` و `/en/...`
- [x] `LanguageSwitcher` component با ذخیره locale در localStorage
- [x] تعویض خودکار `dir="rtl/ltr"` روی `<html>`

---

### 🔷 فاز ۲ — مدل‌های Django و API

#### ۲-۱ | App: `core` — اطلاعات ثابت سایت

- [x] Model `SiteConfig`: نام شرکت FA/EN، ایمیل، تلفن، شبکه‌های اجتماعی
- [x] Admin برای SiteConfig

#### ۲-۲ | App: `team` — مدیران و تیم

- [x] Model `TeamMember`: name_fa, name_en, role_fa, role_en, bio_fa, bio_en, photo, education, order
- [x] API: `GET /api/v1/team/` → لیست (با `?lang=fa/en`)
- [x] API: `GET /api/v1/team/:slug/` → پروفایل تکی
- [x] Admin CRUD کامل

#### ۲-۳ | App: `projects` — پروژه‌ها

- [x] Model `Project`: title_fa, title_en, description_fa, description_en, slug, thumbnail, endpoint_url, project_type (dashboard/app/tool), is_active, order
- [x] API: `GET /api/v1/projects/` → لیست فعال
- [x] API: `GET /api/v1/projects/:slug/` → جزئیات + endpoint
- [x] Admin CRUD

#### ۲-۴ | App: `contact` — فرم‌های تماس و همکاری

- [x] Model `ContactSubmission`: name, organization, email, phone, message, submitted_at
- [x] Model `CollaborationSubmission`: همان + نوع درخواست
- [x] API: `POST /api/v1/contact/` → ذخیره + ارسال ایمیل
- [x] API: `POST /api/v1/collaboration/` → ذخیره + ارسال ایمیل
- [x] تنظیم Django Email backend (SMTP)
- [x] Admin: مشاهده و export submissions

#### ۲-۵ | App: `surveys` — نظرسنجی‌ها

- [x] Model `Survey`: title_fa, title_en, slug, description, is_active
- [x] Model `SurveyResponse`: survey FK, data (JSONField), submitted_at
- [x] API: `GET /api/v1/surveys/` → لیست فعال
- [x] API: `POST /api/v1/surveys/:slug/respond/` → ثبت پاسخ
- [x] Admin: export به Excel

#### ۲-۶ | Admin Auth

- [x] استفاده از Django Admin پیش‌فرض (با superuser)
- [x] محدودسازی دسترسی با `@staff_member_required`
- [x] جداسازی URL ادمین از `/admin` به `/nextminds-admin`

---

### 🔷 فاز ۳ — Frontend Pages

#### ۳-۱ | Layout & Shell

- [x] `RootLayout`: Header + Footer + RTL wrapper
- [x] `SiteHeader`: لوگو، nav items، language switcher، CTA button
- [x] `SiteFooter`: برند NextMinds، نام تکاپوگران، تماس، لینک‌های سریع، شبکه اجتماعی، کپی‌رایت
- [x] `MobileMenu`: drawer/sidebar برای موبایل

#### ۳-۲ | Homepage — `/fa` و `/en`

بخش‌های صفحه اصلی (scroll-based sections):

| بخش | توضیح |
|---|---|
| **Hero** | Headline بزرگ + انیمیشن مدرن (نه شبکه کپی‌شده) + 2 CTA |
| **Services** | کارت‌های خدمات با آیکون Lucide |
| **Solutions** | کارت‌های راهکار با gradient |
| **Approach** | Stepper یا Timeline فرایند همکاری |
| **About** | معرفی NextMinds + ذکر نام تکاپوگران سپهر مانا |
| **Team** | گرید تیم (fetch از API) |
| **Projects** | گرید پروژه‌ها با لینک endpoint (fetch از API) |
| **Surveys** | کارت نظرسنجی‌های فعال |
| **Contact** | فرم تماس + شماره مستقیم |

#### ۳-۳ | صفحات داخلی

- [x] `/[lang]/team` → لیست تیم
- [x] `/[lang]/team/:slug` → پروفایل عضو
- [x] `/[lang]/projects` → لیست پروژه‌ها با فیلتر نوع
- [x] `/[lang]/projects/:slug` → جزئیات + link/embed endpoint
- [x] `/[lang]/dashboards` → embed داشبورد PowerBI (iframe)
- [x] `/[lang]/collaboration` → فرم همکاری full-page
- [x] `/[lang]/surveys` → لیست نظرسنجی‌ها
- [x] `/[lang]/surveys/:slug` → فرم نظرسنجی داینامیک
- [x] `/hackathon` → redirect یا embed رویداد هکاتون

#### ۳-۴ | Components مشترک

- [x] `ProjectCard` — thumbnail, title, type badge, link
- [x] `TeamCard` — photo/initials, name, role
- [x] `SurveyCard` — title, description, CTA
- [x] `ContactForm` — controlled form + loading/success/error state
- [x] `CollaborationForm`
- [x] `SectionHeading` — label بالا، title بزرگ، description
- [x] `Reveal` — scroll-based animation با framer-motion
- [x] `AnimatedHero` — المان گرافیکی hero (جدید، نه کپی network visual)

---

### 🔷 فاز ۴ — برندینگ و طراحی بصری

- [x] تعریف Design Tokens (رنگ، تایپوگرافی، spacing) در Tailwind config
- [x] پالت رنگی NextMinds (تاریک/روشن یا تاریک-only مدرن)
- [x] لوگو و Brand Mark جدید NextMinds
- [x] فونت: Vazirmatn (FA) + Inter یا Geist (EN)
- [x] Dark mode به عنوان پیش‌فرض (با option روشن)
- [x] Favicon و OG Image جدید

> [!TIP]
> طراحی Hero می‌تواند از المان‌های گرافیکی انتزاعی (particle/mesh/blob) یا تایپوگرافی بزرگ با gradient استفاده کند — کاملاً متفاوت از tgsepmana

---

### 🔷 فاز ۵ — استقرار (Deployment) ✅ تکمیل شد

#### ۵-۱ | ساختار Docker
- [x] تنظیم Dockerfile برای Django (Gunicorn + Python 3.13)
- [x] تنظیم Dockerfile چندمرحله‌ای برای React (Node 22 Build + Sync)
- [x] تنظیم `docker-compose.prod.yml` با سه سرویس هماهنگ (Nginx + Backend + Frontend)
- [x] مانت ماندگار دیتابیس SQLite (`db.sqlite3`) و مدیا (`media/`) برای جلوگیری از پاک شدن اطلاعات
- [x] تنظیم کانفیگ Nginx Reverse Proxy برای API، پنل ادمین، استاتیک و مسیر تاییدیه SSL Certbot
- [x] فایل محیطی عملیاتی `.env.prod` و نمونه `.env.prod.example` با کلیدهای امنیتی
- [x] نگارش راهنمای کامل استقرار گام‌به‌گام در `README-DEPLOY.md`
- [ ] `nginx/nextminds.conf` (reverse proxy config)
- [ ] `.env.prod.example`

#### ۵-۳ | راه‌اندازی روی سرور (IP-based)

- [ ] آپلود compose و env روی سرور
- [ ] `docker-compose up -d`
- [ ] `python manage.py migrate && createsuperuser`
- [ ] `python manage.py collectstatic`
- [ ] تست از روی IP
- [ ] بعد از فعال شدن دامین: تنظیم DNS + SSL با Let's Encrypt (Certbot)

#### ۵-۴ | SSL و دامین

- [ ] پس از فعال شدن `nextminds.ir`: تنظیم A record
- [ ] Certbot با `--nginx` برای SSL خودکار
- [ ] Redirect HTTP→HTTPS در nginx
- [ ] تنظیم subdomains آینده (projects.nextminds.ir و غیره)

---

## تقسیم کار پیشنهادی

```
📁 nextminds/
├── backend/          ← Django project
├── frontend/         ← React + Vite project
├── nginx/            ← config files
├── docker-compose.yml
└── docker-compose.prod.yml
```

---

## ترتیب اجرا

```
فاز ۱ → فاز ۲ → فاز ۳ (موازی با ۲) → فاز ۴ → فاز ۵
```

> [!NOTE]
> فاز ۳ و ۴ می‌توانند موازی با فاز ۲ پیش بروند — React با mock data شروع می‌کند و بعد به API متصل می‌شود
