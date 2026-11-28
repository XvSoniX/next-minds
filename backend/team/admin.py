from django.contrib import admin
from .models import TeamMember


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ["name_en", "role_en", "initials", "order", "is_active"]
    list_editable = ["order", "is_active"]
    list_filter = ["is_active"]
    search_fields = ["name_fa", "name_en", "role_fa", "role_en"]
    prepopulated_fields = {"slug": ("name_en",)}
    fieldsets = (
        ("هویت", {
            "fields": ("slug", "initials", "photo", "is_active", "order")
        }),
        ("نام و سمت", {
            "fields": ("name_fa", "name_en", "role_fa", "role_en")
        }),
        ("بیوگرافی و تحصیلات", {
            "fields": ("bio_fa", "bio_en", "education_fa", "education_en")
        }),
    )
