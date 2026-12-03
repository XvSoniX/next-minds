import statistics
from collections import Counter
from datetime import datetime, timezone as dt_timezone
from math import cos, pi, sin

from .bank import get_bank
from .models import Candidate
from .scoring.engine import CATEGORY_LABELS, DIMENSION_LABELS
from .serializers import _all_items


def _iso(value):
    return value.isoformat() if value else None


def question_catalog():
    return [
        {
            "id": item["id"],
            "stage": item.get("stage", 1),
            "instrument": item.get("instrument"),
            "dimension": item.get("dimension"),
            "type": item.get("type"),
            "reverse": item.get("reverse", False),
            "role_family": item.get("role_family"),
            "text_fa": item.get("text_fa"),
            "text_en": item.get("text_en"),
            "options": item.get("options", []),
            "keys": item.get("keys"),
        }
        for item in _all_items()
    ]


def _option_label(item, value):
    for option in (item or {}).get("options") or []:
        if option.get("id") == value:
            return {"fa": option.get("text_fa"), "en": option.get("text_en")}
    return None


def candidate_document(candidate, items_by_id=None):
    items_by_id = items_by_id or {item["id"]: item for item in _all_items()}
    result = getattr(candidate, "result", None)
    interview = getattr(candidate, "interview_result", None)
    answers = []
    for answer in sorted(candidate.answers.all(), key=lambda row: (row.instrument, row.item_id)):
        item = items_by_id.get(answer.item_id)
        answers.append(
            {
                "item_id": answer.item_id,
                "stage": item.get("stage") if item else None,
                "instrument": answer.instrument,
                "dimension": item.get("dimension") if item else None,
                "type": item.get("type") if item else None,
                "reverse": item.get("reverse") if item else None,
                "question_fa": item.get("text_fa") if item else None,
                "question_en": item.get("text_en") if item else None,
                "answer_value": answer.value,
                "answer_label": _option_label(item, answer.value),
                "time_ms": answer.time_ms,
                "answered_at": _iso(answer.answered_at),
            }
        )
    return {
        "candidate": {
            "id": str(candidate.id),
            "first_name": candidate.first_name,
            "last_name": candidate.last_name,
            "email": candidate.email,
            "phone": candidate.phone,
            "city": candidate.city,
            "age_range": candidate.age_range,
            "education_level": candidate.education_level,
            "field_of_study": candidate.field_of_study,
            "experience_level": candidate.experience_level,
            "weekly_hours": candidate.weekly_hours,
            "links": candidate.links,
            "motivation_text": candidate.motivation_text,
            "status": candidate.status,
            "created_at": _iso(candidate.created_at),
            "submitted_at": _iso(candidate.submitted_at),
            "form_duration_s": candidate.form_duration_s,
            "system_rank": candidate.system_rank,
            "interview_rank": candidate.interview_rank,
            "owner_note": candidate.owner_note,
            "final_feedback": candidate.final_feedback,
            "has_resume": bool(candidate.resume),
        },
        "role_choices": [{"rank": row.rank, "role_id": row.role_id, "free_text": row.free_text} for row in candidate.role_choices.all().order_by("rank")],
        "stage_progress": [
            {"stage": row.stage, "started_at": _iso(row.started_at), "completed_at": _iso(row.completed_at), "duration_s": row.duration_s}
            for row in candidate.stage_progress.all().order_by("stage")
        ],
        "answers": answers,
        "result": (
            {
                "scores": result.scores,
                "flags": result.flags,
                "role_matches": result.role_matches,
                "gaps": result.gaps,
                "report": result.report,
                "bank_version": result.bank_version,
                "computed_at": _iso(result.computed_at),
            }
            if result
            else None
        ),
        "interview": (
            {
                "interviewer_name": interview.interviewer_name,
                "interview_date": _iso(interview.interview_date),
                "communication_score": interview.communication_score,
                "technical_depth_score": interview.technical_depth_score,
                "cultural_fit_score": interview.cultural_fit_score,
                "overall_impression": interview.overall_impression,
                "strengths_observed": interview.strengths_observed,
                "concerns": interview.concerns,
                "recommendation": interview.recommendation,
                "final_rank": interview.final_rank,
                "notes": interview.notes,
            }
            if interview
            else None
        ),
    }


def export_payload(candidates):
    items_by_id = {item["id"]: item for item in _all_items()}
    return {
        "exported_at": datetime.now(dt_timezone.utc).isoformat(),
        "format": "mindcompass-export/1",
        "questions": question_catalog(),
        "candidates": [candidate_document(candidate, items_by_id) for candidate in candidates],
    }


