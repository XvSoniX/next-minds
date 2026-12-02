def identify_gaps(bank, flags=(), role_matches=(), hard_skill_discrepancies=()):
    triggers = {"speeding": "real_time_problem_solving", "inconsistency": "team_dynamics_observation", "low_validity": "ethical_behavior_pressure"}
    ids = {triggers[f["id"]] for f in flags if f.get("id") in triggers}
    if hard_skill_discrepancies:
        ids.add("technical_depth_live")
    categories = {item["id"]: item for item in bank.get("gaps", {}).get("categories", [])}
    return [categories[i] for i in sorted(ids) if i in categories]
