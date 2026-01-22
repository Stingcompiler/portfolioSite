import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { adminAPI } from '@/services/api';
import { Card, Button, Input, Textarea, Spinner, Badge } from '@/components/common';
import {
    Plus, Edit2, Trash2, Search, X, ExternalLink,
    Image as ImageIcon, Upload, Save, Eye
} from 'lucide-react';

export default function Projects() {
    const { t } = useTranslation();
    const { language, getLocalizedField } = useLanguage();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal State
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [formData, setFormData] = useState({
        title_en: '', title_ar: '',
        description_en: '', description_ar: '',
        status: 'ongoing',
        demo_url: '',
        github_url: '',
        featured: false,
        order: 0,
        featured_image: null // File object or URL string
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const response = await adminAPI.getProjects();
            setProjects(response.data.results || response.data);
        } catch (error) {
            console.error('Failed to load projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (project) => {
        setEditingProject(project);
        setFormData({
            title_en: project.title_en || '',
            title_ar: project.title_ar || '',
            description_en: project.description_en || '',
            description_ar: project.description_ar || '',
            status: project.status || 'ongoing',
            demo_url: project.demo_url || '',
            github_url: project.github_url || '',
            featured: project.featured || false,
            order: project.order || 0,
            featured_image: project.featured_image
        });
        setImagePreview(project.featured_image);
        setShowModal(true);
    };

    const handleAddNew = () => {
        setEditingProject(null);
        setFormData({
            title_en: '', title_ar: '',
            description_en: '', description_ar: '',
            status: 'ongoing',
            demo_url: '', github_url: '',
            featured: false, order: 0,
            featured_image: null
        });
        setImagePreview(null);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!confirm(t('common.confirm_delete'))) return;
        try {
            await adminAPI.deleteProject(id);
            setProjects(projects.filter(p => p.id !== id));
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, featured_image: file });
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        // Create FormData for file upload
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (key === 'featured_image') {
                if (formData[key] instanceof File) {
                    data.append(key, formData[key]);
                }
            } else {
                const value = formData[key];
                data.append(key, value !== null && value !== undefined ? value : '');
            }
        });

        try {
            let response;
            if (editingProject) {
                response = await adminAPI.updateProject(editingProject.id, data);
                setProjects(projects.map(p => p.id === editingProject.id ? response.data : p));
            } else {
                response = await adminAPI.createProject(data);
                setProjects([response.data, ...projects]);
            }
            setShowModal(false);
        } catch (error) {
            console.error('Failed to save project:', error.response?.data || error);
            alert('Failed to save project. Please check the form.');
        } finally {
            setSubmitting(false);
        }
    };

    const filteredProjects = projects.filter(p =>
        p.title_en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.title_ar?.includes(searchTerm)
    );

    const statusColors = {
        completed: 'success',
        ongoing: 'warning',
        archived: 'primary',
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">{t('dashboard.menu.projects')}</h1>
                    <p className="text-text-muted">
                        {projects.length} {language === 'ar' ? 'مشروع' : 'projects'}
                    </p>
                </div>
                <Button variant="primary" onClick={handleAddNew}>
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'مشروع جديد' : 'New Project'}</span>
                </Button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                    type="text"
                    placeholder={t('common.search')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input pl-10"
                />
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden">
                                {/* Image */}
                                <div className="h-48 -mx-6 -mt-6 mb-4 bg-gradient-to-br from-primary/20 to-accent/20 relative group">
                                    {project.featured_image ? (
                                        <img
                                            src={project.featured_image}
                                            alt={getLocalizedField(project, 'title')}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <ImageIcon className="w-12 h-12 text-text-dim" />
                                        </div>
                                    )}
                                    {/* Overlay Actions */}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <Button variant="secondary" size="sm" onClick={() => handleEdit(project)}>
                                            <Edit2 className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="sm" onClick={() => handleDelete(project.id)} className="text-white hover:text-error hover:bg-white/10">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <Badge
                                        variant={statusColors[project.status]}
                                        className="absolute top-3 right-3"
                                    >
                                        {t(`projects.status.${project.status}`)}
                                    </Badge>
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg mb-2">{getLocalizedField(project, 'title')}</h3>
                                    <p className="text-text-muted text-sm line-clamp-3 mb-4">
                                        {getLocalizedField(project, 'description')}
                                    </p>
                                </div>

                                {/* Footer */}
                                <div className="pt-4 border-t border-border-light flex justify-between items-center text-sm text-text-dim">
                                    <span>{project.featured ? '★ Featured' : ''}</span>
                                    <div className="flex gap-2">
                                        {project.demo_url && <a href={project.demo_url} target="_blank" rel="noreferrer"><ExternalLink className="w-4 h-4 hover:text-primary" /></a>}
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredProjects.length === 0 && (
                <Card hover={false} className="text-center py-12">
                    <p className="text-text-muted">{t('common.no_results')}</p>
                </Card>
            )}

            {/* Edit/Create Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-surface border border-border-light rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
                    >
                        {/* Modal Header */}
                        <div className="p-6 border-b border-border-light flex items-center justify-between bg-surface-light/50">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                {editingProject ? <Edit2 className="w-5 h-5 text-primary" /> : <Plus className="w-5 h-5 text-primary" />}
                                {editingProject
                                    ? (language === 'ar' ? 'تعديل المشروع' : 'Edit Project')
                                    : (language === 'ar' ? 'مشروع جديد' : 'New Project')
                                }
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 hover:bg-surface-light rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto custom-scrollbar">
                            <form id="project-form" onSubmit={handleSubmit} className="space-y-6">

                                {/* Bilingual Tabs/Section */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    {/* English Section */}
                                    <div className="space-y-4 p-4 rounded-xl bg-surface-light/30 border border-border-light">
                                        <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider">English Details</h3>
                                        <Input
                                            label="Title (EN)"
                                            value={formData.title_en}
                                            onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                                            required
                                        />
                                        <Textarea
                                            label="Description (EN)"
                                            value={formData.description_en}
                                            onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                                            rows={4}
                                            required
                                        />
                                    </div>

                                    {/* Arabic Section */}
                                    <div className="space-y-4 p-4 rounded-xl bg-surface-light/30 border border-border-light" dir="rtl">
                                        <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider text-left">Arabic Details</h3>
                                        <Input
                                            label="العنوان (AR)"
                                            value={formData.title_ar}
                                            onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                                            required
                                        />
                                        <Textarea
                                            label="الوصف (AR)"
                                            value={formData.description_ar}
                                            onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                                            rows={4}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Image Upload */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-text-muted">Featured Image</label>
                                    <div className="flex items-center gap-4">
                                        <div className="w-24 h-24 rounded-lg bg-surface-light border-2 border-dashed border-border flex items-center justify-center overflow-hidden relative">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <ImageIcon className="w-8 h-8 text-text-dim" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                className="block w-full text-sm text-text-muted
                          file:mr-4 file:py-2 file:px-4
                          file:rounded-full file:border-0
                          file:text-sm file:font-semibold
                          file:bg-primary/10 file:text-primary
                          hover:file:bg-primary/20 cursor-pointer"
                                            />
                                            <p className="text-xs text-text-dim mt-2">Recommended: 1200x800px or larger</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Meta Details */}
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-text-muted">Status</label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                            className="w-full rounded-lg bg-surface border border-border focus:border-primary focus:ring-1 focus:ring-primary px-4 py-2.5 transition-colors appearance-none"
                                        >
                                            <option value="ongoing">Ongoing</option>
                                            <option value="completed">Completed</option>
                                            <option value="archived">Archived</option>
                                        </select>
                                    </div>
                                    <Input
                                        type="number"
                                        label="Order"
                                        value={formData.order}
                                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                                    />
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="relative">
                                        <Input
                                            label="Demo URL"
                                            value={formData.demo_url}
                                            onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
                                            icon={ExternalLink}
                                        />
                                        {formData.demo_url && (
                                            <button
                                                type="button"
                                                onClick={() => window.open(formData.demo_url, '_blank')}
                                                className="absolute right-2 top-8 p-1.5 text-text-muted hover:text-primary transition-colors"
                                                title="Open Link"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                    <Input
                                        label="GitHub URL"
                                        value={formData.github_url}
                                        onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                                        icon={ExternalLink}
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="featured"
                                        checked={formData.featured}
                                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                        className="w-4 h-4 rounded border-border text-primary focus:ring-primary bg-surface"
                                    />
                                    <label htmlFor="featured" className="text-sm font-medium">Mark as Featured</label>
                                </div>
                            </form>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 border-t border-border-light bg-surface-light/50 flex justify-end gap-3">
                            <Button variant="ghost" onClick={() => setShowModal(false)}>
                                {t('common.cancel')}
                            </Button>
                            <Button
                                variant="primary"
                                form="project-form"
                                type="submit"
                                isLoading={submitting}
                                icon={Save}
                            >
                                {t('common.save')}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
