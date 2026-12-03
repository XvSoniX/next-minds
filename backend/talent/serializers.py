import hashlib
import hmac
import json
import random
import re
from functools import lru_cache
from pathlib import Path
from uuid import UUID

from django.conf import settings
from django.utils import timezone
from rest_framework import serializers
from rest_framework.exceptions import NotFound, ValidationError

from .bank import get_bank
from .models import Answer, Candidate, RoleChoice, StageProgress

MAX_PAYLOAD = 500 * 1024
BANK_DIR = Path(__file__).resolve().parent / "bank"
BANK_FILES = ("bigfive.json", "ethics.json", "softskills.json", "values.json", "interests.json", "reasoning.json", "hardskills.json", "validity.json")


def _chosen_role_families(candidate):
    selected = set(candidate.role_choices.values_list("role_id", flat=True))
    return {role["family"] for role in get_bank()["roles"]["roles"] if role["id"] in selected}


def _candidate(token):
    try:
        return Candidate.objects.get(resume_token=UUID(str(token)))
    except (ValueError, TypeError, Candidate.DoesNotExist):
        raise NotFound("متقاضی یافت نشد.")


@lru_cache(maxsize=1)
def _all_items():
    items = []
    for filename in BANK_FILES:
        try:
            data = json.loads((BANK_DIR / filename).read_text(encoding="utf-8"))
        except FileNotFoundError:
            continue
        items.extend(data.get("items", []))
    family_ids = {family["id"] for family in get_bank()["roles"]["families"]}
    items.extend(item for item in get_bank()["roles"].get("items", []) if item.get("role_family") in family_ids)
    unique = {}
    for item in items:
        unique.setdefault(item["id"], item)
    return list(unique.values())


class ApplySerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=100)
    last_name = serializers.CharField(max_length=120)
    phone = serializers.CharField(max_length=32)
    email = serializers.EmailField()
    city = serializers.CharField(max_length=100, required=False, allow_blank=True)
    age_range = serializers.CharField(max_length=30, required=False, allow_blank=True)
    education_level = serializers.CharField(max_length=60, required=False, allow_blank=True)
    field_of_study = serializers.CharField(max_length=120, required=False, allow_blank=True)
    experience_level = serializers.ChoiceField(choices=Candidate.Experience.choices, required=False, allow_blank=True)
    weekly_hours = serializers.IntegerField(min_value=0, max_value=100, required=False, allow_null=True)
    role_choices = serializers.ListField(child=serializers.CharField(max_length=100), required=False, max_length=3)
    links = serializers.JSONField(required=False)
    motivation_text = serializers.CharField(max_length=4000, required=False, allow_blank=True)
    info_notice_accepted = serializers.BooleanField()
    form_duration_s = serializers.IntegerField(min_value=0, max_value=86400, required=False, default=0)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    def validate(self, attrs):
        request = self.context.get("request")
        if request and len(request.body) > MAX_PAYLOAD:
            raise ValidationError("حجم درخواست بیش از حد مجاز است.")
            raise ValidationError("حجم درخواست بیش از حد مجاز است.")
        if attrs.get("website"):
            raise ValidationError("درخواست نامعتبر است.")
        if not attrs.pop("info_notice_accepted", False):
            raise ValidationError({"info_notice_accepted": "پذیرش اطلاعیه حریم خصوصی الزامی است."})
        phone = re.sub(r"[\s()\-]", "", attrs["phone"])
        if not re.fullmatch(r"\+?[0-9]{7,16}", phone):
            raise ValidationError({"phone": "شماره تماس معتبر نیست."})
        choices = list(dict.fromkeys(attrs.get("role_choices", [])))
        valid_roles = {role["id"] for role in get_bank()["roles"]["roles"]}
        if len(choices) > 3 or any(role_id not in valid_roles for role_id in choices):
            raise ValidationError({"role_choices": "انتخاب نقش‌ها نامعتبر است."})
        attrs["role_choices"] = choices
        if not isinstance(attrs.get("links", {}), dict) or len(attrs.get("links", {})) > 5:
            raise ValidationError({"links": "ساختار پیوندها نامعتبر است."})
        return attrs

    def create(self, validated_data):
        request = self.context.get("request")
        validated_data.pop("request", None)
        ip = ""
        ua = ""
        if request:
            forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "").split(",", 1)[0].strip()
            ip = forwarded or request.META.get("REMOTE_ADDR", "")
            ua = request.META.get("HTTP_USER_AGENT", "")
        secret = settings.SECRET_KEY.encode()
        validated_data["ip_hash"] = hmac.new(secret, ip.encode(), hashlib.sha256).hexdigest() if ip else ""
        validated_data["user_agent_hash"] = hashlib.sha256(ua.encode()).hexdigest() if ua else ""
        validated_data["ip_address"] = ip or None
        validated_data["info_notice_accepted_at"] = timezone.now()
        choices = validated_data.pop("role_choices", [])
        validated_data.pop("website", None)
        candidate = Candidate.objects.create(**validated_data)
        for rank, role_id in enumerate(choices, 1):
            RoleChoice.objects.create(candidate=candidate, role_id=role_id, rank=rank)
        return candidate


