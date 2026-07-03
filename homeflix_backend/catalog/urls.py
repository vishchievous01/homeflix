from rest_framework.routers import DefaultRouter
from .views import TitleViewSet, GenreViewSet
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import SignupView

router = DefaultRouter()
router.register('titles', TitleViewSet)
router.register('genres', GenreViewSet)

urlpatterns = router.urls + [
    path('auth/signup/', SignupView.as_view(), name='signup'),
    path('auth/login/', TokenObtainPairView.as_view(), name='login'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='refresh'),
]