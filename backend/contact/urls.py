from django.urls import path
from .views import ContactView, CollaborationView

urlpatterns = [
    path("contact/", ContactView.as_view(), name="contact"),
    path("collaboration/", CollaborationView.as_view(), name="collaboration"),
]