def export_queryset():
    return Candidate.objects.select_related("result", "interview_result").prefetch_related("answers", "role_choices", "stage_progress").order_by("created_at")


def _histogram(values, bins=10):
    counts = [0] * bins
    for value in values:
        counts[min(bins - 1, max(0, int(float(value) // (100 / bins))))] += 1
    top = max(counts) or 1
    return [{"label": f"{int(i * 100 / bins)}-{int((i + 1) * 100 / bins)}", "count": c, "pct": round(c * 100 / top)} for i, c in enumerate(counts)]


def _bars(counter, limit=None, labels=None):
    rows = counter.most_common(limit)
    top = max((count for _, count in rows), default=1) or 1
    return [{"label": (labels or {}).get(key, key) or "—", "count": count, "pct": round(count * 100 / top)} for key, count in rows]


def cohort_analytics(candidates):
    candidates = list(candidates)
    results = [c.result for c in candidates if hasattr(c, "result")]
    scores = [r.scores for r in results]
    status_labels = dict(Candidate.Status.choices)
    experience_labels = dict(Candidate.Experience.choices)
    roles = {role["id"]: role.get("title_fa") for role in get_bank()["roles"]["roles"]}
    role_family = {role["id"]: role["family"] for role in get_bank()["roles"]["roles"]}
    families = {family["id"]: family.get("title_fa") for family in get_bank()["roles"]["families"]}
    role_counter = Counter()
    family_counter = Counter()
    for candidate in candidates:
        for choice in candidate.role_choices.all():
            role_counter[roles.get(choice.role_id, choice.role_id)] += 1
            family_id = role_family.get(choice.role_id, "")
            family_counter[families.get(family_id, family_id)] += 1
    dimension_values = {}
    for score in scores:
        for name, value in (score.get("dimensions") or {}).items():
            dimension_values.setdefault(name, []).append(value)
    dimension_avg = sorted(
        ({"label": DIMENSION_LABELS.get(name, name), "avg": round(sum(values) / len(values), 1), "min": round(min(values), 1), "max": round(max(values), 1)} for name, values in dimension_values.items()),
        key=lambda row: -row["avg"],
    )
    category_values = {}
    for score in scores:
        for name, value in (score.get("categories") or {}).items():
            category_values.setdefault(name, []).append(value)
    category_avg = [{"label": CATEGORY_LABELS.get(name, name), "avg": round(sum(values) / len(values), 1)} for name, values in category_values.items()]
    per_day = Counter(c.created_at.date().isoformat() for c in candidates)
    days = sorted(per_day)
    top_day = max(per_day.values(), default=1)
    durations = [c.form_duration_s for c in candidates if c.form_duration_s]
    flag_counter = Counter(flag.get("label_fa", flag.get("id")) for r in results for flag in r.flags)
    ranking = sorted(
        (
            {"id": str(c.id), "name": f"{c.first_name} {c.last_name}", "fit": c.result.scores.get("fit_index"), "validity": c.result.scores.get("validity_index"), "risk": c.result.scores.get("risk_level"), "status": status_labels.get(c.status, c.status)}
            for c in candidates
            if hasattr(c, "result")
        ),
        key=lambda row: -(row["fit"] or 0),
    )
    return {
        "total": len(candidates),
        "submitted": sum(1 for c in candidates if c.status != Candidate.Status.DRAFT),
        "drafts": sum(1 for c in candidates if c.status == Candidate.Status.DRAFT),
        "scored": len(results),
        "avg_fit": round(statistics.fmean([s["fit_index"] for s in scores if s.get("fit_index") is not None]), 1) if scores else 0,
        "avg_validity": round(statistics.fmean([s["validity_index"] for s in scores if s.get("validity_index") is not None]), 1) if scores else 0,
        "needs_review": sum(1 for s in scores if s.get("needs_special_review")),
        "median_duration_min": round(statistics.median(durations) / 60, 1) if durations else 0,
        "status": _bars(Counter(c.status for c in candidates), labels=status_labels),
        "experience": _bars(Counter(c.experience_level for c in candidates), labels=experience_labels),
        "city": _bars(Counter(c.city.strip() for c in candidates if c.city), 8),
        "education": _bars(Counter(c.education_level for c in candidates if c.education_level), 8),
        "risk": _bars(Counter(s.get("risk_level") for s in scores)),
        "fit_hist": _histogram([s["fit_index"] for s in scores if s.get("fit_index") is not None]),
        "validity_hist": _histogram([s["validity_index"] for s in scores if s.get("validity_index") is not None]),
        "roles": _bars(role_counter, 10),
        "families": _bars(family_counter, 10),
        "flags": _bars(flag_counter, 8),
        "dimension_avg": dimension_avg,
        "category_avg": category_avg,
        "timeline": [{"label": day, "count": per_day[day], "pct": round(per_day[day] * 100 / top_day)} for day in days[-30:]],
        "ranking": ranking,
    }


def _radar(values, size=240):
    count = len(values)
    if count < 3:
        return None
    center = size / 2
    radius = size / 2 - 30
    points = []
    axes = []
    for index, (label, value) in enumerate(values):
        angle = -pi / 2 + 2 * pi * index / count
        points.append(f"{center + radius * value / 100 * cos(angle):.1f},{center + radius * value / 100 * sin(angle):.1f}")
        axes.append({"x": round(center + radius * cos(angle), 1), "y": round(center + radius * sin(angle), 1), "lx": round(center + (radius + 16) * cos(angle), 1), "ly": round(center + (radius + 16) * sin(angle), 1), "label": label})
    rings = [" ".join(f"{center + radius * level / 100 * cos(-pi / 2 + 2 * pi * i / count):.1f},{center + radius * level / 100 * sin(-pi / 2 + 2 * pi * i / count):.1f}" for i in range(count)) for level in (25, 50, 75, 100)]
    return {"size": size, "center": center, "polygon": " ".join(points), "axes": axes, "rings": rings}


def candidate_dossier(candidate):
    items_by_id = {item["id"]: item for item in _all_items()}
    document = candidate_document(candidate, items_by_id)
    answers = document["answers"]
    result = document["result"]
    scores = (result or {}).get("scores") or {}
    times = [row["time_ms"] for row in answers if row["time_ms"]]
    median_time = statistics.median(times) if times else 0
    likert_rows = [row for row in answers if row["type"] == "likert" and isinstance(row["answer_value"], int)]
    straight_run = longest = 0
    previous = None
    for row in likert_rows:
        straight_run = straight_run + 1 if row["answer_value"] == previous else 1
        previous = row["answer_value"]
        longest = max(longest, straight_run)
    distribution = Counter(row["answer_value"] for row in likert_rows)
    per_instrument = {}
    for row in answers:
        per_instrument.setdefault(row["instrument"], []).append(row)
    instrument_stats = [
        {"instrument": name, "count": len(rows), "avg_s": round(sum(r["time_ms"] for r in rows) / len(rows) / 1000, 1)}
        for name, rows in sorted(per_instrument.items())
    ]
    top_time = max(row["time_ms"] for row in answers) if answers else 1
    for stat in instrument_stats:
        stat["pct"] = round(stat["avg_s"] * 1000 * 100 / (top_time or 1))
    categories = [(CATEGORY_LABELS.get(name, name), value) for name, value in (scores.get("categories") or {}).items()]
    dimensions = sorted(((DIMENSION_LABELS.get(name, name), value) for name, value in (scores.get("dimensions") or {}).items()), key=lambda row: -row[1])
    roles = {role["id"]: role for role in get_bank()["roles"]["roles"]}
    chosen = [{**choice, "title": (roles.get(choice["role_id"]) or {}).get("title_fa", choice["role_id"])} for choice in document["role_choices"]]
    return {
        "document": document,
        "scores": scores,
        "categories": [{"label": label, "value": round(value, 1)} for label, value in categories],
        "dimensions": [{"label": label, "value": round(value, 1)} for label, value in dimensions],
        "radar": _radar(categories),
        "chosen_roles": chosen,
        "flags": (result or {}).get("flags", []),
        "gaps": (result or {}).get("gaps", []),
        "report": (result or {}).get("report", {}),
        "role_top": ((result or {}).get("role_matches") or {}).get("top", []),
        "hidden_fits": ((result or {}).get("role_matches") or {}).get("hidden_fits", []),
        "behavior": {
            "answers": len(answers),
            "median_time_s": round(median_time / 1000, 1),
            "very_fast": sum(1 for t in times if t < 1000),
            "very_slow": sum(1 for t in times if t > 60_000),
            "longest_identical_run": longest,
            "likert_distribution": [{"value": value, "count": distribution.get(value, 0)} for value in range(1, 6)],
            "extreme_share": round(100 * (distribution.get(1, 0) + distribution.get(5, 0)) / len(likert_rows)) if likert_rows else 0,
            "instruments": instrument_stats,
        },
        "answers": answers,
    }
