import uuid
from django.db import models


class Candidate(models.Model):
    class Status(models.TextChoices):
        DRAFT = "draft", "????????"
        SUBMITTED = "submitted", "???????"
        IN_REVIEW = "in_review", "?? ??? ?????"
        INTERVIEWED = "interviewed", "??????????"
        SHORTLISTED = "shortlisted", "?????"
        REJECTED = "rejected", "?????"
        ARCHIVED = "archived", "???????"

    class Experience(models.TextChoices):
        STUDENT = "student", "??????"
        INTERN = "intern", "???????"
        JUNIOR = "junior", "????????"
        MID = "mid", "?????"
        SENIOR = "senior", "????"
        MANAGER = "manager", "????"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    resume_token = models.UUIDField(default=uuid.uuid4, unique=True, editable=False, db_index=True)
    first_name = models.CharField(max_length=100, verbose_name="???")
    last_name = models.CharField(max_length=120, verbose_name="??? ????????")
    phone = models.CharField(max_length=32, verbose_name="????? ????")
    email = models.EmailField(verbose_name="?????")
    city = models.CharField(max_length=100, blank=True, verbose_name="???")
    age_range = models.CharField(max_length=30, blank=True, verbose_name="???? ???")
    education_level = models.CharField(max_length=60, blank=True, verbose_name="???? ??????")
    field_of_study = models.CharField(max_length=120, blank=True, verbose_name="???? ??????")
    experience_level = models.CharField(max_length=20, choices=Experience.choices, blank=True, verbose_name="??? ?????")
    weekly_hours = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="???? ?????? ?????")
    links = models.JSONField(default=dict, blank=True, verbose_name="???????")
    motivation_text = models.TextField(blank=True, verbose_name="?????? ??????")
    info_notice_accepted_at = models.DateTimeField(null=True, blank=True, verbose_name="???? ?????? ???????????")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.DRAFT, db_index=True, verbose_name="?????")
    owner_note = models.TextField(blank=True, verbose_name="??????? ????")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True, verbose_name="???? ?????")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="????? ???????????")
    submitted_at = models.DateTimeField(null=True, blank=True, db_index=True, verbose_name="???? ??? ?????")
    user_agent_hash = models.CharField(max_length=64, blank=True, verbose_name="????? ?????? ??????")
    ip_hash = models.CharField(max_length=64, blank=True, verbose_name="????? ???? ??????")
    system_rank = models.PositiveIntegerField(null=True, blank=True, db_index=True, verbose_name="???? ??????")
    interview_rank = models.PositiveSmallIntegerField(null=True, blank=True, db_index=True, verbose_name="???? ??????")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "?????? MindCompass"
        verbose_name_plural = "???????? MindCompass"
        indexes = [models.Index(fields=["status", "submitted_at"]), models.Index(fields=["status", "system_rank"])]

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class RoleChoice(models.Model):
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name="role_choices")
    role_id = models.CharField(max_length=100, verbose_name="????? ???")
    rank = models.PositiveSmallIntegerField(verbose_name="??????")
    free_text = models.CharField(max_length=200, blank=True, verbose_name="??? ????")

    class Meta:
        ordering = ["rank"]
        constraints = [models.UniqueConstraint(fields=["candidate", "rank"], name="talent_unique_role_rank"), models.UniqueConstraint(fields=["candidate", "role_id"], name="talent_unique_candidate_role")]
        indexes = [models.Index(fields=["candidate", "role_id"])]
        verbose_name = "?????? ???"
        verbose_name_plural = "?????? ??????"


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
        verbose_name = "???? ?????"
        verbose_name_plural = "???????? ?????"


class StageProgress(models.Model):
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name="stage_progress")
    stage = models.PositiveSmallIntegerField()
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    duration_s = models.PositiveIntegerField(default=0)

    class Meta:
        constraints = [models.UniqueConstraint(fields=["candidate", "stage"], name="talent_unique_candidate_stage")]
        verbose_name = "?????? ?????"
        verbose_name_plural = "?????? ?????"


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
        verbose_name = "????? ???????"
        verbose_name_plural = "????? ???????"


class InterviewResult(models.Model):
    class Recommendation(models.TextChoices):
        STRONG_YES = "strong_yes", "????? ?????"
        YES = "yes", "?????"
        MAYBE = "maybe", "??????? ?????"
        NO = "no", "?????"
        STRONG_NO = "strong_no", "?????? ?????"

    candidate = models.OneToOneField(Candidate, on_delete=models.CASCADE, related_name="interview_result")
    interviewer_name = models.CharField(max_length=150, blank=True, verbose_name="?????????")
    interview_date = models.DateField(null=True, blank=True, verbose_name="????? ??????")
    communication_score = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="?????? (? ?? ???)")
    technical_depth_score = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="??? ????? (? ?? ???)")
    cultural_fit_score = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="?????? ???? (? ?? ???)")
    overall_impression = models.TextField(blank=True, verbose_name="?????? ???")
    strengths_observed = models.TextField(blank=True, verbose_name="???? ??? ??????????")
    concerns = models.TextField(blank=True, verbose_name="????? ??????? ??????")
    recommendation = models.CharField(max_length=20, choices=Recommendation.choices, blank=True, verbose_name="???????")
    final_rank = models.PositiveSmallIntegerField(null=True, blank=True, verbose_name="???? ????? (? ?? ?)")
    notes = models.TextField(blank=True, verbose_name="??????? ??????")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "????? ?????? ??????"
        verbose_name_plural = "????? ?????? ??????"
