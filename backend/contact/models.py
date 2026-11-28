from django.db import models


class ContactSubmission(models.Model):
    name = models.CharField(max_length=200, verbose_name="نام")
    organization = models.CharField(max_length=300, blank=True, verbose_name="سازمان")
    email = models.EmailField(verbose_name="ایمیل")
    phone = models.CharField(max_length=50, verbose_name="تلفن")
    message = models.TextField(verbose_name="پیام")
    submitted_at = models.DateTimeField(auto_now_add=True, verbose_name="زمان ارسال")
    is_reviewed = models.BooleanField(default=False, verbose_name="بررسی شده")

    class Meta:
        verbose_name = "فرم تماس"
        verbose_name_plural = "فرم‌های تماس"
        ordering = ["-submitted_at"]

    def __str__(self):
        return f"{self.name} — {self.submitted_at.strftime('%Y-%m-%d %H:%M')}"


class CollaborationSubmission(models.Model):
    name = models.CharField(max_length=200, verbose_name="نام")
    organization = models.CharField(max_length=300, blank=True, verbose_name="سازمان")
    email = models.EmailField(verbose_name="ایمیل")
    phone = models.CharField(max_length=50, verbose_name="تلفن")
    message = models.TextField(verbose_name="شرح پروژه")
    submitted_at = models.DateTimeField(auto_now_add=True, verbose_name="زمان ارسال")
    is_reviewed = models.BooleanField(default=False, verbose_name="بررسی شده")

    class Meta:
        verbose_name = "درخواست همکاری"
        verbose_name_plural = "درخواست‌های همکاری"
        ordering = ["-submitted_at"]

    def __str__(self):
        return f"{self.name} ({self.organization}) — {self.submitted_at.strftime('%Y-%m-%d %H:%M')}"
