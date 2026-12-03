from rest_framework.permissions import AllowAny
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .bank import get_bank
from .models import Candidate


EN_STAGES = ["Personality", "Ethics and integrity", "Soft skills", "Values and participation", "Interests and learning", "Specialized skills"]


class ConfigView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        bank = get_bank()
        en = request.query_params.get("lang") == "en"
        roles = [{key: role[key] for key in ("id", "family", "title_fa", "short_desc_fa", "entry_level_friendly")} for role in bank["roles"]["roles"]]
        stages = bank["config"]["stages"]
        if en:
            for role, source in zip(roles, bank["roles"]["roles"]):
                role["title_fa"] = source.get("title_en") or role["title_fa"]
                role["short_desc_fa"] = source.get("short_desc_en") or role["short_desc_fa"]
            stages = [{**stage, "title_fa": EN_STAGES[stage["id"] - 1]} for stage in stages]
        response = Response({"stages": stages, "intro_fa": bank["config"]["intro_fa"], "roles": roles, "info_notice_fa": bank["config"]["info_notice_fa"]})
        response["Vary"] = "Accept-Language"
        response["Cache-Control"] = "public, max-age=300"
        return response


class ApplyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        from .serializers import ApplySerializer
        serializer = ApplySerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        candidate = serializer.save(request=request)
        return Response({"resume_token": str(candidate.resume_token)}, status=201)


class StageView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, stage):
        from .serializers import public_items_for_stage
        token = request.query_params.get("token")
        payload = public_items_for_stage(stage, token, request.query_params.get("lang", "fa"))
        response = Response(payload)
        response["Cache-Control"] = "no-store"
        return response


class StatusView(APIView):
    """Lightweight token check used by the frontend before resuming an assessment."""

    permission_classes = [AllowAny]

    def get(self, request):
        from rest_framework import serializers
        from .serializers import _candidate

        token = serializers.UUIDField().run_validation(request.query_params.get("token"))
        candidate = _candidate(token)
        next_stage = candidate.stage_progress.filter(completed_at__isnull=True).values_list("stage", flat=True).first() or 1
        return Response(
            {
                "valid": True,
                "status": candidate.status,
                "first_name": candidate.first_name,
                "last_name": candidate.last_name,
                "next_stage": min(next_stage, 6),
                "has_roles": candidate.role_choices.exists(),
            }
        )


class AnswersView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, stage):
        from .serializers import AnswersSerializer
        serializer = AnswersSerializer(data=request.data, context={"stage": stage, "request": request})
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"ok": True})


class ResumeView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        from rest_framework import serializers
        token = serializers.UUIDField().run_validation(request.data.get("token"))
        candidate = __import__("talent.serializers", fromlist=["_candidate"])._candidate(token)
        return Response(
            {
                "ok": True,
                "status": candidate.status,
                "next_stage": min(candidate.stage_progress.filter(completed_at__isnull=True).values_list("stage", flat=True).first() or 1, 6),
            }
        )


class RoleChoicesView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        from .serializers import RoleChoiceSerializer
        serializer = RoleChoiceSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"ok": True})


class ResumeUploadView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        from .serializers import ResumeUploadSerializer
        serializer = ResumeUploadSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        candidate = serializer.save()
        return Response({"ok": True, "filename": candidate.resume.name.rsplit("/", 1)[-1]}, status=201)


class SubmitView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        from .serializers import SubmitSerializer
        serializer = SubmitSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        return Response(serializer.save())

