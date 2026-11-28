from django.db import models


class ProjectType(models.TextChoices):
    DASHBOARD = "dashboard", "Dashboard / BI"
    WEB_APP = "webapp", "Web Application"
    TOOL = "tool", "Internal Tool"
    EVENT = "event", "Event / Hackathon"
    MOCK = "mock", "Mock / Prototype"
    OTHER = "other", "Other"


class Project(models.Model):
    title_fa = models.CharField(max_length=300, verbose_name="عنوان (فارسی)")
    title_en = models.CharField(max_length=300, verbose_name="Title (English)")
    description_fa = models.TextField(blank=True, verbose_name="توضیحات (فارسی)")
    description_en = models.TextField(blank=True, verbose_name="Description (English)")
    slug = models.SlugField(unique=True, max_length=150, verbose_name="Slug")
    thumbnail = models.ImageField(
        upload_to="projects/thumbnails/",
        blank=True,
        null=True,
        verbose_name="تصویر شاخص"
    )
    project_type = models.CharField(
        max_length=20,
        choices=ProjectType.choices,
        default=ProjectType.OTHER,
        verbose_name="نوع پروژه"
    )
    # Where this project lives — a URL path like /dashboards or an external URL
    endpoint_url = models.CharField(
        max_length=500,
        blank=True,
        verbose_name="آدرس اندپوینت",
        help_text="مسیر داخلی مثل /fa/dashboards یا آدرس خارجی"
    )
    tags = models.CharField(
        max_length=300,
        blank=True,
        verbose_name="تگ‌ها",
        help_text="Comma-separated tags"
    )
    is_active = models.BooleanField(default=True, verbose_name="فعال")
    is_featured = models.BooleanField(default=False, verbose_name="ویژه (نمایش در صفحه اصلی)")
    order = models.PositiveIntegerField(default=0, verbose_name="ترتیب نمایش")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "پروژه"
        verbose_name_plural = "پروژه‌ها"
        ordering = ["order", "-created_at"]

    def __str__(self):
        return f"[{self.get_project_type_display()}] {self.title_en}"
