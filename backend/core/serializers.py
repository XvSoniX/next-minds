from rest_framework import serializers
from .models import SiteConfig


class SiteConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteConfig
        fields = [
            "name_fa",
            "name_en",
            "corporate_name_fa",
            "corporate_name_en",
            "registration_number",
            "tagline_fa",
            "tagline_en",
            "phone",
            "phone_display_fa",
            "phone_display_en",
            "contact_email",
            "linkedin_url",
            "instagram_url",
            "telegram_url",
            "site_url",
            "updated_at",
        ]
