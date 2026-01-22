import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { adminAPI } from '@/services/api';
import { Card, Button, Spinner, Modal, Input, Textarea } from '@/components/common';
import { Plus, Edit2, Trash2, ExternalLink, Building2, Upload } from 'lucide-react';

export default function Clients() {
    const { t } = useTranslation();
    const { language, getLocalizedField } = useLanguage();
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [formData, setFormData] = useState({
        name_en: '',
        name_ar: '',
        description_en: '',
        description_ar: '',
        website: '',
        logo: null
    });

    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        try {
            const response = await adminAPI.getClients();
            setClients(response.data.results || response.data);
        } catch (error) {
            console.error('Failed to load clients:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm(t('common.confirm_delete'))) return;
        try {
            await adminAPI.deleteClient(id);
            setClients(clients.filter(c => c.id !== id));
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    };

    const handleEdit = (client) => {
        setEditingClient(client);
        setFormData({
            name_en: client.name_en || '',
            name_ar: client.name_ar || '',
            description_en: client.description_en || '',
            description_ar: client.description_ar || '',
            website: client.website || '',
            logo: null // Don't pre-fill file input
        });
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setEditingClient(null);
        setFormData({
            name_en: '',
            name_ar: '',
            description_en: '',
            description_ar: '',
            website: '',
            logo: null
        });
        setIsModalOpen(true);
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, logo: e.target.files[0] });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (key === 'logo') {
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
            if (editingClient) {
                response = await adminAPI.updateClient(editingClient.id, data);
                setClients(clients.map(c => c.id === editingClient.id ? response.data : c));
            } else {
                response = await adminAPI.createClient(data);
                setClients([response.data, ...clients]);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error('Failed to save client:', error);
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
                    <h1 className="text-2xl font-bold">{t('dashboard.menu.clients')}</h1>
                    <p className="text-text-muted">
                        {clients.length} {language === 'ar' ? 'عميل' : 'clients'}
                    </p>
                </div>
                <Button variant="primary" onClick={handleAddNew}>
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'عميل جديد' : 'New Client'}</span>
                </Button>
            </div>

            {/* Clients Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clients.map((client, index) => (
                    <motion.div
                        key={client.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card className="flex items-start gap-4">
                            {/* Logo */}
                            <div className="w-16 h-16 rounded-xl bg-surface-light flex items-center justify-center flex-shrink-0">
                                {client.logo ? (
                                    <img
                                        src={client.logo}
                                        alt={getLocalizedField(client, 'name')}
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                ) : (
                                    <Building2 className="w-8 h-8 text-text-dim" />
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold truncate">{getLocalizedField(client, 'name')}</h3>
                                {client.website && (
                                    <a
                                        href={client.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-primary hover:underline flex items-center gap-1"
                                    >
                                        <ExternalLink className="w-3 h-3" />
                                        <span className="truncate">{client.website}</span>
                                    </a>
                                )}
                                <p className="text-text-muted text-sm mt-2 line-clamp-2">
                                    {getLocalizedField(client, 'description') || 'No description'}
                                </p>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-1">
                                <button
                                    onClick={() => handleEdit(client)}
                                    className="p-2 rounded-lg hover:bg-surface-light transition-colors"
                                >
                                    <Edit2 className="w-4 h-4 text-text-muted" />
                                </button>
                                <button
                                    onClick={() => handleDelete(client.id)}
                                    className="p-2 rounded-lg hover:bg-error/10 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4 text-error" />
                                </button>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {clients.length === 0 && (
                <Card hover={false} className="text-center py-12">
                    <Building2 className="w-12 h-12 mx-auto mb-4 text-text-dim" />
                    <p className="text-text-muted">{t('common.no_results')}</p>
                </Card>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingClient
                    ? (language === 'ar' ? 'تعديل العميل' : 'Edit Client')
                    : (language === 'ar' ? 'إضافة عميل جديد' : 'Add New Client')
                }
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <Input
                            label="Name (English)"
                            value={formData.name_en}
                            onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                            required
                        />
                        <Input
                            label="Name (Arabic)"
                            value={formData.name_ar}
                            onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                            required
                            dir="rtl"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Textarea
                            label="Description (English)"
                            value={formData.description_en}
                            onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                        />
                        <Textarea
                            label="Description (Arabic)"
                            value={formData.description_ar}
                            onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                            dir="rtl"
                        />
                    </div>

                    <Input
                        label="Website URL"
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://example.com"
                    />

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-text-muted">Logo</label>
                        <div className="border border-border rounded-lg p-4 text-center cursor-pointer hover:bg-surface-light transition-colors relative">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                accept="image/*"
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <div className="flex flex-col items-center gap-2">
                                <Upload className="w-6 h-6 text-text-muted" />
                                <span className="text-sm text-text-muted">
                                    {formData.logo ? formData.logo.name : 'Click to upload logo'}
                                </span>
                            </div>
                        </div>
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
                            {language === 'ar' ? 'حفظ' : 'Save Client'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
