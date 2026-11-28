from rest_framework import serializers
from .models import ContactSubmission, CollaborationSubmission


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = ["name", "organization", "email", "phone", "message"]


class CollaborationSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CollaborationSubmission
        fields = ["name", "organization", "email", "phone", "message"]