def _localize_item(payload):
    if payload.get("text_en"):
        payload["text_fa"] = payload["text_en"]
    payload["options"] = [{**option, "text_fa": option.get("text_en") or option.get("text_fa")} for option in payload.get("options") or []]
    return payload


def public_items_for_stage(stage, token, lang="fa"):
    candidate = _candidate(token)
    if candidate.status != Candidate.Status.DRAFT or stage not in range(1, 7):
        raise ValidationError("این مرحله در دسترس نیست.")
    if stage == 6 and not candidate.role_choices.exists():
        raise ValidationError("برای این مرحله باید نقش‌های خود را انتخاب کنید.")
    chosen = _chosen_role_families(candidate)
    items = [dict(item) for item in _all_items() if item.get("stage", 1) == stage and (not item.get("role_family") or item.get("role_family") == "common" or item.get("role_family") in chosen)]
    safe_items = []
    for item in items:
        payload = {key: value for key, value in item.items() if key not in {"keys", "key", "weight", "required", "role_family"}}
        # Situation judgement and multiple-choice options are shuffled per
        # candidate so "always pick the first option" cannot score well.
        if item.get("type") in {"sjt", "mcq"} and payload.get("options"):
            options = list(payload["options"])
            random.Random(f"{candidate.resume_token}:{item['id']}").shuffle(options)
            payload["options"] = options
        if lang == "en":
            payload = _localize_item(payload)
        safe_items.append(payload)
    progress, _ = StageProgress.objects.get_or_create(candidate=candidate, stage=stage, defaults={"started_at": timezone.now()})
    if progress.started_at is None:
        progress.started_at = timezone.now()
        progress.save(update_fields=["started_at"])
    return {"stage": stage, "items": safe_items}


class AnswerRowSerializer(serializers.Serializer):
    item_id = serializers.CharField(max_length=80)
    value = serializers.JSONField()
    time_ms = serializers.IntegerField(min_value=0, max_value=86_400_000, required=False, default=0)


class AnswersSerializer(serializers.Serializer):
    token = serializers.UUIDField()
    answers = AnswerRowSerializer(many=True, allow_empty=False, max_length=200)
    duration_s = serializers.IntegerField(min_value=0, max_value=86400, required=False, default=0)

    def validate(self, attrs):
        request = self.context.get("request")
        if request and len(request.body) > MAX_PAYLOAD:
            raise ValidationError("حجم درخواست بیش از حد مجاز است.")
            raise ValidationError("حجم درخواست بیش از حد مجاز است.")
        stage = self.context["stage"]
        if stage not in range(1, 7):
            raise ValidationError("مرحله نامعتبر است.")
        candidate = _candidate(attrs["token"])
        if candidate.status != Candidate.Status.DRAFT:
            raise ValidationError("این ارزیابی دیگر قابل ویرایش نیست.")
        chosen = _chosen_role_families(candidate)
        bank = {item["id"]: item for item in _all_items() if item.get("stage", 1) == stage}
        for answer in attrs["answers"]:
            item = bank.get(answer["item_id"])
            if not item or (item.get("role_family") and item.get("role_family") != "common" and item.get("role_family") not in chosen):
                raise ValidationError({"answers": "شناسه سؤال نامعتبر است."})
            value = answer["value"]
            # Older clients (and some browsers) send Likert values as strings.
            if item.get("type") in ("likert", "self_rating") and isinstance(value, str) and value.strip().isdigit():
                value = int(value.strip())
                answer["value"] = value
            if item.get("type") in ("likert", "self_rating") and (not isinstance(value, int) or isinstance(value, bool) or value not in (range(1, 6) if item.get("type") == "likert" else range(0, 5))):
                raise ValidationError({"answers": "مقدار پاسخ نامعتبر است."})
            if item.get("type") in ("sjt", "mcq", "forced_choice"):
                option_ids = {str(option.get("id")) for option in item.get("options", [])}
                chosen_options = value if isinstance(value, list) else [value]
                if not all(str(option) in option_ids for option in chosen_options):
                    raise ValidationError({"answers": "گزینه انتخاب‌شده معتبر نیست."})
            if item.get("type") == "text" and (not isinstance(value, str) or len(value) > 4000):
                raise ValidationError({"answers": "متن پاسخ بیش از حد طولانی است."})
        attrs["candidate"] = candidate
        return attrs

    def create(self, validated_data):
        candidate = validated_data["candidate"]
        stage = self.context["stage"]
        items = {item["id"]: item for item in _all_items() if item.get("stage", 1) == stage}
        for answer in validated_data["answers"]:
            item = items[answer["item_id"]]
            Answer.objects.update_or_create(candidate=candidate, item_id=answer["item_id"], defaults={"instrument": item.get("instrument", "unknown"), "value": answer["value"], "time_ms": answer["time_ms"]})
        progress, _ = StageProgress.objects.get_or_create(candidate=candidate, stage=stage)
        progress.duration_s = validated_data["duration_s"]
        progress.completed_at = timezone.now()
        progress.save(update_fields=["duration_s", "completed_at"])
        return progress


