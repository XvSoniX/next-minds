"""Validity and impression-management checks.

These heuristics never reject a candidate automatically. They lower the
validity index and produce review flags so a human interviewer knows which
answers deserve a closer look.
"""

STRAIGHT_LINE_RATIO = 0.9
STRAIGHT_LINE_MIN_ANSWERS = 20
IMPRESSION_MANAGEMENT_THRESHOLD = 4.5
INCONSISTENCY_THRESHOLD = 3


def _as_int(value):
    if isinstance(value, bool):
        return None
    if isinstance(value, int):
        return value
    if isinstance(value, str) and value.strip().isdigit():
        return int(value.strip())
    return None


def _flag(flags, flag_id, severity, label):
    flags.append(
        {
            "id": flag_id,
            "severity": severity,
            "severity_fa": "نیازمند بررسی" if severity == "high" else "قابل توجه",
            "label_fa": label,
        }
    )


def analyze_validity(items, answers):
    flags = []
    times = []
    likert_values = []
    impression_values = []
    infrequency_hits = []
    consistency_pairs = {}

    for item in items:
        item_id = item["id"]
        if item_id not in answers:
            continue
        times.append(int(item.get("time_ms", 0) or 0))
        value = _as_int(answers[item_id])
        if value is None:
            continue
        kind = item.get("validity_kind")
        if kind == "impression_management":
            impression_values.append(value)
        elif kind == "infrequency":
            if value >= 4:
                infrequency_hits.append(item_id)
        elif kind == "consistency":
            pair = item.get("pair")
            if pair:
                consistency_pairs.setdefault(pair, {})[item_id] = value
        elif item.get("type") == "likert" and item.get("instrument") != "validity":
            likert_values.append(value)

    answered = len([item for item in items if item["id"] in answers])
    validity_index = 100 if answered else 0

    if times:
        median = sorted(times)[len(times) // 2]
        if median and median < 2000:
            _flag(flags, "speeding", "warn", "میانگین زمان پاسخ‌دهی کمتر از دو ثانیه است؛ احتمال پاسخ‌دهی بدون خواندن دقیق پرسش‌ها وجود دارد.")
            validity_index -= 10

    if len(likert_values) >= STRAIGHT_LINE_MIN_ANSWERS:
        most_common = max(set(likert_values), key=likert_values.count)
        ratio = likert_values.count(most_common) / len(likert_values)
        if ratio >= STRAIGHT_LINE_RATIO:
            _flag(
                flags,
                "straight_lining",
                "high",
                f"{round(ratio * 100)}٪ پاسخ‌های مقیاسی با یک گزینه یکسان داده شده است؛ الگوی پاسخ یکنواخت نشانه پاسخ‌دهی کلیشه‌ای است.",
            )
            validity_index = min(validity_index - 30, 50)

    if impression_values:
        average = sum(impression_values) / len(impression_values)
        if average >= IMPRESSION_MANAGEMENT_THRESHOLD:
            _flag(
                flags,
                "impression_management",
                "high",
                "ادعاهای مطلق و بی‌نقص در پرسش‌های صداقت مشاهده شد؛ احتمال ارائه تصویر مطلوب از خود وجود دارد.",
            )
            validity_index -= 20

    if infrequency_hits:
        _flag(
            flags,
            "infrequency",
            "high" if len(infrequency_hits) >= 2 else "warn",
            f"{len(infrequency_hits)} پاسخ به گزاره‌های غیرواقعی با موافقت ثبت شده است؛ این پاسخ‌ها با دقت خوانده نشده‌اند.",
        )
        validity_index -= 15 if len(infrequency_hits) == 1 else 25

    inconsistent = []
    for pair, values in consistency_pairs.items():
        if len(values) < 2:
            continue
        first, second = list(values.values())[:2]
        if abs((first + second) - 6) >= INCONSISTENCY_THRESHOLD:
            inconsistent.append(pair)
    if inconsistent:
        _flag(
            flags,
            "inconsistency",
            "warn",
            f"{len(inconsistent)} جفت پرسش هم‌معنا پاسخ متناقض گرفته‌اند؛ پاسخ‌ها در مصاحبه بازبینی شود.",
        )
        validity_index -= min(20, 10 * len(inconsistent))

    return {"validity_index": max(0, min(100, validity_index)), "flags": flags}
