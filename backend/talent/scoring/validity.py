def analyze_validity(items, answers):
    flags = []
    times = []
    for item in items:
        value = answers.get(item["id"])
        if value is None:
            continue
        times.append(int(item.get("time_ms", 0)))
    answered = len([item for item in items if item["id"] in answers])
    validity_index = 100 if answered else 0
    # These heuristics are review prompts only. They never reject a candidate.
    if times and sorted(times)[len(times) // 2] < 2000:
        flags.append({"id": "speeding", "severity": "warn", "label_fa": "سرعت پاسخ‌دهی بالا نشان می‌دهد پرسش‌ها با دقت کافی خوانده نشده‌اند."})
        validity_index -= 10
    return {"validity_index": max(0, validity_index), "flags": flags}
