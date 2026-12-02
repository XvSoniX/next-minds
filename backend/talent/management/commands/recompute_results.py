"""Recompute stored results for submitted candidates.

Useful after scoring logic, bank content or validity rules change: it rebuilds
the active item set, re-runs the scorer against the answers already stored and
refreshes system ranks. Nothing about the candidate's answers is modified.
"""

from django.core.management.base import BaseCommand

from talent.bank import get_bank
from talent.models import Candidate, Result
from talent.ranking import update_system_ranks
from talent.scoring import score_candidate
from talent.serializers import _all_items, _chosen_role_families


class Command(BaseCommand):
    help = "Recompute stored results for every submitted candidate."

    def add_arguments(self, parser):
        parser.add_argument("--email", help="Only recompute this candidate email.")

    def handle(self, *args, **options):
        queryset = Candidate.objects.filter(status=Candidate.Status.SUBMITTED)
        if options.get("email"):
            queryset = queryset.filter(email__iexact=options["email"])

        bank = get_bank()
        items = _all_items()
        updated = 0
        for candidate in queryset:
            answer_rows = list(candidate.answers.all())
            if not answer_rows:
                continue
            answers = {row.item_id: row.value for row in answer_rows}
            chosen_families = _chosen_role_families(candidate)
            active_items = [
                dict(item)
                for item in items
                if not item.get("role_family")
                or item.get("role_family") == "common"
                or item.get("role_family") in chosen_families
            ]
            time_by_id = {row.item_id: row.time_ms for row in answer_rows}
            for item in active_items:
                item["time_ms"] = time_by_id.get(item["id"], item.get("time_ms", 0))
            chosen_role_ids = list(candidate.role_choices.values_list("role_id", flat=True))
            result = score_candidate(active_items, answers, bank, chosen_roles=chosen_role_ids)
            Result.objects.update_or_create(candidate=candidate, defaults=result)
            updated += 1
            self.stdout.write(
                f"{candidate.email}: fit={result['scores'].get('fit_index')} "
                f"validity={result['scores'].get('validity_index')} "
                f"flags={[flag['id'] for flag in result['flags']]}"
            )

        update_system_ranks()
        self.stdout.write(self.style.SUCCESS(f"Recomputed {updated} candidate(s)."))
