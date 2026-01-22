import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { adminAPI } from '@/services/api';
import { Card, Button, Spinner, Modal, Input, Textarea } from '@/components/common';
import { Plus, Edit2, Trash2, Briefcase } from 'lucide-react';

export default function Services() {
    const { t } = useTranslation();
    const { language, getLocalizedField } = useLanguage();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [formData, setFormData] = useState({
        title_en: '',
        title_ar: '',
        description_en: '',
        description_ar: '',
        icon: 'code',
        order: 0
    });

    useEffect(() => {
        loadServices();
    }, []);

    const loadServices = async () => {
        try {
            const response = await adminAPI.getServices();
            setServices(response.data.results || response.data);
        } catch (error) {
            console.error('Failed to load services:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm(t('common.confirm_delete'))) return;
        try {
            await adminAPI.deleteService(id);
            setServices(services.filter(s => s.id !== id));
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData({
            title_en: service.title_en || '',
            title_ar: service.title_ar || '',
            description_en: service.description_en || '',
            description_ar: service.description_ar || '',
            icon: service.icon || 'code',
            order: service.order || 0
        });
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setEditingService(null);
        setFormData({
            title_en: '',
            title_ar: '',
            description_en: '',
            description_ar: '',
            icon: 'code',
            order: 0
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            let response;
            if (editingService) {
                response = await adminAPI.updateService(editingService.id, formData);
                setServices(services.map(s => s.id === editingService.id ? response.data : s));
            } else {
                response = await adminAPI.createService(formData);
                setServices([response.data, ...services]);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error('Failed to save service:', error);
        } finally {
            setIsSubmitting(false);
        }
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
                    <h1 className="text-2xl font-bold">{t('dashboard.menu.services')}</h1>
                    <p className="text-text-muted">
                        {services.length} {language === 'ar' ? 'خدمة' : 'services'}
                    </p>
                </div>
                <Button variant="primary" onClick={handleAddNew}>
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'خدمة جديدة' : 'New Service'}</span>
                </Button>
            </div>

            {/* Services List */}
            <Card hover={false} className="overflow-hidden p-0">
                <table className="w-full">
                    <thead className="bg-surface-light">
                        <tr>
                            <th className="text-left p-4 font-medium text-text-muted">
                                {language === 'ar' ? 'الخدمة' : 'Service'}
                            </th>
                            <th className="text-left p-4 font-medium text-text-muted hidden sm:table-cell">
                                {language === 'ar' ? 'الوصف' : 'Description'}
                            </th>
                            <th className="text-center p-4 font-medium text-text-muted w-24">
                                {language === 'ar' ? 'الترتيب' : 'Order'}
                            </th>
                            <th className="p-4 w-20"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-light">
                        {services.map((service, index) => (
                            <motion.tr
                                key={service.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.05 }}
                                className="hover:bg-surface-light/50"
                            >
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <Briefcase className="w-5 h-5 text-primary" />
                                        </div>
                                        <span className="font-medium">{getLocalizedField(service, 'title')}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-text-muted text-sm hidden sm:table-cell">
                                    <p className="line-clamp-1">{getLocalizedField(service, 'description')}</p>
                                </td>
                                <td className="p-4 text-center">
                                    <span className="text-text-muted">{service.order}</span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => handleEdit(service)}
                                            className="p-2 rounded-lg hover:bg-surface transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4 text-text-muted" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(service.id)}
                                            className="p-2 rounded-lg hover:bg-error/10 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4 text-error" />
                                        </button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>

                {services.length === 0 && (
                    <div className="text-center py-12">
                        <Briefcase className="w-12 h-12 mx-auto mb-4 text-text-dim" />
                        <p className="text-text-muted">{t('common.no_results')}</p>
                    </div>
                )}
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingService
                    ? (language === 'ar' ? 'تعديل الخدمة' : 'Edit Service')
                    : (language === 'ar' ? 'خدمة جديدة' : 'New Service')
                }
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <Input
                            label="Title (English)"
                            value={formData.title_en}
                            onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                            required
                        />
                        <Input
                            label="Title (Arabic)"
                            value={formData.title_ar}
                            onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                            required
                            dir="rtl"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Textarea
                            label="Description (English)"
                            value={formData.description_en}
                            onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                            required
                        />
                        <Textarea
                            label="Description (Arabic)"
                            value={formData.description_ar}
                            onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                            required
                            dir="rtl"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Icon Name (Lucide React)"
                            value={formData.icon}
                            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                            placeholder="e.g. code, layout, database"
                        />
                        <Input
                            type="number"
                            label="Order"
                            value={formData.order}
                            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setIsModalOpen(false)}
                        >
                            {language === 'ar' ? 'إلغاء' : 'Cancel'}
                        </Button>
                        <Button
                            type="submit"
                            isLoading={isSubmitting}
                        >
                            {language === 'ar' ? 'حفظ' : 'Save'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
