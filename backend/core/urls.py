from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView
from django.http import JsonResponse


def health(request):
    return JsonResponse({'status': 'ok', 'service': 'task-manager-api'})


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', health),
    path('api/token/refresh', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/', include('accounts.urls')),
    path('api/', include('tasks.urls')),
]
