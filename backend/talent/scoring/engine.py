from .gaps import identify_gaps
from .roles import match_roles
from .scales import weighted_mean, likert, sjt
from .validity import analyze_validity

WEIGHTS = {"integrity": 0.30, "soft_skills": 0.30, "partnership": 0.20, "learning_reasoning": 0.10, "hard_skills": 0.10}

SOFT_SKILL_DIMENSIONS = {
    "communication",
    "empathy_collaboration",
    "accountability_ownership",
    "resilience_stress",
    "adaptability_learning",
    "conflict_handling",
    "initiative_leadership",
    "self_management",
    "critical_thinking",
    "client_orientation",
}

EXCLUDED_FROM_SCORES = SOFT_SKILL_DIMENSIONS | {"validity_check", "honesty_humility", "partnership_expectations", "integrity"}

DIMENSION_LABELS = {
    "big5_openness": "انعطاف در برابر ایده‌های تازه",
    "big5_conscientiousness": "نظم و پیگیری کارها",
    "big5_extraversion": "ارتباط و انرژی در جمع",
    "big5_agreeableness": "همکاری و توجه به دیگران",
    "big5_emotional_stability": "آرامش در شرایط فشار",
    "honesty_humility": "صداقت و فروتنی",
    "communication": "ارتباط روشن",
    "empathy_collaboration": "همدلی و کار تیمی",
    "accountability_ownership": "پذیرش مسئولیت",
    "resilience_stress": "تاب‌آوری زیر فشار",
    "adaptability_learning": "انطباق و یادگیری",
    "conflict_handling": "مدیریت اختلاف",
    "initiative_leadership": "پیش‌قدم شدن و رهبری",
    "self_management": "مدیریت خود",
    "critical_thinking": "تفکر انتقادی",
    "client_orientation": "مشتری‌محوری",
    "ownership": "مالکیت نتیجه",
    "uncertainty_tolerance": "تحمل ابهام",
    "delayed_gratification": "صبر برای نتیجه بزرگ‌تر",
    "transparency": "شفافیت",
    "self_direction": "استقلال در تصمیم",
    "commitment": "پایبندی به تعهد",
    "initiative": "پیش‌دستی در اقدام",
    "team_over_self": "تقدم تیم بر خود",
    "learning": "یادگیری مستمر",
    "partnership_expectations": "انتظارات از همکاری",
    "learning_agility": "چابکی یادگیری",
    "verbal_reasoning": "استدلال کلامی",
    "numerical_reasoning": "استدلال عددی",
    "pattern_reasoning": "استدلال الگویی",
    "prioritization": "اولویت‌بندی",
    "motivation": "انگیزه",
    "riasec_R": "علاقه به کار عملی",
    "riasec_I": "علاقه به تحلیل",
    "riasec_A": "علاقه به خلاقیت",
    "riasec_S": "علاقه به کار با مردم",
    "riasec_E": "علاقه به رهبری و متقاعدسازی",
    "riasec_C": "علاقه به نظم و داده",
    "transferable_skills": "مهارت‌های عمومی",
    "honesty": "صداقت",
    "fairness": "انصاف",
    "confidentiality": "رازداری",
    "conflict_of_interest": "مدیریت تعارض منافع",
    "credit_sharing": "سهیم کردن دیگران در اعتبار کار",
    "truthfulness": "راست‌گویی",
    "privacy": "حریم خصوصی",
    "accountability": "پاسخ‌گویی",
    "software_engineering": "مهندسی نرم‌افزار",
    "data_ai": "داده و هوش مصنوعی",
    "product_design": "طراحی محصول",
    "qa_devops_security": "کیفیت، دواپس و امنیت",
    "it_infra_support": "زیرساخت و پشتیبانی فناوری",
    "business_analysis_pm": "تحلیل کسب‌وکار و مدیریت محصول",
    "marketing_content_growth": "بازاریابی، محتوا و رشد",
    "sales_partnerships_customer_success": "فروش و موفقیت مشتری",
    "finance_legal_compliance": "مالی، حقوقی و انطباق",
    "hr_admin_operations": "منابع انسانی و عملیات اداری",
    "research_education_training": "پژوهش، آموزش و تربیت",
    "creative_media": "رسانه و محتوای خلاق",
    "other_not_sure": "حوزه‌های دیگر",
}

CATEGORY_LABELS = {
    "integrity": "درستکاری و اخلاق",
    "soft_skills": "مهارت‌های نرم",
    "partnership": "همکاری بلندمدت",
    "learning_reasoning": "یادگیری و استدلال",
    "hard_skills": "مهارت‌های تخصصی",
}


def _label(dimension):
    return DIMENSION_LABELS.get(dimension, dimension)


def _work_style(dimensions):
    if not dimensions:
        return "برای این متقاضی داده کافی برای توصیف روش کاری ثبت نشده است."
    ranked = sorted(dimensions.items(), key=lambda row: row[1], reverse=True)
    strong = [row for row in ranked if row[1] >= 65][:3]
    weak = [row for row in ranked if row[1] <= 45][:2]
    if not strong:
        strong = ranked[:2]
    sentence = "این متقاضی در " + "، ".join(_label(name) for name, _ in strong) + " نسبی‌ترین امتیاز را دارد"
    if weak:
        sentence += " و در " + "، ".join(_label(name) for name, _ in weak) + " نیازمند بررسی بیشتر در مصاحبه است"
    return sentence + "."


