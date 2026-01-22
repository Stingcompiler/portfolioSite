import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { SectionHeader, Card } from '@/components/common';
import {
    GraduationCap, Globe, Calendar, Package,
    BookOpen, User, ArrowRight
} from 'lucide-react';

export default function Services() {
    const { t } = useTranslation();
    const { language } = useLanguage();

    const services = [
        {
            icon: GraduationCap,
            title_en: 'Educational Systems',
            title_ar: 'الأنظمة التعليمية',
            description_en: 'Complete school management systems with student tracking, grading, and payment processing.',
            description_ar: 'أنظمة إدارة مدرسية متكاملة مع تتبع الطلاب والدرجات ومعالجة الدفع.',
            color: 'from-blue-500 to-indigo-500',
        },
        {
            icon: Globe,
            title_en: 'Landing Pages',
            title_ar: 'صفحات الهبوط',
            description_en: 'Beautiful, responsive landing pages that convert visitors into customers.',
            description_ar: 'صفحات هبوط جميلة ومتجاوبة تحول الزوار إلى عملاء.',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: Calendar,
            title_en: 'Booking Applications',
            title_ar: 'تطبيقات الحجز',
            description_en: 'Online booking and scheduling systems for appointments and reservations.',
            description_ar: 'أنظمة الحجز والجدولة عبر الإنترنت للمواعيد والحجوزات.',
            color: 'from-green-500 to-emerald-500',
        },
        {
            icon: Package,
            title_en: 'Inventory Management',
            title_ar: 'إدارة المخزون',
            description_en: 'Track inventory, manage stock levels, and streamline your supply chain.',
            description_ar: 'تتبع المخزون وإدارة مستويات المخزون وتبسيط سلسلة التوريد.',
            color: 'from-orange-500 to-amber-500',
        },
        {
            icon: BookOpen,
            title_en: 'Bookshop Management',
            title_ar: 'إدارة المكتبات',
            description_en: 'Complete bookshop systems with sales, inventory, and customer management.',
            description_ar: 'أنظمة مكتبات متكاملة مع المبيعات والمخزون وإدارة العملاء.',
            color: 'from-cyan-500 to-blue-500',
        },
        {
            icon: User,
            title_en: 'Personal Portfolios',
            title_ar: 'المحافظ الشخصية',
            description_en: 'Stunning portfolio websites to showcase your work and attract clients.',
            description_ar: 'مواقع محفظة مذهلة لعرض أعمالك وجذب العملاء.',
            color: 'from-pink-500 to-rose-500',
        },
    ];

    return (
        <section id="services" className="section bg-surface">
            <div className="container mx-auto">
                <SectionHeader
                    title={t('services.title')}
                    subtitle={t('services.subtitle')}
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title_en}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full group cursor-pointer">
                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                                    <service.icon className="w-7 h-7 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-semibold mb-3">
                                    {language === 'ar' ? service.title_ar : service.title_en}
                                </h3>
                                <p className="text-text-muted leading-relaxed mb-4">
                                    {language === 'ar' ? service.description_ar : service.description_en}
                                </p>

                                {/* Arrow */}
                                <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-sm font-medium">
                                        {language === 'ar' ? 'اعرف المزيد' : 'Learn More'}
                                    </span>
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
