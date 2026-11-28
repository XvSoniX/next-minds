from django.contrib import admin
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title_en", "project_type", "is_active", "is_featured", "order", "updated_at"]
    list_editable = ["is_active", "is_featured", "order"]
    list_filter = ["project_type", "is_active", "is_featured"]
    search_fields = ["title_fa", "title_en", "slug", "tags"]
    prepopulated_fields = {"slug": ("title_en",)}
    fieldsets = (
        ("شناسه", {
            "fields": ("slug", "project_type", "thumbnail", "is_active", "is_featured", "order", "tags")
        }),
        ("محتوا — فارسی", {
            "fields": ("title_fa", "description_fa")
        }),
        ("Content — English", {
            "fields": ("title_en", "description_en")
        }),
        ("اندپوینت", {
            "fields": ("endpoint_url",)
        }),
    )
