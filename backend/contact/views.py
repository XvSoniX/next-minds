from django.conf import settings
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import ContactSubmission, CollaborationSubmission
from .serializers import ContactSubmissionSerializer, CollaborationSubmissionSerializer


class ContactView(APIView):
    def post(self, request):
        serializer = ContactSubmissionSerializer(data=request.data)
        if serializer.is_valid():
            obj = serializer.save()
            # Send notification email
            subject = f"[NextMinds] پیام تماس جدید از {obj.name}"
            message = (
                f"نام: {obj.name}\n"
                f"سازمان: {obj.organization}\n"
                f"ایمیل: {obj.email}\n"
                f"تلفن: {obj.phone}\n\n"
                f"پیام:\n{obj.message}"
            )
            try:
                send_mail(
                    subject,
                    message,
                    settings.DEFAULT_FROM_EMAIL,
                    [settings.CONTACT_RECIPIENT_EMAIL],
                    fail_silently=True,
                )
            except Exception:
                pass  # Don't fail the submission if email fails
            return Response({"detail": "پیام شما با موفقیت ثبت شد."}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CollaborationView(APIView):
    def post(self, request):
        serializer = CollaborationSubmissionSerializer(data=request.data)
        if serializer.is_valid():
            obj = serializer.save()
            subject = f"[NextMinds] درخواست همکاری جدید از {obj.name} ({obj.organization})"
            message = (
                f"نام: {obj.name}\n"
                f"سازمان: {obj.organization}\n"
                f"ایمیل: {obj.email}\n"
                f"تلفن: {obj.phone}\n\n"
                f"شرح پروژه:\n{obj.message}"
            )
            try:
                send_mail(
                    subject,
                    message,
                    settings.DEFAULT_FROM_EMAIL,
                    [settings.COLLABORATION_RECIPIENT_EMAIL],
                    fail_silently=True,
                )
            except Exception:
                pass
            return Response({"detail": "درخواست همکاری شما با موفقیت ثبت شد."}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
