from django.db import models


class TeamMember(models.Model):
    name_fa = models.CharField(max_length=200, verbose_name="نام (فارسی)")
    name_en = models.CharField(max_length=200, verbose_name="Name (English)")
    role_fa = models.CharField(max_length=300, verbose_name="سمت (فارسی)")
    role_en = models.CharField(max_length=300, verbose_name="Role (English)")
    bio_fa = models.TextField(blank=True, verbose_name="بیوگرافی (فارسی)")
    bio_en = models.TextField(blank=True, verbose_name="Bio (English)")
    education_fa = models.TextField(
        blank=True,
        verbose_name="تحصیلات (فارسی)",
        help_text="هر مورد در یک خط"
    )
    education_en = models.TextField(
        blank=True,
        verbose_name="Education (English)",
        help_text="One entry per line"
    )
    photo = models.ImageField(
        upload_to="team/photos/",
        blank=True,
        null=True,
        verbose_name="تصویر"
    )
    initials = models.CharField(max_length=5, verbose_name="حروف اول", help_text="e.g. AY")
    slug = models.SlugField(unique=True, max_length=100, verbose_name="Slug")
    is_active = models.BooleanField(default=True, verbose_name="فعال")
    order = models.PositiveIntegerField(default=0, verbose_name="ترتیب نمایش")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "عضو تیم"
        verbose_name_plural = "اعضای تیم"
        ordering = ["order", "name_en"]

    def __str__(self):
        return f"{self.name_en} — {self.role_en}"
