# ۵. استقرار، داکر و عملیات سرور (Deployment, Docker & DevOps)

---

## ۱. فایل‌های کلیدی دوآپس در ریشه پروژه

| فایل | وظیفه |
| :--- | :--- |
| `docker-compose.prod.yml` | مدیریت اجرای هماهنگ ۳ کانتینر Backend, Frontend و Nginx |
| `backend/Dockerfile` | ساخت ایمیج پایتون بدون نیازمندی apt-get (مناسب سرورهای داخلی و خارجی) |
| `frontend/Dockerfile` | بیلد چندمرحله‌ای (Node 22) و همگام‌سازی فایل‌های dist با ولوم Nginx |
| `nginx/nginx.conf` | تنظیمات وب‌سرور، روت‌ها، فشرده‌سازی Gzip و اعتبارسنجی خودکار Certbot |
| `.env.prod` | مقادیر محرمانه (SECRET_KEY, ALLOWED_HOSTS, DEBUG=False) |
| `.env.prod.example` | الگوی عمومی بدون افشای رمزها (تنها فایلی که در گیت ذخیره می‌شود) |
| `.gitignore` | فیلتر دقیق فایل‌های دیتابیس، کش‌ها، نودماژول‌ها و فایل‌های `.env` |

---

## ۲. کانفیگ `docker-compose.prod.yml`

```yaml
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: always
    env_file:
      - .env.prod
    volumes:
      - backend_static:/app/staticfiles
      - backend_media:/app/media
      - ./backend/db.sqlite3:/app/db.sqlite3  # ماندگاری ۱۰۰٪ دیتابیس روی سرور
    expose:
      - "8000"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    restart: always
    volumes:
      - frontend_dist:/usr/share/nginx/html

  nginx:
    image: nginx:alpine
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/conf.d/default.conf:ro
      - frontend_dist:/usr/share/nginx/html:ro
      - backend_static:/app/staticfiles:ro
      - backend_media:/app/media:ro
      - ./certbot/conf:/etc/letsencrypt:ro
      - ./certbot/www:/var/www/certbot:ro
    depends_on:
      - backend
      - frontend

volumes:
  backend_static:
  backend_media:
  frontend_dist:
```

### مزیت حیاتی معماری ولوم‌ها:
1. **دیتابیس SQLite روی هاست مانت شده است:** اگر صدها بار کانتینر را ری‌بیلد کنید یا آپدیت بدهید، دیتابیس و داده‌های ثبت‌شده در ادمین‌پنل پاک نخواهند شد.
2. **پوشه Media روی ولوم مستقل است:** تصاویری که برای پروژه‌ها یا تیم آپلود می‌کنید، ماندگار هستند.
3. **فرانت‌اند در کانتینر اختصاصی سینک می‌شود:** بدون نیاز به حذف دستی ولوم‌ها، کدهای جدید فرانت‌اند روی Nginx جایگزین می‌شوند.

---

## ۳. تنظیمات دامین، کلودفلر و گواهی SSL

### مرحله ۱: اتصال دامنه (A-Record)
در پنل دامنه‌تان:
- رکورد `@` اشاره کند به IP سرور
- رکورد `www` اشاره کند به IP سرور

### مرحله ۲: دریافت گواهی رایگان SSL Let's Encrypt
کانفیگ Nginx از قبل مسیر `/.well-known/acme-challenge/` را دارد. کافیست در سرور لینوکس دستور زیر را اجرا کنید:
```bash
sudo apt install -y certbot
sudo certbot certonly --webroot -w /root/nextminds/certbot/www -d nextminds.ir -d www.nextminds.ir --agree-tos --email tgsepma@gmail.com
```

*(نکته: اگر از پروکسی ابری Cloudflare استفاده کنید، تنها با انتخاب حالت SSL Full در کلودفلر، بدون نیاز به Certbot هم سایت روی HTTPS سبز خواهد شد).*

---

## ۴. دستورات رایج در سرور (Cheatsheet)

```bash
# بیلد و استارت همه سرویس‌ها در پس‌زمینه
docker compose -f docker-compose.prod.yml up -d --build

# مشاهده وضعیت و لاگ‌ها به صورت بلادرنگ
docker compose -f docker-compose.prod.yml logs -f

# ورود به ترمینال کانتینر بک‌اند
docker compose -f docker-compose.prod.yml exec backend bash

# ساخت سوپریوزر جنگو برای ورود به پنل ادمین
docker compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser

# ری‌استارت سرویس‌ها
docker compose -f docker-compose.prod.yml restart

# بکاپ‌گیری از دیتابیس
cp backend/db.sqlite3 backup_$(date +%F).sqlite3
```
