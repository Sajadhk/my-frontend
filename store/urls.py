from django.urls import path
from . import views  # ← این خط خیلی مهمه!

urlpatterns = [
    path('', views.api_root, name='api-root'),
]