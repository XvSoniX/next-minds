from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    tags_list = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id", "slug", "thumbnail",
            "title_fa", "title_en",
            "description_fa", "description_en",
            "project_type", "endpoint_url",
            "tags", "tags_list",
            "is_featured", "order",
        ]

    def get_tags_list(self, obj):
        return [t.strip() for t in obj.tags.split(",") if t.strip()]
