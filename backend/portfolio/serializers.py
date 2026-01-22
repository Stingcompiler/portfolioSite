from rest_framework import serializers
from .models import (
    Client, Service, Project, ProjectImage, 
    Skill, ContactMethod, ContactMessage, SiteSettings
)


class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = [
            'id', 'name_en', 'name_ar', 'logo', 'website',
            'description_en', 'description_ar', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            'id', 'title_en', 'title_ar', 'description_en', 'description_ar',
            'icon', 'is_featured', 'order', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectImage
        fields = ['id', 'image', 'caption_en', 'caption_ar', 'order']


class ProjectListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for project listings."""
    client_name_en = serializers.CharField(source='client.name_en', read_only=True)
    client_name_ar = serializers.CharField(source='client.name_ar', read_only=True)
    services = ServiceSerializer(many=True, read_only=True)
    
    class Meta:
        model = Project
        fields = [
            'id', 'title_en', 'title_ar', 'description_en', 'description_ar',
            'client', 'client_name_en', 'client_name_ar', 'services',
            'status','demo_url', 'featured_image', 'is_featured', 'completion_date'
        ]


class ProjectDetailSerializer(serializers.ModelSerializer):
    """Full serializer with images and services."""
    client = ClientSerializer(read_only=True)
    client_id = serializers.PrimaryKeyRelatedField(
        queryset=Client.objects.all(),
        source='client',
        write_only=True,
        required=False,
        allow_null=True
    )
    services = ServiceSerializer(many=True, read_only=True)
    service_ids = serializers.PrimaryKeyRelatedField(
        queryset=Service.objects.all(),
        source='services',
        write_only=True,
        many=True,
        required=False
    )
    images = ProjectImageSerializer(many=True, read_only=True)
    
    class Meta:
        model = Project
        fields = [
            'id', 'title_en', 'title_ar', 'description_en', 'description_ar',
            'client', 'client_id', 'services', 'service_ids', 'images',
            'status', 'featured_image', 'demo_url', 'github_url',
            'seo_title', 'seo_description', 'seo_keywords',
            'is_featured', 'order', 'completion_date',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class SkillSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    
    class Meta:
        model = Skill
        fields = [
            'id', 'name_en', 'name_ar', 'category', 'category_display',
            'icon', 'proficiency', 'order'
        ]


class ContactMethodSerializer(serializers.ModelSerializer):
    type_display = serializers.CharField(source='get_type_display', read_only=True)
    
    class Meta:
        model = ContactMethod
        fields = [
            'id', 'type', 'type_display', 'value', 'label_en', 'label_ar',
            'icon', 'is_enabled', 'is_primary', 'order'
        ]


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = [
            'id', 'name', 'email', 'phone', 'subject', 'message',
            'is_read', 'read_at', 'created_at'
        ]
        read_only_fields = ['is_read', 'read_at', 'created_at']


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    """Serializer for public contact form."""
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'subject', 'message']


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            'site_title_en', 'site_title_ar',
            'owner_name_en', 'owner_name_ar',
            'role_en', 'role_ar',
            'location_en', 'location_ar',
            'about_en', 'about_ar',
            'avatar', 'resume',
            'is_available', 'availability_hours'
        ]
