from rest_framework import viewsets, status, generics
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from django_ratelimit.decorators import ratelimit
from django.utils.decorators import method_decorator

from .models import (
    Client, Service, Project, ProjectImage,
    Skill, ContactMethod, ContactMessage, SiteSettings
)
from .serializers import (
    ClientSerializer, ServiceSerializer,
    ProjectListSerializer, ProjectDetailSerializer, ProjectImageSerializer,
    SkillSerializer, ContactMethodSerializer,
    ContactMessageSerializer, ContactMessageCreateSerializer,
    SiteSettingsSerializer
)


# =====================
# Admin ViewSets (CRUD)
# =====================

class AdminClientViewSet(viewsets.ModelViewSet):
    """Admin CRUD for clients."""
    queryset = Client.objects.all()
    serializer_class = ClientSerializer
    permission_classes = [IsAdminUser]
    
    def get_queryset(self):
        # Exclude soft-deleted items for admin dashboard
        return Client.objects.all()
    
    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        """Restore a soft-deleted client."""
        client = self.get_object()
        client.restore()
        return Response({'status': 'restored'})


class AdminServiceViewSet(viewsets.ModelViewSet):
    """Admin CRUD for services."""
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [IsAdminUser]


class AdminProjectViewSet(viewsets.ModelViewSet):
    """Admin CRUD for projects."""
    queryset = Project.objects.all()
    permission_classes = [IsAdminUser]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return ProjectListSerializer
        return ProjectDetailSerializer
    
    def get_queryset(self):
        # Exclude soft-deleted items for dashboard (unless specifically requested, but for now just show active)
        return Project.objects.all()
    
    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        """Restore a soft-deleted project."""
        project = self.get_object()
        project.restore()
        return Response({'status': 'restored'})


class AdminProjectImageViewSet(viewsets.ModelViewSet):
    """Admin CRUD for project images."""
    queryset = ProjectImage.objects.all()
    serializer_class = ProjectImageSerializer
    permission_classes = [IsAdminUser]
    
    def get_queryset(self):
        project_id = self.request.query_params.get('project')
        if project_id:
            return self.queryset.filter(project_id=project_id)
        return self.queryset


class AdminSkillViewSet(viewsets.ModelViewSet):
    """Admin CRUD for skills."""
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    permission_classes = [IsAdminUser]


class AdminContactMethodViewSet(viewsets.ModelViewSet):
    """Admin CRUD for contact methods."""
    queryset = ContactMethod.objects.all()
    serializer_class = ContactMethodSerializer
    permission_classes = [IsAdminUser]


class AdminContactMessageViewSet(viewsets.ModelViewSet):
    """Admin view for contact messages."""
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'patch', 'delete']  # No creation from admin
    
    @action(detail=True, methods=['patch'])
    def mark_read(self, request, pk=None):
        """Mark a message as read."""
        message = self.get_object()
        message.mark_as_read()
        return Response(ContactMessageSerializer(message).data)
    
    @action(detail=False, methods=['get'])
    def unread(self, request):
        """Get only unread messages."""
        unread = self.queryset.filter(is_read=False)
        serializer = self.get_serializer(unread, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get message statistics."""
        total = self.queryset.count()
        unread = self.queryset.filter(is_read=False).count()
        return Response({
            'total': total,
            'unread': unread,
            'read': total - unread
        })


class AdminSiteSettingsView(generics.RetrieveUpdateAPIView):
    """Admin view for site settings."""
    serializer_class = SiteSettingsSerializer
    permission_classes = [IsAdminUser]
    
    def get_object(self):
        return SiteSettings.get_settings()


# =====================
# Public API Views
# =====================

class PublicProjectListView(generics.ListAPIView):
    """Public list of completed/featured projects."""
    serializer_class = ProjectListSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = Project.objects.filter(status__in=['completed', 'ongoing'])
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        return queryset


class PublicProjectDetailView(generics.RetrieveAPIView):
    """Public project detail."""
    queryset = Project.objects.filter(status__in=['completed', 'ongoing'])
    serializer_class = ProjectDetailSerializer
    permission_classes = [AllowAny]


class PublicServiceListView(generics.ListAPIView):
    """Public list of services."""
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]


class PublicSkillListView(generics.ListAPIView):
    """Public list of skills."""
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    permission_classes = [AllowAny]
    
    def list(self, request):
        """Group skills by category."""
        skills = self.get_queryset()
        grouped = {}
        for skill in skills:
            category = skill.category
            if category not in grouped:
                grouped[category] = {
                    'category': category,
                    'category_display': skill.get_category_display(),
                    'skills': []
                }
            grouped[category]['skills'].append(SkillSerializer(skill).data)
        return Response(list(grouped.values()))


class PublicContactMethodListView(generics.ListAPIView):
    """Public list of enabled contact methods."""
    queryset = ContactMethod.objects.filter(is_enabled=True)
    serializer_class = ContactMethodSerializer
    permission_classes = [AllowAny]


class PublicSiteSettingsView(generics.RetrieveAPIView):
    """Public site settings."""
    serializer_class = SiteSettingsSerializer
    permission_classes = [AllowAny]
    
    def get_object(self):
        return SiteSettings.get_settings()


@api_view(['POST'])
@permission_classes([AllowAny])
@ratelimit(key='ip', rate='5/m', block=True)
def contact_form_view(request):
    """
    Public contact form submission.
    Rate limited to 5 submissions per minute per IP.
    """
    serializer = ContactMessageCreateSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {'message': 'Thank you for your message. We will get back to you soon.'},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Dashboard stats
@api_view(['GET'])
@permission_classes([IsAdminUser])
def dashboard_stats(request):
    """Get dashboard statistics."""
    return Response({
        'total_projects': Project.objects.count(),
        'featured_projects': Project.objects.filter(is_featured=True).count(),
        'total_clients': Client.objects.count(),
        'unread_messages': ContactMessage.objects.filter(is_read=False).count(),
        'total_messages': ContactMessage.objects.count(),
        'total_services': Service.objects.count(),
    })
