from django.contrib import admin
from django.urls import path

from albuns.views import api_albuns, resumo_albuns

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/albuns/", api_albuns),
    path("api/albuns/resumo/", resumo_albuns),
]
