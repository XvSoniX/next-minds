from django.db import models


class Survey(models.Model):
    title_fa = models.CharField(max_length=300, verbose_name="عنوان (فارسی)")
    title_en = models.CharField(max_length=300, verbose_name="Title (English)")
    description_fa = models.TextField(blank=True, verbose_name="توضیحات (فارسی)")
    description_en = models.TextField(blank=True, verbose_name="Description (English)")
    slug = models.SlugField(unique=True, max_length=150, verbose_name="Slug")
    is_active = models.BooleanField(default=True, verbose_name="فعال")
    order = models.PositiveIntegerField(default=0, verbose_name="ترتیب")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "نظرسنجی"
        verbose_name_plural = "نظرسنجی‌ها"
        ordering = ["order", "-created_at"]

    def __str__(self):
        return self.title_fa


class SurveyResponse(models.Model):
    survey = models.ForeignKey(
        Survey,
        on_delete=models.CASCADE,
        related_name="responses",
        verbose_name="نظرسنجی"
    )
    data = models.JSONField(verbose_name="داده‌های پاسخ", default=dict)
    submitted_at = models.DateTimeField(auto_now_add=True, verbose_name="زمان ارسال")
    ip_address = models.GenericIPAddressField(null=True, blank=True, verbose_name="آدرس IP")

    class Meta:
        verbose_name = "پاسخ نظرسنجی"
        verbose_name_plural = "پاسخ‌های نظرسنجی"
        ordering = ["-submitted_at"]

    def __str__(self):
        return f"پاسخ به «{self.survey.title_fa}» — {self.submitted_at.strftime('%Y-%m-%d %H:%M')}"
