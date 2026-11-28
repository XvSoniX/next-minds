from django.contrib import admin
from .models import Survey, SurveyResponse


class SurveyResponseInline(admin.TabularInline):
    model = SurveyResponse
    extra = 0
    readonly_fields = ["submitted_at", "ip_address", "data"]
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Survey)
class SurveyAdmin(admin.ModelAdmin):
    list_display = ["title_fa", "title_en", "slug", "is_active", "order", "response_count"]
    list_editable = ["is_active", "order"]
    prepopulated_fields = {"slug": ("title_en",)}
    inlines = [SurveyResponseInline]

    def response_count(self, obj):
        return obj.responses.count()
    response_count.short_description = "تعداد پاسخ"


@admin.register(SurveyResponse)
class SurveyResponseAdmin(admin.ModelAdmin):
    list_display = ["survey", "submitted_at", "ip_address"]
    list_filter = ["survey", "submitted_at"]
    date_hierarchy = "submitted_at"
    readonly_fields = ["survey", "data", "submitted_at", "ip_address"]

    def has_add_permission(self, request):
        return False
