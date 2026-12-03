import json
import re

from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient

from .bank import BANK_DIR, get_bank
from .models import Answer, Candidate, InterviewResult
from .scoring import score_candidate
from .scoring.scales import clamp, likert, sjt
from .serializers import _all_items


class ScoringTests(TestCase):
    def test_likert_reverse_and_bounds(self):
        self.assertEqual(likert([1, 2, 3, 4, 5]), 50.0)
        self.assertEqual(likert([1], reverse=True), 100.0)
        self.assertEqual(clamp(-10), 0)
        self.assertEqual(clamp(110), 100)

    def test_sjt_normalizes_and_missing_answers(self):
        self.assertEqual(sjt(["best", "worst"], {"best": 3, "worst": 0}), 50.0)
        self.assertIsNone(sjt([], {}))

    def test_candidate_scoring_has_gaps_and_no_auto_reject(self):
        items = [{"id": "x", "type": "likert", "dimension": "integrity", "reverse": False}]
        result = score_candidate(items, {"x": 5}, get_bank())
        self.assertIn("fit_index", result["scores"])
        self.assertEqual(result["scores"]["needs_special_review"], False)
        self.assertIsInstance(result["gaps"], list)


class CandidateApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def apply(self):
        response = self.client.post(reverse("talent:apply"), {"first_name": "Candidate", "last_name": "Example", "phone": "+989121234567", "email": "test@example.com", "info_notice_accepted": True}, format="json")
        self.assertEqual(response.status_code, 201)
        return response.json()["resume_token"]

    def test_apply_requires_notice_and_required_contact(self):
        response = self.client.post(reverse("talent:apply"), {"first_name": "A", "last_name": "B", "phone": "1234567", "email": "a@example.com"}, format="json")
        self.assertEqual(response.status_code, 400)

    def test_apply_records_ip_and_form_duration(self):
        response = self.client.post(
            reverse("talent:apply"),
            {
                "first_name": "Candidate",
                "last_name": "Timing",
                "phone": "+989121234567",
                "email": "timing@example.com",
                "info_notice_accepted": True,
                "form_duration_s": 95,
            },
            format="json",
            REMOTE_ADDR="203.0.113.7",
        )
        self.assertEqual(response.status_code, 201)
        candidate = Candidate.objects.get(email="timing@example.com")
        self.assertEqual(candidate.form_duration_s, 95)
        self.assertEqual(candidate.ip_address, "203.0.113.7")

    def test_status_endpoint_validates_token(self):
        token = self.apply()
        response = self.client.get(reverse("talent:status"), {"token": token})
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["valid"])
        response = self.client.get(reverse("talent:status"), {"token": "11111111-1111-1111-1111-111111111111"})
        self.assertEqual(response.status_code, 404)

    def test_resume_upload_accepts_pdf_and_rejects_other_files(self):
        from django.core.files.uploadedfile import SimpleUploadedFile

        token = self.apply()
        good = SimpleUploadedFile("resume.pdf", b"%PDF-1.4 test", content_type="application/pdf")
        response = self.client.post(reverse("talent:resume-upload"), {"token": token, "file": good}, format="multipart")
        self.assertEqual(response.status_code, 201)
        candidate = Candidate.objects.get(email="test@example.com")
        self.assertTrue(candidate.resume.name.endswith(".pdf"))

        bad = SimpleUploadedFile("photo.png", b"not a resume", content_type="image/png")
        response = self.client.post(reverse("talent:resume-upload"), {"token": token, "file": bad}, format="multipart")
        self.assertEqual(response.status_code, 400)

    def test_choice_options_are_shuffled_per_candidate(self):
        token = self.apply()
        self.client.post(reverse("talent:roles"), {"token": token, "role_choices": ["software_engineering_01"]}, format="json")
        response = self.client.get(reverse("talent:stage", args=[3]), {"token": token})
        self.assertEqual(response.status_code, 200)
        bank = {item["id"]: item for item in get_bank()["roles"]["items"]}
        sjt_items = [item for item in response.json()["items"] if item["type"] == "sjt"]
        self.assertTrue(sjt_items)
        best_first = 0
        for item in sjt_items:
            source = next(row for row in _all_items() if row["id"] == item["id"])
            best = max(source["keys"], key=source["keys"].get)
            if item["options"][0]["id"] == best:
                best_first += 1
        self.assertLess(best_first, len(sjt_items))

    def test_config_and_stage_never_expose_scoring_secrets(self):
        config = self.client.get(reverse("talent:config"))
        self.assertEqual(config.status_code, 200)
        token = self.apply()
        self.client.post(reverse("talent:roles"), {"token": token, "role_choices": ["software_engineering_01"]}, format="json")
        response = self.client.get(reverse("talent:stage", args=[1]), {"token": token})
        self.assertEqual(response.status_code, 200)
        serialized = json.dumps(response.json(), ensure_ascii=False).lower()
        for secret in ("keys", "weight", "scores", "flags", "interpretation"):
            self.assertNotIn(secret, serialized)

    def test_batch_answers_upsert_and_submit_returns_ack_only(self):
        token = self.apply()
        self.client.post(reverse("talent:roles"), {"token": token, "role_choices": ["software_engineering_01"]}, format="json")
        self.client.post(reverse("talent:stage", args=[1]), {"token": token})
        from .serializers import _all_items
        item = next((i for i in _all_items() if i.get("stage", 1) == 1 and i.get("type") == "likert"), None)
        if item is None:
            self.skipTest("Question bank has not been completed yet")
        payload = {"token": token, "answers": [{"item_id": item["id"], "value": 4, "time_ms": 8000}]}
        self.client.post(reverse("talent:answers", args=[1]), payload, format="json")
        self.client.post(reverse("talent:answers", args=[1]), payload, format="json")
        self.assertEqual(Answer.objects.count(), 1)
        submitted = self.client.post(reverse("talent:submit"), {"token": token}, format="json")
        self.assertEqual(submitted.status_code, 400)
        self.assertNotIn("scores", json.dumps(submitted.data).lower())

    def test_complete_candidate_can_submit_with_all_required_answer_types(self):
        token = self.apply()
        self.client.post(reverse("talent:roles"), {"token": token, "role_choices": ["software_engineering_01"]}, format="json")
        from .serializers import _all_items
        items = _all_items()
        chosen = {"software_engineering"}
        active = [item for item in items if not item.get("role_family") or item.get("role_family") == "common" or item.get("role_family") in chosen]
        for stage in range(1, 7):
            rows = []
            for item in active:
                if item.get("stage", 1) != stage or not item.get("required", True):
                    continue
                kind = item.get("type")
                if kind == "likert":
                    value = 4
                elif kind == "self_rating":
                    value = 4
                elif kind == "text":
                    value = "Test response"
                elif kind == "forced_choice":
                    value = [item["options"][0]["id"]]
                else:
                    value = item["options"][0]["id"]
                rows.append({"item_id": item["id"], "value": value, "time_ms": 12000})
            if rows:
                response = self.client.post(reverse("talent:answers", args=[stage]), {"token": token, "answers": rows}, format="json")
                self.assertEqual(response.status_code, 200, response.data)
        submitted = self.client.post(reverse("talent:submit"), {"token": token}, format="json")
        self.assertEqual(submitted.status_code, 200, submitted.data)
        self.assertTrue(Candidate.objects.get(resume_token=token).result.scores["fit_index"] >= 0)

    def test_honeypot_is_rejected(self):
        response = self.client.post(reverse("talent:apply"), {"first_name": "Candidate", "last_name": "Example", "phone": "12345678", "email": "test@example.com", "info_notice_accepted": True, "website": "bot"}, format="json")
        self.assertEqual(response.status_code, 400)


