import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { adminAPI } from '@/services/api';
import { Card, Button, Spinner } from '@/components/common';
import { Save, Mail, Phone, MessageCircle, Check, X } from 'lucide-react';

export default function Settings() {
    const { t } = useTranslation();
    const { language } = useLanguage();
    const [contactMethods, setContactMethods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const response = await adminAPI.getContactMethods();
            setContactMethods(response.data.results || response.data);
        } catch (error) {
            console.error('Failed to load settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleContactMethod = async (id, isEnabled) => {
        try {
            await adminAPI.updateContactMethod(id, { is_enabled: !isEnabled });
            setContactMethods(contactMethods.map(m =>
                m.id === id ? { ...m, is_enabled: !isEnabled } : m
            ));
        } catch (error) {
            console.error('Failed to update:', error);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'email': return Mail;
            case 'phone': return Phone;
            case 'whatsapp': return MessageCircle;
            default: return Mail;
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
            <div>
                <h1 className="text-2xl font-bold">{t('dashboard.menu.settings')}</h1>
                <p className="text-text-muted">
                    {language === 'ar' ? 'إدارة إعدادات الموقع وطرق التواصل' : 'Manage site settings and contact methods'}
                </p>
            </div>

            {/* Contact Methods */}
            <Card hover={false}>
                <h2 className="text-lg font-semibold mb-4">
                    {language === 'ar' ? 'طرق التواصل' : 'Contact Methods'}
                </h2>
                <p className="text-text-muted text-sm mb-6">
                    {language === 'ar'
                        ? 'تفعيل أو تعطيل طرق التواصل المعروضة في صفحة الاتصال'
                        : 'Enable or disable contact methods shown on the contact page'
                    }
                </p>

                <div className="space-y-4">
                    {contactMethods.map((method) => {
                        const Icon = getIcon(method.type);
                        return (
                            <div
                                key={method.id}
                                className="flex items-center justify-between p-4 rounded-xl bg-surface-light"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium capitalize">{method.type}</p>
                                        <p className="text-text-muted text-sm">{method.value}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toggleContactMethod(method.id, method.is_enabled)}
                                    className={`relative w-14 h-8 rounded-full transition-colors ${method.is_enabled ? 'bg-success' : 'bg-surface'
                                        }`}
                                >
                                    <motion.div
                                        animate={{ x: method.is_enabled ? 24 : 4 }}
                                        className="absolute top-1 w-6 h-6 rounded-full bg-white flex items-center justify-center"
                                    >
                                        {method.is_enabled ? (
                                            <Check className="w-4 h-4 text-success" />
                                        ) : (
                                            <X className="w-4 h-4 text-text-dim" />
                                        )}
                                    </motion.div>
                                </button>
                            </div>
                        );
                    })}
                </div>
            </Card>

            {/* Site Settings Placeholder */}
            <Card hover={false}>
                <h2 className="text-lg font-semibold mb-4">
                    {language === 'ar' ? 'إعدادات الموقع' : 'Site Settings'}
                </h2>
                <p className="text-text-muted text-center py-8">
                    {language === 'ar'
                        ? 'إعدادات إضافية قريباً...'
                        : 'Additional settings coming soon...'
                    }
                </p>
            </Card>
        </div>
    );
}
