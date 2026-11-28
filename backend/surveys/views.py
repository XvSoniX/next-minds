from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Survey, SurveyResponse
from .serializers import SurveySerializer, SurveyResponseSerializer


class SurveyListView(ListAPIView):
    serializer_class = SurveySerializer
    queryset = Survey.objects.filter(is_active=True)


class SurveyDetailView(RetrieveAPIView):
    serializer_class = SurveySerializer
    lookup_field = "slug"
    queryset = Survey.objects.filter(is_active=True)


class SurveyRespondView(APIView):
    def post(self, request, slug):
        try:
            survey = Survey.objects.get(slug=slug, is_active=True)
        except Survey.DoesNotExist:
            return Response({"detail": "نظرسنجی یافت نشد."}, status=status.HTTP_404_NOT_FOUND)

        serializer = SurveyResponseSerializer(data=request.data)
        if serializer.is_valid():
            ip = request.META.get("HTTP_X_FORWARDED_FOR", request.META.get("REMOTE_ADDR"))
            if ip and "," in ip:
                ip = ip.split(",")[0].strip()
            SurveyResponse.objects.create(
                survey=survey,
                data=serializer.validated_data["data"],
                ip_address=ip,
            )
            return Response({"detail": "پاسخ شما با موفقیت ثبت شد."}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
