import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Sparkles, Download, MousePointer2 } from 'lucide-react';
import { Button } from '@/components/common';
import ResumePath from '@/assets/cv.pdf';

export default function Hero() {
    const { t } = useTranslation();
    const { language } = useLanguage();

    const scrollToSection = (id) => {
        const element = document.querySelector(id);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#030303] px-4 sm:px-6">

            {/* 1. Refined Background Layers */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Dot Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.15]"
                    style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
                />

                {/* Dynamic Orbs */}
                <motion.div
                    animate={{ y: [0, -40, 0], scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 -left-10 w-72 h-72 md:w-[32rem] md:h-[32rem] rounded-full bg-primary/20 blur-[120px]"
                />
                <motion.div
                    animate={{ y: [0, 40, 0], scale: [1.1, 1, 1.1], opacity: [0.1, 0.15, 0.1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-1/4 -right-10 w-72 h-72 md:w-[32rem] md:h-[32rem] rounded-full bg-blue-500/10 blur-[120px]"
                />
            </div>

            <div className="container mx-auto max-w-5xl text-center relative z-10 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Status Badge: Glassmorphism refined */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/10 mb-10 shadow-2xl"
                    >
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </div>
                        <span className="text-xs uppercase tracking-[0.2em] font-bold text-text/80">{t('hero.status')}</span>
                    </motion.div>

                    {/* Main Heading: Better weighting */}
                    <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
                        <span className="block text-text-muted/50 text-3xl sm:text-4xl md:text-5xl font-medium mb-2 tracking-tight">
                            {t('hero.greeting')}
                        </span>
                        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                            Musab
                            {/* Animated underline */}
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ delay: 0.8, duration: 1 }}
                                className="absolute -bottom-2 left-0 h-[4px] bg-gradient-to-r from-primary to-transparent rounded-full"
                            />
                        </span>
                    </h1>

                    {/* Role: Tag Style */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-3 mb-8"
                    >
                        <div className="h-px w-8 bg-primary/50" />
                        <p className="text-lg sm:text-xl font-light tracking-wide text-primary uppercase">
                            {language === 'ar'
                                ? 'مطور برمجيات متكامل'
                                : 'Full-Stack Software Engineer'
                            }
                        </p>
                        <div className="h-px w-8 bg-primary/50" />
                    </motion.div>

                    {/* Description: Wider line-height for readability */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed font-light"
                    >
                        {t('hero.description')}
                    </motion.p>

                    {/* CTA Buttons: Enhanced shadow work */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Button
                            variant="primary"
                            className="w-full sm:w-auto px-10 py-7 rounded-2xl group text-lg shadow-[0_0_40px_-10px_rgba(var(--primary-rgb),0.5)]"
                            onClick={() => scrollToSection('#contact')}
                        >
                            <span className="flex items-center gap-2">
                                {t('hero.cta_contact')}
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Button>

                        <button
                            onClick={() => window.open(ResumePath, '_blank')}
                            className="w-full sm:w-auto px-10 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-text font-medium"
                        >
                            <Download className="w-5 h-5 opacity-70" />
                            {language === 'ar' ? 'السيرة الذاتية' : 'Resume'}
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20 hidden md:block"
            >
                <div className="w-6 h-10 border-2 border-text rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-text rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}