from django.contrib import admin, messages
import json

from django.http import HttpResponse
from django.shortcuts import get_object_or_404, redirect
from django.template.response import TemplateResponse
from django.urls import path, reverse
from django.utils.html import format_html

from .models import Answer, Candidate, InterviewResult, Result, RoleChoice, SpecialReports, StageProgress


def special_reports_response(admin_site, request, model):
    candidates = list(export_queryset())
    selected = request.GET.get("candidate")
    dossier = None
    if selected:
        candidate = next((row for row in candidates if str(row.id) == selected), None)
        if candidate:
            dossier = candidate_dossier(candidate)
    return TemplateResponse(
        request,
        "admin/talent/special_reports.html",
        {
            **admin_site.each_context(request),
            "opts": model._meta,
            "title": "گزارشات ویژه MindCompass",
            "cohort": cohort_analytics(candidates),
            "dossier": dossier,
            "candidates": candidates,
        },
    )
from .exports import candidate_dossier, cohort_analytics, export_payload, export_queryset
from .ranking import update_interview_ranks


class RoleChoiceInline(admin.TabularInline):
    model = RoleChoice
    extra = 0
    readonly_fields = ["role_id", "rank", "free_text"]
    can_delete = False


class ResultInline(admin.StackedInline):
    model = Result
    extra = 0
    can_delete = False
    readonly_fields = ["scores", "flags", "role_matches", "gaps", "report", "bank_version", "computed_at"]


class InterviewInline(admin.StackedInline):
    model = InterviewResult
    extra = 0
    fields = ["interviewer_name", "interview_date", "communication_score", "technical_depth_score", "cultural_fit_score", "overall_impression", "strengths_observed", "concerns", "recommendation", "final_rank", "notes"]