def score_candidate(items, answers, bank, chosen_roles=()):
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
        if score is None:
            continue
        dimension = item.get("dimension", "other")
        if dimension == "validity_check":
            continue
        grouped.setdefault(dimension, []).append(score)

    dimensions = {key: round(sum(values) / len(values), 2) for key, values in grouped.items()}

    category = {}
    for name, needles in {
        "integrity": ("integrity", "ethic", "honesty"),
        "soft_skills": ("communication", "collaboration", "ownership", "resilience", "adaptability", "conflict", "leadership", "self_management", "critical", "client"),
        "partnership": ("partnership", "commitment", "transparency", "self_direction", "team_over_self", "delayed_gratification", "uncertainty_tolerance"),
        "learning_reasoning": ("reasoning", "learning", "motivation"),
    }.items():
        values = [value for key, value in dimensions.items() if any(needle in key for needle in needles)]
        category[name] = round(sum(values) / len(values), 2) if values else 50.0

    hard_values = [value for key, value in dimensions.items() if key not in EXCLUDED_FROM_SCORES]
    category["hard_skills"] = round(sum(hard_values) / len(hard_values), 2) if hard_values else 50.0

    fit_raw = weighted_mean([(category.get(key), weight) for key, weight in WEIGHTS.items()])

    timing_items = []
    for item in items:
        if item["id"] in answers:
            answer_row = answers[item["id"]]
            timing_items.append({**item, "time_ms": answer_row.get("time_ms", 0) if isinstance(answer_row, dict) else 0})
    validity = analyze_validity(timing_items, answers)
    flags = validity["flags"]

    # Low-validity answers must not win the ranking: the fit index is scaled
    # down as the validity index drops and capped hard, while the raw value
    # stays visible for the interviewer.
    validity_index = validity["validity_index"]
    penalty = 0.3 + 0.7 * (validity_index / 100)
    fit = round(fit_raw * penalty, 2)
    if validity_index < 60:
        fit = min(fit, 45.0)
    if validity_index < 40:
        fit = min(fit, 30.0)

    risk_score = round(max(0.0, min(100.0, (100 - validity_index) * 0.75 + max(0.0, 55 - category["integrity"]) * 0.5)), 2)
    if risk_score <= 25:
        risk_level = "low"
    elif risk_score <= 50:
        risk_level = "medium"
    else:
        risk_level = "high"
    acceptable = risk_score <= 40 and category["integrity"] >= 40 and validity_index >= 60

    special_review = category["integrity"] < 40 or validity_index < 60
    if special_review:
        flags.append(
            {
                "id": "special_review",
                "severity": "high",
                "severity_fa": "نیازمند بررسی",
                "label_fa": "این پرونده نیاز به بازبینی ویژه انسانی دارد.",
            }
        )

    role_matches = match_roles(dimensions, bank["roles"]["roles"], chosen=set(chosen_roles))
    if penalty < 1:
        role_matches = sorted(
            [{**row, "match": round(row["match"] * penalty, 2)} for row in role_matches],
            key=lambda row: (-row["match"], row["role_id"]),
        )
    # Roles inside one family share the same profile in the bank, so the report
    # shows the best role of each family instead of eight identical rows.
    best_per_family = []
    seen_families = set()
    for row in role_matches:
        if row["family"] in seen_families:
            continue
        seen_families.add(row["family"])
        best_per_family.append(row)
    gaps = identify_gaps(bank, flags, role_matches)

    report = {
        "strengths": [_label(name) for name, _ in sorted(dimensions.items(), key=lambda row: row[1], reverse=True)[:5]],
        "growth_areas": [_label(name) for name, _ in sorted(dimensions.items(), key=lambda row: row[1])[:5]],
        "categories": [
            {"label": CATEGORY_LABELS.get(key, key), "value": value}
            for key, value in sorted(category.items(), key=lambda row: row[1], reverse=True)
        ],
        "dimension_rows": [
            {"label": _label(name), "value": value}
            for name, value in sorted(dimensions.items(), key=lambda row: row[1], reverse=True)[:12]
        ],
        "work_style": _work_style(dimensions),
        "collaboration_risks": [flag.get("label_fa", flag["id"]) for flag in flags],
        "assessment_limitations": [item["title_fa"] for item in bank.get("gaps", {}).get("categories", [])],
        "interview_questions": [q for q in bank.get("interview_questions", {}).get("questions", []) if q.get("gap_id") in {g["id"] for g in gaps}][:10],
    }
    return {
        "scores": {
            "dimensions": dimensions,
            "categories": category,
            "fit_index": fit,
            "fit_index_raw": fit_raw,
            "validity_index": validity_index,
            "risk_score": risk_score,
            "risk_level": risk_level,
            "acceptable": acceptable,
            "needs_special_review": special_review,
        },
        "flags": flags,
        "role_matches": {
            "top": best_per_family[:8],
            "all": role_matches[:12],
            "hidden_fits": [r for r in role_matches if not r["chosen"] and r["match"] >= 75],
        },
        "gaps": gaps,
        "report": report,
        "bank_version": "1.0.0",
    }
