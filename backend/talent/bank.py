import json
from functools import lru_cache
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured

BANK_DIR = Path(__file__).resolve().parent / "bank"


@lru_cache(maxsize=1)
def get_bank():
    def read(name):
        try:
            return json.loads((BANK_DIR / name).read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise ImproperlyConfigured(f"MindCompass bank file unavailable: {name}") from exc

    return {
        "roles": read("roles.json"),
        "gaps": read("gaps.json"),
        "interview_questions": read("interview_questions.json"),
        "config": {
            "stages": [{"id": i, "title_fa": title} for i, title in enumerate(["شخصیت", "اخلاق و درستکاری", "مهارت‌های نرم", "ارزش‌ها و مشارکت", "علاقه‌ها و یادگیری", "مهارت‌های تخصصی"], 1)],
            "intro_fa": "برای آشنایی با علاقه‌ها و شیوهٔ همکاری شما، این فرم کوتاه را تکمیل کنید.",
            "info_notice_fa": "اطلاعات شما برای بررسی درخواست همکاری و تماس با شما استفاده می‌شود.",
        },
    }
