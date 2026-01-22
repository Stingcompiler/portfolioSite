from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

app_name = 'portfolio'

# Admin router for CRUD operations
admin_router = DefaultRouter()
admin_router.register(r'clients', views.AdminClientViewSet, basename='admin-client')
admin_router.register(r'services', views.AdminServiceViewSet, basename='admin-service')
admin_router.register(r'projects', views.AdminProjectViewSet, basename='admin-project')
admin_router.register(r'project-images', views.AdminProjectImageViewSet, basename='admin-project-image')
admin_router.register(r'skills', views.AdminSkillViewSet, basename='admin-skill')
admin_router.register(r'contact-methods', views.AdminContactMethodViewSet, basename='admin-contact-method')
admin_router.register(r'messages', views.AdminContactMessageViewSet, basename='admin-message')

urlpatterns = [
    # Admin endpoints
    path('admin/', include(admin_router.urls)),
    path('admin/settings/', views.AdminSiteSettingsView.as_view(), name='admin-settings'),
    path('admin/dashboard/', views.dashboard_stats, name='dashboard-stats'),
    
    # Public endpoints
    path('projects/', views.PublicProjectListView.as_view(), name='public-projects'),
    path('projects/<int:pk>/', views.PublicProjectDetailView.as_view(), name='public-project-detail'),
    path('services/', views.PublicServiceListView.as_view(), name='public-services'),
    path('skills/', views.PublicSkillListView.as_view(), name='public-skills'),
    path('contact-methods/', views.PublicContactMethodListView.as_view(), name='public-contact-methods'),
    path('site-settings/', views.PublicSiteSettingsView.as_view(), name='public-site-settings'),
    path('contact/', views.contact_form_view, name='contact-form'),
]
