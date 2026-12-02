from .scales import clamp

PROFILE_WEIGHT = 0.7
INTEREST_WEIGHT = 0.3


def _interest_fit(scores, riasec_top):
    """Compare the candidate's RIASEC profile with the role's top interests."""
    if not riasec_top:
        return None
    values = [scores.get(f"riasec_{letter}") for letter in riasec_top]
    values = [value for value in values if value is not None]
    if not values:
        return None
    return sum(values) / len(values)


def match_roles(scores, roles, chosen=()):
    matches = []
    for role in roles:
        profile = role.get("dimension_profile", {})
        pairs = [(scores.get(dim), spec.get("target", 50), spec.get("weight", 0)) for dim, spec in profile.items()]
        pairs = [(score, target, weight) for score, target, weight in pairs if score is not None and weight > 0]
        profile_fit = None
        if pairs:
            profile_fit = 100 - sum(abs(score - target) * weight for score, target, weight in pairs) / sum(
                weight for _, _, weight in pairs
            )
        interest_fit = _interest_fit(scores, role.get("riasec_top", []))
        if profile_fit is not None and interest_fit is not None:
            base = PROFILE_WEIGHT * profile_fit + INTEREST_WEIGHT * interest_fit
        elif profile_fit is not None:
            base = profile_fit
        elif interest_fit is not None:
            base = interest_fit
        else:
            base = 50.0
        matches.append(
            {
                "role_id": role["id"],
                "family": role["family"],
                "match": round(clamp(base), 2),
                "chosen": role["id"] in chosen,
            }
        )
    return sorted(matches, key=lambda row: (-row["match"], row["role_id"]))[:8]
