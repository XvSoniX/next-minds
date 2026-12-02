from .gaps import identify_gaps
from .roles import match_roles
from .scales import weighted_mean, likert, sjt
from .validity import analyze_validity

WEIGHTS = {"integrity": 0.30, "soft_skills": 0.30, "partnership": 0.20, "learning_reasoning": 0.10, "hard_skills": 0.10}


def score_candidate(items, answers, bank):
    dimensions = {}
    grouped = {}
    for item in items:
        if item["id"] not in answers:
            continue
        value = answers[item["id"]]
        if item.get("type") == "likert":
            score = likert([value], item.get("reverse", False))
        elif item.get("type") in ("sjt", "mcq"):
            score = sjt([value], item.get("keys", {}))
        elif item.get("type") == "self_rating":
            score = round((int(value) / 4) * 100, 2) if str(value).isdigit() and 0 <= int(value) <= 4 else None
        elif item.get("type") == "forced_choice":
            score = 50.0
        else:
            continue
        if score is not None:
            grouped.setdefault(item.get("dimension", "other"), []).append(score)
    dimensions = {key: round(sum(values)/len(values), 2) for key, values in grouped.items()}
    category = {}
    for name, needles in {"integrity": ("integrity", "ethic", "honesty"), "soft_skills": ("communication", "collaboration", "ownership", "resilience", "adaptability", "conflict", "leadership", "self_management", "critical", "client"), "partnership": ("partnership", "values", "commitment"), "learning_reasoning": ("reasoning", "learning")}.items():
        values = [v for k,v in dimensions.items() if any(n in k for n in needles)]
        category[name] = round(sum(values)/len(values),2) if values else 50.0
    hard_values = [score for key, score in dimensions.items() if key not in {"integrity", "honesty_humility", "communication", "empathy_collaboration", "accountability_ownership", "resilience_stress", "adaptability_learning", "conflict_handling", "initiative_leadership", "self_management", "critical_thinking", "client_orientation", "partnership_expectations"}]
    category["hard_skills"] = round(sum(hard_values) / len(hard_values), 2) if hard_values else 50.0
    fit = weighted_mean([(category.get(key), weight) for key, weight in WEIGHTS.items()])
    timing_items = []
    for item in items:
        if item["id"] in answers:
            answer_row = answers[item["id"]]
            timing_items.append({**item, "time_ms": answer_row.get("time_ms", 0) if isinstance(answer_row, dict) else 0})
    validity = analyze_validity(timing_items, answers)
    flags = validity["flags"]
    special_review = category["integrity"] < 40 or validity["validity_index"] < 45
    if special_review:
        flags.append({"id": "special_review", "severity": "high", "label_fa": "??????? ????? ?????? ????"})
    role_matches = match_roles(dimensions, bank["roles"]["roles"])
    gaps = identify_gaps(bank, flags, role_matches)
    report = {"strengths": sorted(dimensions, key=dimensions.get, reverse=True)[:5], "growth_areas": sorted(dimensions, key=dimensions.get)[:5], "work_style": "??? ???????? ?? ???? ????????? ? ???? ?? ?????? ????? ???.", "collaboration_risks": [flag.get("label_fa", flag["id"]) for flag in flags], "assessment_limitations": [item["title_fa"] for item in bank.get("gaps", {}).get("categories", [])], "interview_questions": [q for q in bank.get("interview_questions", {}).get("questions", []) if q.get("gap_id") in {g["id"] for g in gaps}][:10]}
    return {"scores": {"dimensions": dimensions, "categories": category, "fit_index": fit, "validity_index": validity["validity_index"], "needs_special_review": special_review}, "flags": flags, "role_matches": {"top": role_matches, "hidden_fits": [r for r in role_matches if not r["chosen"] and r["match"] >= 75]}, "gaps": gaps, "report": report, "bank_version": "1.0.0"}
