from django.contrib import admin
from .models import ContactSubmission, CollaborationSubmission


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ["name", "organization", "email", "phone", "submitted_at", "is_reviewed"]
    list_editable = ["is_reviewed"]
    list_filter = ["is_reviewed", "submitted_at"]
    search_fields = ["name", "organization", "email", "phone"]
    date_hierarchy = "submitted_at"
    readonly_fields = ["name", "organization", "email", "phone", "message", "submitted_at"]

    def has_add_permission(self, request):
        return False


@admin.register(CollaborationSubmission)
class CollaborationSubmissionAdmin(admin.ModelAdmin):
    list_display = ["name", "organization", "email", "phone", "submitted_at", "is_reviewed"]
    list_editable = ["is_reviewed"]
    list_filter = ["is_reviewed", "submitted_at"]
    search_fields = ["name", "organization", "email"]
    date_hierarchy = "submitted_at"
    readonly_fields = ["name", "organization", "email", "phone", "message", "submitted_at"]

    def has_add_permission(self, request):
        return False
