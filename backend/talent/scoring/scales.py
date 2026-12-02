def clamp(value):
    return max(0.0, min(100.0, float(value)))


def likert(values, reverse=False):
    values = [int(v) for v in values if isinstance(v, int) and not isinstance(v, bool) and 1 <= v <= 5]
    if not values:
        return None
    adjusted = [6 - v if reverse else v for v in values]
    return round((sum(adjusted) / len(adjusted) - 1) * 25, 2)


def sjt(values, keys):
    points = [keys.get(str(value), keys.get(value)) for value in values]
    points = [float(point) for point in points if isinstance(point, (int, float))]
    if not points:
        return None
    maximum = max((float(v) for v in keys.values() if isinstance(v, (int, float))), default=3.0)
    return round(clamp(sum(points) / (maximum * len(points)) * 100), 2)


def weighted_mean(values):
    pairs = [(float(score), float(weight)) for score, weight in values if score is not None and weight > 0]
    if not pairs:
        return 0.0
    return round(sum(s * w for s, w in pairs) / sum(w for _, w in pairs), 2)
