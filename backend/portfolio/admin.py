from django.contrib import admin
from .models import (
    Client, Service, Project, ProjectImage,
    Skill, ContactMethod, ContactMessage, SiteSettings
)


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ['name_en', 'name_ar', 'website', 'is_deleted', 'created_at']
    list_filter = ['is_deleted', 'created_at']
    search_fields = ['name_en', 'name_ar']


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'title_ar', 'icon', 'is_featured', 'order']
    list_filter = ['is_featured']
    list_editable = ['order', 'is_featured']
    search_fields = ['title_en', 'title_ar']


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'client', 'status', 'is_featured', 'order', 'created_at']
    list_filter = ['status', 'is_featured', 'is_deleted', 'client']
    list_editable = ['status', 'is_featured', 'order']
    search_fields = ['title_en', 'title_ar', 'description_en']
    filter_horizontal = ['services']
    inlines = [ProjectImageInline]


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ['name_en', 'category', 'proficiency', 'order']
    list_filter = ['category']
    list_editable = ['order', 'proficiency']
    search_fields = ['name_en', 'name_ar']


@admin.register(ContactMethod)
class ContactMethodAdmin(admin.ModelAdmin):
    list_display = ['type', 'value', 'is_enabled', 'is_primary', 'order']
    list_filter = ['type', 'is_enabled', 'is_primary']
    list_editable = ['is_enabled', 'is_primary', 'order']


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'is_read', 'created_at']
    list_filter = ['is_read', 'created_at']
    search_fields = ['name', 'email', 'subject', 'message']
    readonly_fields = ['created_at', 'read_at']
    
    actions = ['mark_as_read', 'mark_as_unread']
    
    def mark_as_read(self, request, queryset):
        for message in queryset:
            message.mark_as_read()
    mark_as_read.short_description = "Mark selected messages as read"
    
    def mark_as_unread(self, request, queryset):
        queryset.update(is_read=False, read_at=None)
    mark_as_unread.short_description = "Mark selected messages as unread"


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = [
        ('Site Info', {
            'fields': ['site_title_en', 'site_title_ar']
        }),
        ('Owner Info', {
            'fields': ['owner_name_en', 'owner_name_ar', 'role_en', 'role_ar', 
                      'location_en', 'location_ar', 'avatar']
        }),
        ('About', {
            'fields': ['about_en', 'about_ar']
        }),
        ('Availability', {
            'fields': ['is_available', 'availability_hours', 'resume']
        }),
    ]
    
    def has_add_permission(self, request):
        # Only allow one instance
        return not SiteSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        return False
