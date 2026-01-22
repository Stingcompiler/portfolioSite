"""
URL configuration for Portfolio project.
"""
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # API endpoints
    path('api/auth/', include('core.urls')),
    path('api/', include('portfolio.urls')),
    
    # Serve React app for all other routes
    re_path(r'^(?!api/|admin/|static/|media/).*$', 
            TemplateView.as_view(template_name='index.html'), 
            name='react-app'),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
