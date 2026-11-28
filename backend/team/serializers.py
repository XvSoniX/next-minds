from rest_framework import serializers
from .models import TeamMember


class TeamMemberSerializer(serializers.ModelSerializer):
    education_fa_list = serializers.SerializerMethodField()
    education_en_list = serializers.SerializerMethodField()

    class Meta:
        model = TeamMember
        fields = [
            "id", "slug", "initials", "photo",
            "name_fa", "name_en",
            "role_fa", "role_en",
            "bio_fa", "bio_en",
            "education_fa", "education_en",
            "education_fa_list", "education_en_list",
            "order",
        ]

    def get_education_fa_list(self, obj):
        return [line.strip() for line in obj.education_fa.splitlines() if line.strip()]

    def get_education_en_list(self, obj):
        return [line.strip() for line in obj.education_en.splitlines() if line.strip()]
