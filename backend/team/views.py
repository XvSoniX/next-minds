from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import TeamMember
from .serializers import TeamMemberSerializer


class TeamListView(ListAPIView):
    serializer_class = TeamMemberSerializer

    def get_queryset(self):
        return TeamMember.objects.filter(is_active=True)


class TeamDetailView(RetrieveAPIView):
    serializer_class = TeamMemberSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return TeamMember.objects.filter(is_active=True)
