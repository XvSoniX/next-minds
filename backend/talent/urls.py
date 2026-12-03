from django.urls import path

from . import views

app_name = "talent"
urlpatterns = [
    path("config/", views.ConfigView.as_view(), name="config"),
    path("status/", views.StatusView.as_view(), name="status"),
    path("apply/", views.ApplyView.as_view(), name="apply"),
    path("stage/<int:stage>/", views.StageView.as_view(), name="stage"),
    path("stage/<int:stage>/answers/", views.AnswersView.as_view(), name="answers"),
    path("resume/", views.ResumeView.as_view(), name="resume"),
    path("resume-upload/", views.ResumeUploadView.as_view(), name="resume-upload"),
    path("roles/", views.RoleChoicesView.as_view(), name="roles"),
    path("submit/", views.SubmitView.as_view(), name="submit"),
]