@admin.register(Candidate)
class CandidateAdmin(admin.ModelAdmin):
    list_display = [
        "first_name",
        "last_name",
        "status",
        "fit_badge",
        "validity_badge",
        "risk_badge",
        "system_rank",
        "interview_rank",
        "duration_display",
        "submitted_at",
        "resume_link",
        "report_link",
    ]
    list_display_links = ["first_name", "last_name"]
    list_filter = ["status", "experience_level", "submitted_at"]
    search_fields = ["first_name", "last_name", "email", "phone"]
    ordering = ["system_rank", "-submitted_at"]
    list_per_page = 50
    date_hierarchy = "submitted_at"
    readonly_fields = ["id", "resume_token", "created_at", "updated_at", "submitted_at", "system_rank", "interview_rank", "ip_address", "form_duration_s", "ip_hash", "user_agent_hash", "final_feedback"]
    inlines = [RoleChoiceInline, ResultInline, InterviewInline]
    fieldsets = (
        (
            "مشخصات متقاضی",
            {
                "fields": (
                    "first_name",
                    "last_name",
                    "email",
                    "phone",
                    "city",
                    "age_range",
                    "education_level",
                    "field_of_study",
                    "experience_level",
                    "weekly_hours",
                    "links",
                    "motivation_text",
                )
            },
        ),
        ("رزومه", {"fields": ("resume",)}),
        (
            "وضعیت و ارزیابی",
            {
                "fields": (
                    "status",
                    "system_rank",
                    "interview_rank",
                    "submitted_at",
                    "final_feedback",
                    "owner_note",
                )
            },
        ),
        (
            "اطلاعات فنی",
            {
                "classes": ("collapse",),
                "fields": ("id", "resume_token", "created_at", "updated_at", "info_notice_accepted_at", "ip_address", "form_duration_s", "ip_hash", "user_agent_hash"),
            },
        ),
    )

    class Media:
        css = {"all": ("talent/admin_candidate.css",)}

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("result", "interview_result").prefetch_related("role_choices", "stage_progress")

    @admin.display(description="زمان کل")
    def duration_display(self, obj):
        total = obj.total_duration_s
        if total is None:
            return "—"
        minutes, seconds = divmod(total, 60)
        return format_html('<span class="mc-pill">{}</span>', f"{minutes}:{seconds:02d}")

    @admin.display(description="گزارش")
    def report_link(self, obj):
        url = reverse("admin:talent_candidate_report", args=[obj.pk])
        return format_html('<a href="{}">مشاهده گزارش</a>', url)

    @admin.display(description="تناسب")
    def fit_badge(self, obj):
        result = getattr(obj, "result", None)
        value = result.scores.get("fit_index") if result else None
        if value is None:
            return "—"
        tone = "good" if value >= 65 else "warn" if value >= 45 else "bad"
        return format_html('<span class="mc-pill {}">{}</span>', tone, value)

    @admin.display(description="اعتبار")
    def validity_badge(self, obj):
        result = getattr(obj, "result", None)
        value = result.scores.get("validity_index") if result else None
        if value is None:
            return "—"
        tone = "good" if value >= 75 else "warn" if value >= 55 else "bad"
        return format_html('<span class="mc-pill {}">{}</span>', tone, value)

    @admin.display(description="ریسک")
    def risk_badge(self, obj):
        result = getattr(obj, "result", None)
        if not result:
            return "—"
        value = result.scores.get("risk_score")
        level = result.scores.get("risk_level", "medium")
        tone = {"low": "good", "medium": "warn", "high": "bad"}.get(level, "warn")
        label = {"low": "کم", "medium": "متوسط", "high": "بالا"}.get(level, "—")
        return format_html('<span class="mc-pill {}">{} · {}</span>', tone, value, label)

    @admin.display(description="رزومه")
    def resume_link(self, obj):
        if not obj.resume:
            return "—"
        return format_html('<a href="{}" target="_blank" rel="noopener">دانلود</a>', obj.resume.url)

    def get_urls(self):
        custom = [
            path("<uuid:candidate_id>/report/", self.admin_site.admin_view(self.report_view), name="talent_candidate_report"),
            path("<uuid:candidate_id>/export.json", self.admin_site.admin_view(self.export_one_view), name="talent_candidate_export"),
            path("export-all.json", self.admin_site.admin_view(self.export_all_view), name="talent_export_all"),
            path("special-reports/", self.admin_site.admin_view(self.special_reports_view), name="talent_special_reports"),
        ]
        return custom + super().get_urls()

    def _json_download(self, payload, filename):
        response = HttpResponse(json.dumps(payload, ensure_ascii=False, indent=2, default=str), content_type="application/json; charset=utf-8")
        response["Content-Disposition"] = f'attachment; filename="{filename}"'
        return response

    def export_one_view(self, request, candidate_id):
        candidate = get_object_or_404(export_queryset(), pk=candidate_id)
        return self._json_download(export_payload([candidate]), f"mindcompass-{candidate_id}.json")

    def export_all_view(self, request):
        return self._json_download(export_payload(export_queryset()), "mindcompass-all.json")

    def special_reports_view(self, request):
        return special_reports_response(self.admin_site, request, self.model)

    def report_view(self, request, candidate_id):
        candidate = get_object_or_404(Candidate.objects.select_related("result", "interview_result").prefetch_related("role_choices"), pk=candidate_id)
        if request.method == "POST":
            data = request.POST
            try:
                def score(name):
                    value = data.get(name)
                    if value in (None, ""):
                        return None
                    value = int(value)
                    if not 0 <= value <= 100:
                        raise ValueError
                    return value
                rank = int(data["final_rank"]) if data.get("final_rank") else None
                if rank is not None and rank not in range(1, 6):
                    raise ValueError
                result, _ = InterviewResult.objects.get_or_create(candidate=candidate)
                result.interviewer_name = data.get("interviewer_name", "")[:150]
                result.interview_date = data.get("interview_date") or None
                result.communication_score = score("communication_score")
                result.technical_depth_score = score("technical_depth_score")
                result.cultural_fit_score = score("cultural_fit_score")
                result.recommendation = data.get("recommendation", "")
                if result.recommendation and result.recommendation not in dict(InterviewResult.Recommendation.choices):
                    raise ValueError
                result.final_rank = rank
                for field in ("overall_impression", "strengths_observed", "concerns", "notes"):
                    setattr(result, field, data.get(field, "")[:10000])
                result.save()
                if candidate.status not in (Candidate.Status.REJECTED, Candidate.Status.ARCHIVED):
                    candidate.status = Candidate.Status.INTERVIEWED
                    candidate.save(update_fields=["status", "updated_at"])
                update_interview_ranks()
                self.message_user(request, "نتیجه مصاحبه ثبت شد.", messages.SUCCESS)
                return redirect(request.path)
            except (ValueError, TypeError):
                self.message_user(request, "ورودی‌ها نامعتبر است؛ لطفاً مقادیر را بررسی کنید.", messages.ERROR)
        result = getattr(candidate, "result", None)
        return TemplateResponse(
            request,
            "admin/talent/candidate/report.html",
            {
                **self.admin_site.each_context(request),
                "opts": self.model._meta,
                "title": f"گزارش {candidate}",
                "candidate": candidate,
                "report": result,
                "interview": getattr(candidate, "interview_result", None),
                "gaps": result.gaps if result else [],
                "role_matches": result.role_matches if result else {},
                "recommendation_choices": InterviewResult.Recommendation.choices,
                "report_blocks": result.report if result else {},
                "stage_progress": list(candidate.stage_progress.all().order_by("stage")),
            },
        )


@admin.register(InterviewResult)
class InterviewResultAdmin(admin.ModelAdmin):
    list_display = ["candidate", "interviewer_name", "interview_date", "recommendation", "final_rank", "updated_at"]
    list_filter = ["recommendation", "interview_date"]
    search_fields = ["candidate__first_name", "candidate__last_name", "interviewer_name"]
    list_per_page = 50
    autocomplete_fields = ["candidate"]

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("candidate")


admin.site.register(Answer)
admin.site.register(StageProgress)


@admin.register(SpecialReports)
class SpecialReportsAdmin(admin.ModelAdmin):
    """Renders the MindCompass special reports dashboard as an app section."""

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        return special_reports_response(self.admin_site, request, self.model)
