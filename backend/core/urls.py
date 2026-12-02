from django.urls import path
from .views import SiteConfigDetailView

urlpatterns = [
    path("", SiteConfigDetailView.as_view(), name="site-config-detail"),
]
