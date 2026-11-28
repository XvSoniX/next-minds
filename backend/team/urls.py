from django.urls import path
from .views import TeamListView, TeamDetailView

urlpatterns = [
    path("", TeamListView.as_view(), name="team-list"),
    path("<slug:slug>/", TeamDetailView.as_view(), name="team-detail"),
]
