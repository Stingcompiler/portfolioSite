import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { adminAPI } from '@/services/api';
import { Card, Button, Spinner } from '@/components/common';
import { Mail, Clock, CheckCircle, Trash2, ExternalLink, Phone } from 'lucide-react';

export default function Messages() {
    const { t } = useTranslation();
    const { language } = useLanguage();
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [filter, setFilter] = useState('all'); // all, unread, read

    useEffect(() => {
        loadMessages();
    }, []);

    const loadMessages = async () => {
        try {
            const response = await adminAPI.getMessages();
            setMessages(response.data.results || response.data);
        } catch (error) {
            console.error('Failed to load messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkRead = async (id) => {
        try {
            await adminAPI.markMessageRead(id);
            setMessages(messages.map(m =>
                m.id === id ? { ...m, is_read: true } : m
            ));
            if (selectedMessage?.id === id) {
                setSelectedMessage({ ...selectedMessage, is_read: true });
            }
        } catch (error) {
            console.error('Failed to mark as read:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm(t('common.confirm_delete'))) return;
        try {
            await adminAPI.deleteMessage(id);
            setMessages(messages.filter(m => m.id !== id));
            if (selectedMessage?.id === id) {
                setSelectedMessage(null);
            }
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    };

    const filteredMessages = messages.filter(m => {
        if (filter === 'unread') return !m.is_read;
        if (filter === 'read') return m.is_read;
        return true;
    });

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
                    <h1 className="text-2xl font-bold">{t('dashboard.menu.messages')}</h1>
                    <p className="text-text-muted">
                        {messages.filter(m => !m.is_read).length} {language === 'ar' ? 'رسائل غير مقروءة' : 'unread messages'}
                    </p>
                </div>
                <div className="flex gap-2">
                    {['all', 'unread', 'read'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f
                                    ? 'bg-primary text-white'
                                    : 'bg-surface hover:bg-surface-light text-text-muted'
                                }`}
                        >
                            {f === 'all'
                                ? (language === 'ar' ? 'الكل' : 'All')
                                : f === 'unread'
                                    ? (language === 'ar' ? 'غير مقروء' : 'Unread')
                                    : (language === 'ar' ? 'مقروء' : 'Read')
                            }
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-6">
                {/* Message List */}
                <Card hover={false} className="lg:col-span-2 p-0 overflow-hidden">
                    <div className="divide-y divide-border-light max-h-[600px] overflow-auto">
                        {filteredMessages.length === 0 ? (
                            <p className="text-text-muted text-center py-8">
                                {language === 'ar' ? 'لا توجد رسائل' : 'No messages'}
                            </p>
                        ) : (
                            filteredMessages.map((message) => (
                                <button
                                    key={message.id}
                                    onClick={() => {
                                        setSelectedMessage(message);
                                        if (!message.is_read) handleMarkRead(message.id);
                                    }}
                                    className={`w-full text-left p-4 transition-colors ${selectedMessage?.id === message.id
                                            ? 'bg-primary/10'
                                            : 'hover:bg-surface-light'
                                        }`}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${message.is_read ? 'bg-text-dim' : 'bg-primary'
                                            }`} />
                                        <div className="min-w-0">
                                            <p className={`font-medium truncate ${!message.is_read ? 'text-text' : 'text-text-muted'}`}>
                                                {message.name}
                                            </p>
                                            <p className="text-sm text-text-muted truncate">{message.subject || 'No subject'}</p>
                                            <p className="text-xs text-text-dim mt-1">
                                                {new Date(message.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </Card>

                {/* Message Detail */}
                <Card hover={false} className="lg:col-span-3">
                    {selectedMessage ? (
                        <div className="space-y-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">{selectedMessage.name}</h2>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-text-muted">
                                        <a href={`mailto:${selectedMessage.email}`} className="flex items-center gap-1 hover:text-primary">
                                            <Mail className="w-4 h-4" />
                                            {selectedMessage.email}
                                        </a>
                                        {selectedMessage.phone && (
                                            <a href={`tel:${selectedMessage.phone}`} className="flex items-center gap-1 hover:text-primary">
                                                <Phone className="w-4 h-4" />
                                                {selectedMessage.phone}
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    onClick={() => handleDelete(selectedMessage.id)}
                                    className="text-error"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </Button>
                            </div>

                            <hr className="border-border-light" />

                            {selectedMessage.subject && (
                                <div>
                                    <p className="text-sm text-text-muted mb-1">
                                        {language === 'ar' ? 'الموضوع' : 'Subject'}
                                    </p>
                                    <p className="font-medium">{selectedMessage.subject}</p>
                                </div>
                            )}

                            <div>
                                <p className="text-sm text-text-muted mb-1">
                                    {language === 'ar' ? 'الرسالة' : 'Message'}
                                </p>
                                <p className="text-text whitespace-pre-wrap">{selectedMessage.message}</p>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-text-dim">
                                <Clock className="w-4 h-4" />
                                <span>
                                    {new Date(selectedMessage.created_at).toLocaleString()}
                                </span>
                                {selectedMessage.is_read && (
                                    <>
                                        <span>•</span>
                                        <CheckCircle className="w-4 h-4 text-success" />
                                        <span>{language === 'ar' ? 'تمت القراءة' : 'Read'}</span>
                                    </>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <a
                                    href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || ''}`}
                                    className="btn btn-primary"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>{language === 'ar' ? 'رد عبر البريد' : 'Reply via Email'}</span>
                                </a>
                                {selectedMessage.phone && (
                                    <a
                                        href={`https://wa.me/${selectedMessage.phone.replace(/\D/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-secondary"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        <span>WhatsApp</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 text-text-muted">
                            <Mail className="w-12 h-12 mb-4 opacity-50" />
                            <p>{language === 'ar' ? 'اختر رسالة لعرضها' : 'Select a message to view'}</p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