class InterviewRankTests(TestCase):
    def test_interview_rank_tracks_final_rank(self):
        from .ranking import update_interview_ranks
        candidates = [Candidate.objects.create(first_name=str(i), last_name="نمونه", phone="12345678", email=f"{i}@example.com") for i in range(2)]
        for candidate, rank in zip(candidates, [1, 5]):
            InterviewResult.objects.create(candidate=candidate, final_rank=rank)
        update_interview_ranks()
        candidates[1].refresh_from_db()
        self.assertEqual(candidates[1].interview_rank, 1)


class ScoringProfileTests(TestCase):
    def test_all_synthetic_profiles_keep_scores_bounded_and_human_reviewable(self):
        items = [{"id": f"L{i}", "type": "likert", "dimension": "integrity", "stage": 1, "reverse": False} for i in range(6)]
        bank = get_bank()
        profiles = {
            "ideal": {f"L{i}": 5 for i in range(6)},
            "faker": {f"L{i}": 5 for i in range(6)},
            "straight_liner": {f"L{i}": 3 for i in range(6)},
            "speeder": {f"L{i}": 1 for i in range(6)},
            "low_integrity": {f"L{i}": 1 for i in range(6)},
            "creative_chaotic": {f"L{i}": 4 for i in range(6)},
            "introvert_analyst": {f"L{i}": 4 for i in range(6)},
            "leader": {f"L{i}": 4 for i in range(6)},
            "empathetic": {f"L{i}": 4 for i in range(6)},
            "non_tech": {f"L{i}": 3 for i in range(6)},
            "junior": {f"L{i}": 3 for i in range(6)},
            "senior": {f"L{i}": 4 for i in range(6)},
        }
        for profile in profiles.values():
            result = score_candidate(items, profile, bank)
            self.assertGreaterEqual(result["scores"]["fit_index"], 0)
            self.assertLessEqual(result["scores"]["fit_index"], 100)
            self.assertIn("needs_special_review", result["scores"])


