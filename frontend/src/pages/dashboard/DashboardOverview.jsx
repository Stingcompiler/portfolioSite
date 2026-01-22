import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { adminAPI } from '@/services/api';
import { Card, Spinner } from '@/components/common';
import {
    FolderKanban, Users, Mail, Briefcase,
    TrendingUp, Clock, CheckCircle
} from 'lucide-react';

export default function DashboardOverview() {
    const { t } = useTranslation();
    const { language, getLocalizedField } = useLanguage();
    const [stats, setStats] = useState(null);
    const [recentMessages, setRecentMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            const [statsRes, messagesRes] = await Promise.all([
                adminAPI.getDashboardStats(),
                adminAPI.getMessages(),
            ]);
            setStats(statsRes.data);
            setRecentMessages((messagesRes.data.results || messagesRes.data).slice(0, 5));
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            label: t('dashboard.stats.projects'),
            value: stats?.total_projects || 0,
            icon: FolderKanban,
            color: 'from-blue-500 to-indigo-500',
            link: '/dashboard/projects',
        },
        {
            label: t('dashboard.stats.clients'),
            value: stats?.total_clients || 0,
            icon: Users,
            color: 'from-green-500 to-emerald-500',
            link: '/dashboard/clients',
        },
        {
            label: t('dashboard.stats.messages'),
            value: stats?.unread_messages || 0,
            icon: Mail,
            color: 'from-purple-500 to-pink-500',
            link: '/dashboard/messages',
        },
        {
            label: t('dashboard.stats.services'),
            value: stats?.total_services || 0,
            icon: Briefcase,
            color: 'from-orange-500 to-amber-500',
            link: '/dashboard/services',
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <div>
                <h1 className="text-3xl font-bold mb-2">{t('dashboard.welcome')} 👋</h1>
                <p className="text-text-muted">
                    {language === 'ar'
                        ? 'إليك نظرة عامة على بورتفوليوك'
                        : "Here's an overview of your portfolio"}
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link to={stat.link}>
                            <Card className="relative overflow-hidden group">
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-text-muted text-sm">{stat.label}</p>
                                        <p className="text-3xl font-bold mt-1">{stat.value}</p>
                                    </div>
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                                        <stat.icon className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Recent Messages */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">{t('dashboard.recent_messages')}</h2>
                    <Link to="/dashboard/messages" className="text-primary text-sm hover:underline">
                        {language === 'ar' ? 'عرض الكل' : 'View All'}
                    </Link>
                </div>

                <Card hover={false}>
                    {recentMessages.length === 0 ? (
                        <p className="text-text-muted text-center py-8">
                            {language === 'ar' ? 'لا توجد رسائل بعد' : 'No messages yet'}
                        </p>
                    ) : (
                        <div className="divide-y divide-border-light">
                            {recentMessages.map((message) => (
                                <div
                                    key={message.id}
                                    className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                                >
                                    <div className={`w-2 h-2 rounded-full mt-2 ${message.is_read ? 'bg-text-dim' : 'bg-primary'}`} />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium truncate">{message.name}</span>
                                            {!message.is_read && (
                                                <span className="px-2 py-0.5 text-xs rounded bg-primary/20 text-primary">
                                                    {language === 'ar' ? 'جديد' : 'New'}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-text-muted text-sm truncate">{message.subject || message.message}</p>
                                        <div className="flex items-center gap-2 text-xs text-text-dim mt-1">
                                            <Clock className="w-3 h-3" />
                                            <span>
                                                {new Date(message.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
