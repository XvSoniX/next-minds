from .scales import clamp


def match_roles(scores, roles, chosen=()):
    matches = []
    for role in roles:
        profile = role.get("dimension_profile", {})
        pairs = [(scores.get(dim), spec.get("target", 50), spec.get("weight", 0)) for dim, spec in profile.items()]
        pairs = [(score, target, weight) for score, target, weight in pairs if score is not None and weight > 0]
        base = 50.0 if not pairs else 100 - sum(abs(score-target)*weight for score,target,weight in pairs)/sum(weight for _,_,weight in pairs)
        matches.append({"role_id": role["id"], "family": role["family"], "match": round(clamp(base), 2), "chosen": role["id"] in chosen})
    return sorted(matches, key=lambda row: (-row["match"], row["role_id"]))[:8]
