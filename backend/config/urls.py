from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

admin.site.site_header = "NextMinds Administration"
admin.site.site_title = "NextMinds Admin Portal"
admin.site.index_title = "مدیریت سامانه و محتوای NextMinds | تکاپوگران سپهر مانا"

urlpatterns = [
    # Admin panel — obscured URL for security
    path("nextminds-admin/", admin.site.urls),

    # API v1
    path("api/v1/site-config/", include("core.urls")),
    path("api/v1/team/", include("team.urls")),
    path("api/v1/projects/", include("projects.urls")),
    path("api/v1/surveys/", include("surveys.urls")),
    path("api/v1/talent/", include("talent.urls")),
    path("api/v1/", include("contact.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
