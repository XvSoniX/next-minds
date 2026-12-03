import uuid
from django.db import models


class Candidate(models.Model):
    class Status(models.TextChoices):
        DRAFT = "draft", "پیش‌نویس"
        SUBMITTED = "submitted", "ثبت‌شده"
        IN_REVIEW = "in_review", "در حال بررسی"
        INTERVIEWED = "interviewed", "مصاحبه‌شده"
        SHORTLISTED = "shortlisted", "منتخب"
        REJECTED = "rejected", "ردشده"
        ARCHIVED = "archived", "بایگانی‌شده"

    class Experience(models.TextChoices):
        STUDENT = "student", "دانشجو"
        INTERN = "intern", "کارآموز"
        JUNIOR = "junior", "تازه‌کار"
        MID = "mid", "میان‌رده"
        SENIOR = "senior", "ارشد"
        MANAGER = "manager", "مدیر"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    resume_token = models.UUIDField(default=uuid.uuid4, unique=True, editable=False, db_index=True)
    first_name = models.CharField(max_length=100, verbose_name="نام")
    last_name = models.CharField(max_length=120, verbose_name="نام خانوادگی")
    phone = models.CharField(max_length=32, verbose_name="شماره تماس")
    email = models.EmailField(verbose_name="ایمیل")
    city = models.CharField(max_length=100, blank=True, verbose_name="شهر")
    age_range = models.CharField(max_length=30, blank=True, verbose_name="بازه سنی")
    education_level = models.CharField(max_length=60, blank=True, verbose_name="سطح تحصیلات")
    field_of_study = models.CharField(max_length=120, blank=True, verbose_name="رشته تحصیلی")
    experience_level = models.CharField(max_length=20, choices=Experience.choices, blank=True, verbose_name="سطح تجربه")
    weekly_hours = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="ساعت همکاری هفتگی")
    links = models.JSONField(default=dict, blank=True, verbose_name="پیوندها")
    motivation_text = models.TextField(blank=True, verbose_name="متن انگیزه")
    info_notice_accepted_at = models.DateTimeField(null=True, blank=True, verbose_name="زمان پذیرش اطلاعیه حریم خصوصی")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.DRAFT, db_index=True, verbose_name="وضعیت")
    owner_note = models.TextField(blank=True, verbose_name="یادداشت مالک")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True, verbose_name="زمان ایجاد")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="آخرین به‌روزرسانی")
    submitted_at = models.DateTimeField(null=True, blank=True, db_index=True, verbose_name="زمان ثبت نهایی")
    user_agent_hash = models.CharField(max_length=64, blank=True, verbose_name="اثر انگشت مرورگر")
    ip_hash = models.CharField(max_length=64, blank=True, verbose_name="اثر انگشت نشانی شبکه")
    ip_address = models.GenericIPAddressField(null=True, blank=True, verbose_name="نشانی IP")
    form_duration_s = models.PositiveIntegerField(null=True, blank=True, verbose_name="زمان تکمیل فرم (ثانیه)")
    system_rank = models.PositiveIntegerField(null=True, blank=True, db_index=True, verbose_name="رتبه سیستمی")
    interview_rank = models.PositiveSmallIntegerField(null=True, blank=True, db_index=True, verbose_name="رتبه مصاحبه")
    final_feedback = models.TextField(blank=True, verbose_name="بازخورد پایانی متقاضی")
    resume = models.FileField(upload_to="resumes/%Y/%m/", blank=True, verbose_name="فایل رزومه")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "متقاضی MindCompass"
        verbose_name_plural = "متقاضیان MindCompass"
        indexes = [models.Index(fields=["status", "submitted_at"]), models.Index(fields=["status", "system_rank"])]

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

    @property
    def total_duration_s(self):
        """Seconds from opening the form to final submission."""
        if not self.submitted_at:
            return None
        assessment = self.assessment_duration_s or max(0, int((self.submitted_at - self.created_at).total_seconds()))
        return assessment + (self.form_duration_s or 0)

    @property
    def assessment_duration_s(self):
        """Seconds spent answering the assessment (sum of stage durations)."""
        total = sum(progress.duration_s or 0 for progress in self.stage_progress.all())
        return total or None

    @staticmethod
    def _clock(seconds):
        if seconds is None:
            return "—"
        minutes, rest = divmod(int(seconds), 60)
        if minutes >= 60:
            hours, minutes = divmod(minutes, 60)
            return f"{hours}:{minutes:02d}:{rest:02d}"
        return f"{minutes}:{rest:02d}"

    @property
    def form_duration_display(self):
        return self._clock(self.form_duration_s)

    @property
    def assessment_duration_display(self):
        return self._clock(self.assessment_duration_s)

    @property
    def total_duration_display(self):
        return self._clock(self.total_duration_s)


