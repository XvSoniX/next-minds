from .scales import weighted_mean


def fit_index(scores, weights):
    return weighted_mean([(scores.get(key), weight) for key, weight in weights.items()])
