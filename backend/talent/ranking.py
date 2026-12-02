from .models import Candidate, InterviewResult, Result


def update_system_ranks():
    candidates = Candidate.objects.filter(status=Candidate.Status.SUBMITTED).select_related("result").order_by("-submitted_at", "id")
    # The fit index is stored in JSON; sort in Python to remain portable across supported SQLite builds.
    def fit_index(candidate):
        try:
            return candidate.result.scores.get("scores", {}).get("fit_index", 0)
        except Result.DoesNotExist:
            return 0

    ranked = sorted(candidates, key=lambda candidate: (-fit_index(candidate), candidate.submitted_at, str(candidate.pk)))
    for index, candidate in enumerate(ranked, 1):
        Candidate.objects.filter(pk=candidate.pk).update(system_rank=index)


def update_interview_ranks():
    results = list(InterviewResult.objects.filter(final_rank__isnull=False).select_related("candidate").order_by("-final_rank", "updated_at", "candidate_id"))
    for index, result in enumerate(results, 1):
        Candidate.objects.filter(pk=result.candidate_id).update(interview_rank=index)
    Candidate.objects.filter(interview_result__isnull=True).update(interview_rank=None)
