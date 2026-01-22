import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { publicAPI } from '@/services/api';
import { SectionHeader, Button, Input, Textarea } from '@/components/common';
import { Mail, Phone, MessageCircle, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
    const { t } = useTranslation();
    const { language } = useLanguage();
    const [contactMethods, setContactMethods] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadContactMethods();
    }, []);

    const loadContactMethods = async () => {
        try {
            const response = await publicAPI.getContactMethods();
            setContactMethods(response.data.results || response.data || []);
        } catch (error) {
            console.error('Failed to load contact methods:', error);
            // Use defaults
            setContactMethods([
                { type: 'email', value: 'contact@example.com', is_enabled: true },
                { type: 'whatsapp', value: '+249123456789', is_enabled: true },
            ]);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await publicAPI.submitContact(formData);
            setStatus({ type: 'success', message: t('contact.success') });
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.response?.data?.error || t('contact.error')
            });
        } finally {
            setLoading(false);
        }
    };

    const getContactIcon = (type) => {
        switch (type) {
            case 'email': return Mail;
            case 'phone': return Phone;
            case 'whatsapp': return MessageCircle;
            default: return Mail;
        }
    };

    const getContactLink = (method) => {
        switch (method.type) {
            case 'email': return `mailto:${method.value}`;
            case 'phone': return `tel:${method.value}`;
            case 'whatsapp': return `https://wa.me/${method.value.replace(/\D/g, '')}`;
            default: return '#';
        }
    };

    return (
        <section id="contact" className="section bg-surface">
            <div className="container mx-auto">
                <SectionHeader
                    title={t('contact.title')}
                    subtitle={t('contact.subtitle')}
                />

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <Input
                                    name="name"
                                    placeholder={t('contact.name')}
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder={t('contact.email')}
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid sm:grid-cols-2 gap-5">
                                <Input
                                    name="phone"
                                    placeholder={t('contact.phone')}
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                                <Input
                                    name="subject"
                                    placeholder={t('contact.subject')}
                                    value={formData.subject}
                                    onChange={handleChange}
                                />
                            </div>
                            <Textarea
                                name="message"
                                placeholder={t('contact.message')}
                                value={formData.message}
                                onChange={handleChange}
                                rows={5}
                                required
                            />

                            {/* Status Message */}
                            {status.message && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex items-center gap-2 p-4 rounded-lg ${status.type === 'success'
                                        ? 'bg-success/20 text-success'
                                        : 'bg-error/20 text-error'
                                        }`}
                                >
                                    {status.type === 'success' ? (
                                        <CheckCircle className="w-5 h-5" />
                                    ) : (
                                        <AlertCircle className="w-5 h-5" />
                                    )}
                                    <span>{status.message}</span>
                                </motion.div>
                            )}

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                icon={Send}
                                isLoading={loading}
                                className="w-full sm:w-auto"
                            >
                                {loading ? t('contact.sending') : t('contact.send')}
                            </Button>
                        </form>
                    </motion.div>

                    {/* Contact Methods */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-xl font-semibold mb-6">
                            {t('contact.or_contact')}
                        </h3>

                        <div className="space-y-4">
                            {contactMethods
                                .filter(m => m.is_enabled)
                                .map((method, index) => {
                                    const Icon = getContactIcon(method.type);
                                    return (
                                        <motion.a
                                            key={method.id || index}
                                            href={getContactLink(method)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-center gap-4 p-5 rounded-xl bg-background border border-border-light hover:border-primary transition-all group"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-text-muted capitalize">
                                                    {method.type}
                                                </p>
                                                <p className="font-medium">
                                                    {method.value}
                                                </p>
                                            </div>
                                        </motion.a>
                                    );
                                })}
                        </div>

                        {/* Map or Additional Info */}
                        <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border-light mt-8">
                            <h4 className="font-semibold mb-2">
                                {t('contact.location_title')}
                            </h4>
                            <p className="text-text-muted">
                                {t('contact.location_value')}
                            </p>
                            <p className="text-sm text-text-dim mt-2">
                                {t('contact.remote_availability')}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
