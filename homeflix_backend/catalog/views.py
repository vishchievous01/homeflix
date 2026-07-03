from rest_framework import viewsets
from .models import Title, Genre
from .serializers import TitleListSerializer, TitleDetailSerializer, GenreSerializer
from rest_framework.permissions import IsAuthenticated

class TitleViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Title.objects.all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return TitleDetailSerializer
        return TitleListSerializer

class GenreViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Genre.objects.all()
    serializer_class = GenreSerializer

from rest_framework import generics
from rest_framework.permissions import AllowAny
from .auth_serializers import SignupSerializer

class SignupView(generics.CreateAPIView):
    permission_classes = [AllowAny]
    serializer_class = SignupSerializer