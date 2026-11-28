from rest_framework import serializers
from .models import Survey, SurveyResponse


class SurveySerializer(serializers.ModelSerializer):
    response_count = serializers.SerializerMethodField()

    class Meta:
        model = Survey
        fields = [
            "id", "slug",
            "title_fa", "title_en",
            "description_fa", "description_en",
            "response_count",
        ]

    def get_response_count(self, obj):
        return obj.responses.count()


class SurveyResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = SurveyResponse
        fields = ["data"]