class RoleChoice(models.Model):
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name="role_choices")
    role_id = models.CharField(max_length=100, verbose_name="شناسه نقش")
    rank = models.PositiveSmallIntegerField(verbose_name="اولویت")
    free_text = models.CharField(max_length=200, blank=True, verbose_name="متن آزاد")

    class Meta:
        ordering = ["rank"]
        constraints = [models.UniqueConstraint(fields=["candidate", "rank"], name="talent_unique_role_rank"), models.UniqueConstraint(fields=["candidate", "role_id"], name="talent_unique_candidate_role")]
        indexes = [models.Index(fields=["candidate", "role_id"])]
        verbose_name = "انتخاب نقش"
        verbose_name_plural = "انتخاب‌های نقش"


class Answer(models.Model):
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name="answers")
    item_id = models.CharField(max_length=80)
    instrument = models.CharField(max_length=40, db_index=True)
    value = models.JSONField()
    answered_at = models.DateTimeField(auto_now=True)
    time_ms = models.PositiveIntegerField(default=0)

    class Meta:
        constraints = [models.UniqueConstraint(fields=["candidate", "item_id"], name="talent_unique_candidate_item")]
        indexes = [models.Index(fields=["candidate", "item_id"])]
        verbose_name = "پاسخ آزمون"
        verbose_name_plural = "پاسخ‌های آزمون"


class StageProgress(models.Model):
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name="stage_progress")
    stage = models.PositiveSmallIntegerField()
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    duration_s = models.PositiveIntegerField(default=0)

    class Meta:
        constraints = [models.UniqueConstraint(fields=["candidate", "stage"], name="talent_unique_candidate_stage")]
        verbose_name = "پیشرفت مرحله"
        verbose_name_plural = "پیشرفت مراحل"

    @property
    def duration_display(self):
        return Candidate._clock(self.duration_s)


class Result(models.Model):
    candidate = models.OneToOneField(Candidate, on_delete=models.CASCADE, related_name="result")
    scores = models.JSONField(default=dict)
    flags = models.JSONField(default=list)
    role_matches = models.JSONField(default=dict)
    gaps = models.JSONField(default=list)
    report = models.JSONField(default=dict)
    bank_version = models.CharField(max_length=30)
    computed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "نتیجه ارزیابی"
        verbose_name_plural = "نتایج ارزیابی"


class InterviewResult(models.Model):
    class Recommendation(models.TextChoices):
        STRONG_YES = "strong_yes", "کاملاً موافق"
        YES = "yes", "موافق"
        MAYBE = "maybe", "محتاطانه موافق"
        NO = "no", "مخالف"
        STRONG_NO = "strong_no", "کاملاً مخالف"

    candidate = models.OneToOneField(Candidate, on_delete=models.CASCADE, related_name="interview_result")
    interviewer_name = models.CharField(max_length=150, blank=True, verbose_name="نام مصاحبه‌گر")
    interview_date = models.DateField(null=True, blank=True, verbose_name="تاریخ مصاحبه")
    communication_score = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="مهارت ارتباطی (۰ تا ۱۰۰)")
    technical_depth_score = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="عمق فنی (۰ تا ۱۰۰)")
    cultural_fit_score = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="تناسب فرهنگی (۰ تا ۱۰۰)")
    overall_impression = models.TextField(blank=True, verbose_name="برداشت کلی")
    strengths_observed = models.TextField(blank=True, verbose_name="نقاط قوت مشاهده‌شده")
    concerns = models.TextField(blank=True, verbose_name="نکات و نگرانی‌ها")
    recommendation = models.CharField(max_length=20, choices=Recommendation.choices, blank=True, verbose_name="پیشنهاد")
    final_rank = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="رتبه نهایی (۱ تا ۵)")
    notes = models.TextField(blank=True, verbose_name="یادداشت‌های مصاحبه")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "نتیجه مصاحبه"
        verbose_name_plural = "نتایج مصاحبه"


class SpecialReports(Candidate):
    """Proxy model that gives the MindCompass special reports page its own
    entry in the admin application list."""

    class Meta:
        proxy = True
        verbose_name = "گزارشات ویژه MindCompass"
        verbose_name_plural = "گزارشات ویژه MindCompass"
        default_permissions = ()
