from django.urls import path
from .views import SurveyListView, SurveyDetailView, SurveyRespondView

urlpatterns = [
    path("", SurveyListView.as_view(), name="survey-list"),
    path("<slug:slug>/", SurveyDetailView.as_view(), name="survey-detail"),
    path("<slug:slug>/respond/", SurveyRespondView.as_view(), name="survey-respond"),
]
