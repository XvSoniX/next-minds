# مرجع سایت tgsepmana — پایه طراحی NextMinds

> این فایل اطلاعات استخراج‌شده از سورس کد `tgawpman` را نگه می‌دارد.  
> هدف: نقشه‌ی بخش‌ها، کاربردها، و محتوای واقعی برای پیاده‌سازی مجدد در nextminds.ir

---

## ۱. اطلاعات شرکت

| فیلد | مقدار |
|---|---|
| نام ثبتی | تکاپوگران سپهر مانا |
| نام برند جدید | NextMinds |
| شماره ثبت | ۶۷۶۱۸۳ |
| تلفن | 09912777691 |
| ایمیل | tgsepma@gmail.com |
| سوشال | LinkedIn / Instagram / Telegram (@tgsepma) |
| دامین قدیم | tgsepmana.com |
| دامین جدید | nextminds.ir |

---

## ۲. ساختار صفحات (Routes)

```
/                        → redirect به /fa
/[locale]/               → Homepage (fa | en)
/[locale]/dashboards     → داشبوردهای PowerBI
/[locale]/analysis-and-design → تحلیل و طراحی (پروژه PowerBI)
/[locale]/collaboration  → فرم همکاری / مشارکت
/[locale]/projects       → لیست پروژه‌ها
/[locale]/projects/[slug]→ صفحه تکی پروژه
/[locale]/team           → تیم
/[locale]/team/[slug]    → پروفایل عضو تیم
/[locale]/surveys        → لیست سرویس‌های نظرسنجی
/[locale]/survey/elderly-care → نظرسنجی مراقبت سالمندان
/hackaton                → رویداد هکاتون (فایل استاتیک HTML در public/)
/admin                   → پنل ادمین
/admin/login             → لاگین ادمین (cookie-based session)
/admin/submissions       → مشاهده فرم‌های ارسالی
/admin/team              → مدیریت تیم
/admin/didban            → ابزار مانیتورینگ داخلی (Python-based)
/admin/didban/accounts   → حساب‌های didban
/api/contact             → API فرم تماس → email
/api/collaboration       → API فرم همکاری → email
/api/survey              → API ارسال نظرسنجی
/api/admin/auth          → احراز هویت ادمین
/api/admin/submissions   → مدیریت submissions
/api/admin/survey-export/elderly-care → export Excel نظرسنجی
/api/admin/team          → CRUD تیم
/api/admin/didban        → API didban
```

---

## ۳. بخش‌های Homepage (anchor-based)

| ID بخش | عنوان FA | عنوان EN | نوع |
|---|---|---|---|
| hero | پیچیدگی به مزیت دیجیتال | Turning complexity into digital advantage | انیمیشن network + CTA |
| services | خدمات | Services | لیست خدمات با آیکون |
| solutions | راهکارها | Solutions | کارت‌های راهکار |
| approach | روش همکاری | Our approach | مراحل فرآیند |
| about | درباره ما | About | معرفی شرکت (اینجا تکاپوگران ذکر می‌شود) |
| team | تیم | Team | کارت‌های تیم |
| surveys | پرسشنامه‌ها | Surveys | لینک سرویس‌های نظرسنجی |
| projects | پروژه‌ها | Projects | کارت پروژه‌ها با لینک |
| contact | تماس | Contact | فرم تماس + شماره مستقیم |

---

## ۴. محتوای ناوبری (Navigation Items)

```
داشبوردها → /[locale]/dashboards
رویداد هکاتون → /hackaton  (استاتیک)
تحلیل و طراحی → /[locale]/analysis-and-design
خدمات → #services
راهکارها → #solutions
روش همکاری → #approach
درباره ما → #about
تیم → #team
پرسشنامه‌ها → /[locale]/surveys
CTA دکمه → /[locale]/collaboration  ("شروع گفتگو")
```

---

## ۵. تیم مدیران

| نام | سمت |
|---|---|
| امیرمحمد یوسفی | مدیرعامل و عضو هیئت مدیره |
| لیلا شریعتی | رئیس هیئت مدیره |
| حمید فدائی | عضو تیم |

تحصیلات: کارشناسی ارشد مدیریت (دانشگاه صنعتی مالک اشتر) + کارشناسی مهندسی نرم‌افزار

---

## ۶. خدمات

- طراحی معماری سیستم‌های سازمانی
- توسعه نرم‌افزار (Backend / Frontend / Mobile)
- یکپارچه‌سازی داده و فرایند (ETL, Integration)
- هوش تجاری و داشبورد (Power BI, Tableau)
- پشتیبانی و نگهداری سیستم‌ها

---

## ۷. راهکارها

- سیستم‌های ERP و BPM سازمانی
- پلتفرم‌های مبتنی بر داده
- خدمات ابری و زیرساخت

---

## ۸. تکنولوژی‌های ذکرشده (Stack قبلی)

**Frontend:** Next.js 14 (TypeScript), next-intl, motion (Framer Motion), lucide-react, Vazirmatn, Tailwind  
**Backend:** Next.js API Routes  
**i18n:** next-intl با مسیر `/fa` و `/en`  
**Admin Auth:** Cookie-based (`admin_session` = `ADMIN_SECRET`)  
**ایمیل:** از طریق API route مستقیم ارسال می‌شد  
**CMS:** cms.mhka.cloud (تصاویر remote pattern)  
**Didban:** ابزار Python مانیتورینگ داخلی  
**Public Static:** هکاتون HTML استاتیک در `/public/hackaton/`  
**داشبورد:** PowerBI embed در `/public/dashboard-demo/`

---

## ۹. i18n — نحوه پیاده‌سازی دوزبانه

- همه متن‌ها در `lib/content.ts` (نه فایل JSON خارجی)
- ساختار: `content['fa'].section.field`
- RTL برای فارسی / LTR برای انگلیسی (در `<html dir="">` با LocaleAttributes)
- فونت Vazirmatn برای هر دو زبان
- `generateStaticParams` → `[{locale: "fa"}, {locale: "en"}]`
- redirect `/` → `/fa`
- سوئیچ زبان در هدر با لینک مستقیم

---

## ۱۰. Admin Panel

- **Auth:** cookie ساده (`admin_session` == `ADMIN_SECRET` env)
- **بخش‌ها:** submissions، team CRUD، survey export (xlsx)، didban
- **didban:** ابزار Python جداگانه در پوشه `didban/` (فایل‌های `.py` و `bank.json`)

---

## ۱۱. نکات طراحی برای NextMinds

> [!IMPORTANT]
> این نکات از جلسه برنامه‌ریزی است — طراحی **کاملاً جدید** است، نه کپی

- برند **NextMinds** روی `nextminds.ir`
- نام **تکاپوگران سپهر مانا** در بخش About/Footer ذکر می‌شود (نام حقوقی شرکت)
- Stack جدید: **Django (Backend) + React (Frontend)**
- دوزبانه (FA/EN) با RTL/LTR
- هر پروژه/داشبورد → subdomain یا path (`/projects/slug` یا `projects.nextminds.ir`)
- هکاتون → subdomain یا path جداگانه
- پنل ادمین Django با Django Admin یا custom
- سرور اختصاصی (IP-based تا دامین فعال شود)
- Dockerized deployment با nginx reverse proxy