class RoleChoiceSerializer(serializers.Serializer):
    token = serializers.UUIDField()
    role_choices = serializers.ListField(child=serializers.CharField(max_length=100), min_length=1, max_length=3)

    def validate(self, attrs):
        candidate = _candidate(attrs["token"])
        if candidate.status != Candidate.Status.DRAFT:
            raise ValidationError("متقاضی در وضعیت قابل ویرایش نیست.")
        choices = list(dict.fromkeys(attrs["role_choices"]))
        valid_roles = {role["id"]: role for role in get_bank()["roles"]["roles"]}
        if len(choices) != len(attrs["role_choices"]) or any(role_id not in valid_roles for role_id in choices):
            raise ValidationError({"role_choices": "فهرست نقش‌های انتخاب‌شده معتبر نیست."})
        attrs["candidate"] = candidate
        attrs["role_choices"] = choices
        return attrs

    def create(self, validated_data):
        candidate = validated_data["candidate"]
        if candidate.status != Candidate.Status.DRAFT:
            raise ValidationError("Assessment is no longer editable.")
        candidate.role_choices.all().delete()
        RoleChoice.objects.bulk_create([
            RoleChoice(candidate=candidate, role_id=role_id, rank=rank)
            for rank, role_id in enumerate(validated_data["role_choices"], 1)
        ])
        return candidate


class SubmitSerializer(serializers.Serializer):
    token = serializers.UUIDField()
    final_feedback = serializers.CharField(max_length=4000, required=False, allow_blank=True)

    def validate(self, attrs):
        request = self.context.get("request")
        if request and len(request.body) > MAX_PAYLOAD:
            raise ValidationError("حجم درخواست بیش از حد مجاز است.")
        return attrs

    def create(self, validated_data):
        candidate = _candidate(validated_data["token"])
        if candidate.status != Candidate.Status.DRAFT:
            raise ValidationError("متقاضی در وضعیت قابل ویرایش نیست.")
        if not candidate.role_choices.exists():
            raise ValidationError({"detail": "پیش از ثبت، باید نقش‌های خود را انتخاب کنید."})
        candidate.final_feedback = (validated_data.get("final_feedback") or "").strip()
        items = _all_items()
        answer_rows = list(candidate.answers.all())
        answers = {row.item_id: row.value for row in answer_rows}
        chosen_families = _chosen_role_families(candidate)
        active_items = [item for item in items if not item.get("role_family") or item.get("role_family") == "common" or item.get("role_family") in chosen_families]
        required_ids = [item["id"] for item in active_items if item.get("required", True)]
        if set(required_ids) - set(answers):
            raise ValidationError({"detail": "پاسخ همه سؤال‌های اجباری را کامل کنید."})
        answer_by_id = {row.item_id: row for row in answer_rows}
        for item in active_items:
            row = answer_by_id.get(item["id"])
            if row:
                item["time_ms"] = row.time_ms
        from .scoring import score_candidate
        chosen_role_ids = list(candidate.role_choices.values_list("role_id", flat=True))
        result = score_candidate(active_items, answers, get_bank(), chosen_roles=chosen_role_ids)
        from .models import Result
        Result.objects.update_or_create(candidate=candidate, defaults=result)
        candidate.status = Candidate.Status.SUBMITTED
        candidate.submitted_at = timezone.now()
        candidate.save(update_fields=["status", "submitted_at", "updated_at", "final_feedback"])
        from .ranking import update_system_ranks
        update_system_ranks()
        from django.core.mail import send_mail
        send_mail("درخواست همکاری تازه در MindCompass", f"{candidate.first_name} {candidate.last_name} درخواست همکاری خود را ثبت کرد.", settings.DEFAULT_FROM_EMAIL, [getattr(settings, "TALENT_RECIPIENT_EMAIL", "Info@nextMinds.ir")], fail_silently=True)
        return {"ok": True, "message": "درخواست شما ثبت شد. با شما تماس خواهیم گرفت."}


RESUME_EXTENSIONS = {".pdf", ".doc", ".docx"}
RESUME_MAX_BYTES = 5 * 1024 * 1024


class ResumeUploadSerializer(serializers.Serializer):
    token = serializers.UUIDField()
    file = serializers.FileField()

    def validate_file(self, value):
        extension = Path(value.name or "").suffix.lower()
        if extension not in RESUME_EXTENSIONS:
            raise ValidationError("فقط فایل PDF، DOC یا DOCX برای رزومه مجاز است.")
        if value.size > RESUME_MAX_BYTES:
            raise ValidationError("حجم فایل رزومه نباید بیشتر از ۵ مگابایت باشد.")
        return value

    def validate(self, attrs):
        candidate = _candidate(attrs["token"])
        if candidate.status != Candidate.Status.DRAFT:
            raise ValidationError("در این وضعیت امکان بارگذاری رزومه وجود ندارد.")
        attrs["candidate"] = candidate
        return attrs

    def create(self, validated_data):
        candidate = validated_data["candidate"]
        if candidate.resume:
            candidate.resume.delete(save=False)
        candidate.resume = validated_data["file"]
        candidate.save(update_fields=["resume", "updated_at"])
        return candidate

