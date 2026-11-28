# راهنمای استقرار جامع و گام‌به‌گام NextMinds در محیط عملیاتی (Production)

این سند مراحل نهایی استقرار وب‌سایت **NextMinds (تکاپوگران سپهر مانا)** را روی سرور لینوکس با Docker و Nginx Reverse Proxy پوشش می‌دهد.

---

## ۱. کلیدها و اطلاعات حساسی که باید قبل از دیپلوی بدانید

| مشخصه | وضعیت فعلی در کد | اقدام لازم در سرور |
| :--- | :--- | :--- |
| **`DEBUG`** | در `.env.prod` برابر `False` قرار داده شده است. | حتماً در پروداکشن `False` بماند تا ارورهای سیستمی به کاربران لو نرود. |
| **`SECRET_KEY`** | یک کلید امن ۵۰ کاراکتری در `.env.prod` تولید شده است. | می‌توانید از همین استفاده کنید یا یک رشته تصادفی دیگر جایگزین کنید. |
| **`ALLOWED_HOSTS`** | شامل `nextminds.ir,www.nextminds.ir,localhost,127.0.0.1` | اگر قصد دارید قبل از فعال شدن دامین با IP سرور سایت را تست کنید، IP سرور را هم با کاما اضافه کنید (مثال: `185.x.x.x,nextminds.ir`). |
| **کاربر ادمین (Superuser)** | هنوز هیچ رمزی پیش‌فرض ثبت نشده (امنیت ۱۰۰٪) | پس از اولین اجرا، با یک دستور ساده در ترمینال سرور، یوزر و پسورد دلخواه خودتان را می‌سازید. |
| **ایمیل دریافت پیام‌ها** | `tgsepma@gmail.com` | در صورت نیاز به تغییر ایمیل مقصد، در `.env.prod` فیلد `CONTACT_RECIPIENT_EMAIL` را ادیت کنید. |
| **دیتابیس دیتابیس (`db.sqlite3`)** | روی دیسک هاست مانت شده است (`./backend/db.sqlite3`) | اطلاعات ثبت‌شده در ادمین‌پنل، پروژه‌ها و فرم‌ها با ریست کانتینرها **هرگز پاک نخواهند شد**. |

---

## ۲. استراتژی انتقال پروژه‌ها به سرور (پاسخ به سوال مهم شما)

> **پرسش:** آیا ابتدا NextMinds را روی سرور بگذارم بعد پروژه‌ها را منتقل کنم، یا همه را یکجا ببرم؟

**✅ پاسخ و بهترین روش فنی:**
ابتدا **فقط همین پوشه `nextminds`** را روی سرور دیپلوی کنید و مطمئن شوید که:
1. پورتال اصلی روی دامنه `nextminds.ir` و `www.nextminds.ir` در دسترس است.
2. گواهینامه SSL با موفقیت فعال شده است (`https://`).
3. وارد ادمین‌پنل شدید و دسترسی‌ها کامل است.

سپس پروژه‌های دیگر (مثل `hackaton - SahrAgaah` یا `ikac-mock`) را به عنوان کانتینرها یا وب‌سرورهای مستقل روی پورت‌های دیگر (مثلاً 5001 و 5002) بالا بیاورید و در پنل ادمین NextMinds با فیلد `endpoint_url` به آنها لینک دهید. این کار باعث می‌شود ریسک تداخل پورت‌ها یا خطاها صفر شود.

---

## ۳. مراحل گام‌به‌گام دیپلوی روی سرور لینوکس (Ubuntu / Debian)

### مرحله اول: نصب داکر در سرور
دستورات زیر را در سرور اجرا کنید:
```bash
sudo apt update && sudo apt install -y docker.io docker-compose-plugin curl git
sudo systemctl enable --now docker
```

---

### مرحله دوم: انتقال پروژه به سرور
روی سیستم خودتان (ترمینال ویندوز یا گیت‌بش)، پوشه `nextminds` را به سرور منتقل کنید:
```powershell
# از داخل کامپیوتر خودتان:
scp -r C:\Users\eternalask\Desktop\nextminds root@YOUR_SERVER_IP:/root/
```
*(یا می‌توانید پروژه را روی یک مخزن خصوصی گیت‌آب Push کرده و در سرور `git clone` کنید).*

---

### مرحله سوم: راه‌اندازی کانتینرها
در ترمینال سرور وارد پوشه پروژه شوید:
```bash
cd /root/nextminds

# بیلد و اجرای خودکار سه سرویس (Nginx + Backend Django + Frontend React)
docker compose -f docker-compose.prod.yml up -d --build
```

---

### مرحله چهارم: ساخت حساب مدیر (Superuser)
بلافاصله بعد از بالا آمدن کانتینر، با دستور زیر کاربر ادمین اصلی را بسازید:
```bash
docker compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser
```
نام کاربری، ایمیل و یک پسورد مطمئن وارد کنید.

هم‌اکنون سایت از طریق IP سرور یا دامنه در دسترس است:
- **سایت اصلی:** `http://nextminds.ir`
- **پنل ادمین جنگو:** `http://nextminds.ir/nextminds-admin/`

---

### مرحله پنجم: اتصال دامنه و فعال‌سازی SSL رایگان (Let's Encrypt)

اگر رکورد A دامنه `nextminds.ir` و `www.nextminds.ir` را در پنل کلودفلر یا ارائه‌دهنده DNS به IP سرورتان متصل کرده‌اید:

۱. نرم‌افزار Certbot را روی سرور نصب کنید:
```bash
sudo apt install -y certbot
```

۲. دستور زیر را برای دریافت گواهی SSL از طریق وب‌روت Nginx اجرا کنید:
```bash
sudo certbot certonly --webroot -w /root/nextminds/certbot/www -d nextminds.ir -d www.nextminds.ir --agree-tos --email tgsepma@gmail.com
```

۳. فایل کانفیگ Nginx آماده SSL را فعال نمایید یا پورت 443 را برای HTTPS تنظیم کنید.

---

## ۴. دستورات مانیتورینگ و نگهداری

- **مشاهده لاگ‌های زنده پروژه:**
  ```bash
  docker compose -f docker-compose.prod.yml logs -f
  ```
- **ری‌استارت سرویس‌ها:**
  ```bash
  docker compose -f docker-compose.prod.yml restart
  ```
- **بکاپ‌گیری از دیتابیس:**
  ```bash
  cp /root/nextminds/backend/db.sqlite3 /root/backup_db_$(date +%F).sqlite3
  ```
- **خاموش کردن سرویس‌ها:**
  ```bash
  docker compose -f docker-compose.prod.yml down
  ```
