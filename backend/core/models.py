from django.db import models


class SiteConfig(models.Model):
    """Singleton model — only one row should ever exist."""

    name_fa = models.CharField(max_length=200, default="نکست‌مایندز")
    name_en = models.CharField(max_length=200, default="NextMinds")
    corporate_name_fa = models.CharField(max_length=200, default="تکاپوگران سپهر مانا")
    corporate_name_en = models.CharField(max_length=200, default="Takapoo Garan Sepehr Mana")
    registration_number = models.CharField(max_length=50, default="676183")
    tagline_fa = models.CharField(max_length=500, blank=True)
    tagline_en = models.CharField(max_length=500, blank=True)
    phone = models.CharField(max_length=50, default="+989912777691")
    phone_display_fa = models.CharField(max_length=50, default="۰۹۹۱ ۲۷۷ ۷۶۹۱")
    phone_display_en = models.CharField(max_length=50, default="0991 277 7691")
    contact_email = models.EmailField(default="tgsepma@gmail.com")
    linkedin_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    telegram_url = models.CharField(max_length=200, default="https://t.me/tgsepma")
    site_url = models.URLField(default="https://nextminds.ir")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "تنظیمات سایت"
        verbose_name_plural = "تنظیمات سایت"

    def __str__(self):
        return f"تنظیمات سایت NextMinds — آخرین بروزرسانی: {self.updated_at.strftime('%Y-%m-%d')}"

    def save(self, *args, **kwargs):
        self.pk = 1  # Always update row 1 — enforce singleton
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj
