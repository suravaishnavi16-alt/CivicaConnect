from django.urls import path
from .views import QueryAPI

urlpatterns = [
    path('query/', QueryAPI.as_view(), name='query_api'),
]