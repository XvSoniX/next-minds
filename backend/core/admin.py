from django.contrib import admin
from .models import SiteConfig


@admin.register(SiteConfig)
class SiteConfigAdmin(admin.ModelAdmin):
    list_display = ["name_en", "corporate_name_en", "registration_number", "contact_email", "updated_at"]
    fieldsets = (
        ("برند", {
            "fields": ("name_fa", "name_en", "corporate_name_fa", "corporate_name_en", "registration_number", "tagline_fa", "tagline_en")
        }),
        ("اطلاعات تماس", {
            "fields": ("phone", "phone_display_fa", "phone_display_en", "contact_email", "site_url")
        }),
        ("شبکه‌های اجتماعی", {
            "fields": ("linkedin_url", "instagram_url", "telegram_url")
        }),
    )

    def has_add_permission(self, request):
        return not SiteConfig.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False
