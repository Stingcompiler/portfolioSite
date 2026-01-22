from django.db import models
from core.models import TimeStampedModel, SoftDeleteModel


class Client(SoftDeleteModel):
    """
    Client/Company that the portfolio owner has worked with.
    """
    name_en = models.CharField(max_length=200)
    name_ar = models.CharField(max_length=200)
    logo = models.ImageField(upload_to='clients/', blank=True, null=True)
    website = models.URLField(blank=True)
    description_en = models.TextField(blank=True)
    description_ar = models.TextField(blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.name_en


class Service(TimeStampedModel):
    """
    Service offered by the portfolio owner.
    """
    title_en = models.CharField(max_length=200)
    title_ar = models.CharField(max_length=200)
    description_en = models.TextField()
    description_ar = models.TextField()
    icon = models.CharField(max_length=50, help_text="Lucide icon name (e.g., 'code', 'database')")
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order', '-created_at']
    
    def __str__(self):
        return self.title_en


class Project(SoftDeleteModel):
    """
    Portfolio project/work.
    """
    STATUS_CHOICES = [
        ('completed', 'Completed'),
        ('ongoing', 'Ongoing'),
        ('archived', 'Archived'),
    ]
    
    title_en = models.CharField(max_length=200)
    title_ar = models.CharField(max_length=200)
    description_en = models.TextField()
    description_ar = models.TextField()
    
    client = models.ForeignKey(
        Client, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='projects'
    )
    services = models.ManyToManyField(Service, related_name='projects', blank=True)
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='completed')
    featured_image = models.ImageField(upload_to='projects/', blank=True, null=True)
    demo_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    
    # SEO fields
    seo_title = models.CharField(max_length=70, blank=True)
    seo_description = models.CharField(max_length=160, blank=True)
    seo_keywords = models.CharField(max_length=200, blank=True)
    
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    completion_date = models.DateField(null=True, blank=True)
    
    class Meta:
        ordering = ['-is_featured', 'order', '-created_at']
    
    def __str__(self):
        return self.title_en


class ProjectImage(TimeStampedModel):
    """
    Additional images for a project.
    """
    project = models.ForeignKey(
        Project, 
        on_delete=models.CASCADE, 
        related_name='images'
    )
    image = models.ImageField(upload_to='projects/gallery/')
    caption_en = models.CharField(max_length=200, blank=True)
    caption_ar = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order', 'created_at']
    
    def __str__(self):
        return f"{self.project.title_en} - Image {self.order}"


class Skill(TimeStampedModel):
    """
    Technical skill.
    """
    CATEGORY_CHOICES = [
        ('frontend', 'Frontend'),
        ('backend', 'Backend'),
        ('auth', 'Authentication'),
        ('tools', 'Tools & Version Control'),
        ('os', 'Operating Systems'),
        ('other', 'Other'),
    ]
    
    name_en = models.CharField(max_length=100)
    name_ar = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    icon = models.CharField(max_length=50, blank=True, help_text="Lucide icon name")
    proficiency = models.PositiveIntegerField(
        default=80,
        help_text="Proficiency level 0-100"
    )
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['category', 'order', 'name_en']
    
    def __str__(self):
        return f"{self.name_en} ({self.category})"


class ContactMethod(TimeStampedModel):
    """
    Contact method (email, phone, WhatsApp, etc.)
    """
    TYPE_CHOICES = [
        ('email', 'Email'),
        ('phone', 'Phone'),
        ('whatsapp', 'WhatsApp'),
        ('telegram', 'Telegram'),
        ('linkedin', 'LinkedIn'),
        ('github', 'GitHub'),
        ('twitter', 'Twitter'),
    ]
    
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    value = models.CharField(max_length=200)
    label_en = models.CharField(max_length=100, blank=True)
    label_ar = models.CharField(max_length=100, blank=True)
    icon = models.CharField(max_length=50, blank=True, help_text="Lucide icon name")
    is_enabled = models.BooleanField(default=True)
    is_primary = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order', '-is_primary', 'type']
    
    def __str__(self):
        return f"{self.type}: {self.value}"


class ContactMessage(TimeStampedModel):
    """
    Message submitted through the contact form.
    """
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    read_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name} - {self.subject or 'No subject'}"
    
    def mark_as_read(self):
        if not self.is_read:
            from django.utils import timezone
            self.is_read = True
            self.read_at = timezone.now()
            self.save(update_fields=['is_read', 'read_at', 'updated_at'])


class SiteSettings(TimeStampedModel):
    """
    General site settings (singleton).
    """
    site_title_en = models.CharField(max_length=200, default="Portfolio")
    site_title_ar = models.CharField(max_length=200, default="البورتفوليو")
    
    owner_name_en = models.CharField(max_length=200, default="Musab")
    owner_name_ar = models.CharField(max_length=200, default="مصعب")
    
    role_en = models.CharField(max_length=200, default="Full-Stack Developer")
    role_ar = models.CharField(max_length=200, default="مطور فل ستاك")
    
    location_en = models.CharField(max_length=200, default="Khartoum, Sudan")
    location_ar = models.CharField(max_length=200, default="الخرطوم، السودان")
    
    about_en = models.TextField(blank=True)
    about_ar = models.TextField(blank=True)
    
    avatar = models.ImageField(upload_to='site/', blank=True, null=True)
    resume = models.FileField(upload_to='site/', blank=True, null=True)
    
    is_available = models.BooleanField(default=True)
    availability_hours = models.CharField(max_length=50, default="24 hours")
    
    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"
    
    def __str__(self):
        return "Site Settings"
    
    def save(self, *args, **kwargs):
        # Ensure only one instance exists
        self.pk = 1
        super().save(*args, **kwargs)
    
    @classmethod
    def get_settings(cls):
        obj, created = cls.objects.get_or_create(pk=1)
        return obj