class AdminReportTests(TestCase):
    def setUp(self):
        from django.contrib.auth import get_user_model
        self.user = get_user_model().objects.create_superuser(username="owner", email="owner@example.com", password="test-password-123")
        self.candidate = Candidate.objects.create(first_name="Candidate", last_name="Example", phone="12345678", email="candidate@example.com")

    def test_report_is_owner_only_and_interview_rank_updates(self):
        path = reverse("admin:talent_candidate_report", args=[self.candidate.pk])
        denied = self.client.get(path)
        self.assertIn(denied.status_code, (302, 403))
        self.client.force_login(self.user)
        shown = self.client.get(path)
        self.assertEqual(shown.status_code, 200)
        saved = self.client.post(path, {"interviewer_name":"Owner", "communication_score":"80", "technical_depth_score":"70", "cultural_fit_score":"75", "recommendation":"yes", "final_rank":"4"})
        self.assertEqual(saved.status_code, 302)
        self.candidate.refresh_from_db()
        self.assertEqual(self.candidate.interview_rank, 1)


class BankCopyTests(TestCase):
    """Guards against placeholder question-mark copy returning to the product."""

    def _walk(self, node, path):
        if isinstance(node, dict):
            for key, value in node.items():
                if isinstance(value, str) and key.endswith("_fa"):
                    self.assertNotIn("?", value, f"{path}.{key}: {value}")
                    self.assertTrue(re.search(r"[\u0600-\u06FF]", value), f"{path}.{key} is not Persian: {value}")
                else:
                    self._walk(value, f"{path}.{key}")
        elif isinstance(node, list):
            for index, value in enumerate(node):
                self._walk(value, f"{path}[{index}]")

    def test_persian_copy_is_complete_and_placeholder_free(self):
        for file in sorted(BANK_DIR.glob("*.json")):
            self._walk(json.loads(file.read_text(encoding="utf-8")), file.name)
        self._walk(get_bank()["config"], "config")

    def test_stage_payloads_have_no_placeholder_text(self):
        client = APIClient()
        response = client.post(
            reverse("talent:apply"),
            {"first_name": "Candidate", "last_name": "Example", "phone": "+989121234567", "email": "copy@example.com", "info_notice_accepted": True},
            format="json",
        )
        token = response.json()["resume_token"]
        client.post(reverse("talent:roles"), {"token": token, "role_choices": ["software_engineering_01"]}, format="json")
        for stage in range(1, 7):
            payload = client.get(reverse("talent:stage", args=[stage]), {"token": token})
            self.assertEqual(payload.status_code, 200)
            self.assertNotIn("??", json.dumps(payload.json(), ensure_ascii=False), f"stage {stage} exposes placeholder text")


class ValidityTests(TestCase):
    def _items(self):
        from .serializers import _all_items

        return [item for item in _all_items() if item.get("instrument") == "validity"]

    def test_role_specific_stage_items_are_served_and_accepted(self):
        client = APIClient()
        response = client.post(
            reverse("talent:apply"),
            {"first_name": "Candidate", "last_name": "Example", "phone": "+989121234567", "email": "stage6@example.com", "info_notice_accepted": True},
            format="json",
        )
        token = response.json()["resume_token"]
        client.post(reverse("talent:roles"), {"token": token, "role_choices": ["software_engineering_01"]}, format="json")
        stage = client.get(reverse("talent:stage", args=[6]), {"token": token})
        self.assertEqual(stage.status_code, 200)
        items = stage.json()["items"]
        self.assertTrue(any(item["id"].startswith("HS-QUIZ-SOFTWARE_ENGINEERING") for item in items))
        rows = []
        for item in items:
            if item.get("type") in {"likert", "self_rating", "sjt", "mcq", "forced_choice"}:
                rows.append({"item_id": item["id"], "value": item["options"][0]["id"], "time_ms": 5000})
        saved = client.post(reverse("talent:answers", args=[6]), {"token": token, "answers": rows, "duration_s": 60}, format="json")
        self.assertEqual(saved.status_code, 200, saved.content)

    def test_straight_lining_and_absurd_claims_are_flagged(self):
        items = self._items()
        answers = {item["id"]: 5 for item in items}
        for index in range(25):
            answers[f"SYN-{index}"] = 5
        items = items + [
            {"id": f"SYN-{index}", "type": "likert", "instrument": "bigfive", "dimension": "big5_openness"}
            for index in range(25)
        ]
        result = score_candidate(items, answers, get_bank())
        flag_ids = {flag["id"] for flag in result["flags"]}
        self.assertIn("straight_lining", flag_ids)
        self.assertIn("impression_management", flag_ids)
        self.assertIn("infrequency", flag_ids)
        self.assertLess(result["scores"]["validity_index"], 60)
        self.assertTrue(result["scores"]["needs_special_review"])

    def test_thoughtful_answers_keep_validity_high(self):
        items = self._items()
        answers = {}
        for index, item in enumerate(items):
            answers[item["id"]] = 2 if index % 2 else 4
        for index in range(25):
            answers[f"SYN-{index}"] = 1 + (index % 5)
        items = items + [
            {"id": f"SYN-{index}", "type": "likert", "instrument": "bigfive", "dimension": "big5_openness"}
            for index in range(25)
        ]
        result = score_candidate(items, answers, get_bank())
        self.assertGreaterEqual(result["scores"]["validity_index"], 60)
