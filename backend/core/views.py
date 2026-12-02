from rest_framework.response import Response
from rest_framework.views import APIView
from .models import SiteConfig
from .serializers import SiteConfigSerializer


class SiteConfigDetailView(APIView):
    def get(self, request):
        config = SiteConfig.load()
        serializer = SiteConfigSerializer(config)
        return Response(serializer.data)
