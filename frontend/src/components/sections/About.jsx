import { motion } from 'framer-motion';
import { useTranslation, Trans } from 'react-i18next';
import { MapPin, Clock, Briefcase, CheckCircle } from 'lucide-react';
import { SectionHeader, Badge } from '@/components/common';
import port from '../../assets/port.png';
export default function About() {
    const { t } = useTranslation();

    const highlights = [
        { icon: MapPin, label: t('about.location'), value: t('about.highlights.location'), color: 'text-blue-400' },
        { icon: Briefcase, label: t('about.status'), value: t('about.highlights.status'), color: 'text-emerald-400' },
        { icon: Clock, label: t('about.availability'), value: t('about.highlights.availability'), color: 'text-amber-400' },
    ];

    return (
        <section id="about" className="py-24 lg:py-32 bg-[#050505] relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 max-w-7xl">
                <SectionHeader title={t('about.title')} subtitle="A glimpse into my journey" />

                <div className="grid lg:grid-cols-12 gap-16 items-center mt-16">
                    {/* Image / Avatar Side (Span 5) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 relative group"
                    >
                        <div className="relative w-full aspect-square max-w-[400px] mx-auto">
                            {/* Multi-layered Ring */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary via-accent to-secondary animate-pulse opacity-20 blur-xl group-hover:opacity-40 transition-opacity" />
                            <div className="absolute inset-0 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl overflow-hidden shadow-2xl">
                                {/* The Placeholder/Image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-transparent to-black/60">
                                    <span className="text-[12rem] font-black text-white/5 select-none">M</span>
                                    <div className="absolute bottom-1 left-0 right-0 text-center">

                                        <img src={port} className="w-full mt-2 h-full object-cover rounded-3xl" alt="port" />
                                        <p className="text-primary font-mono text-sm tracking-widest uppercase">{t('about.image_caption')}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats Card */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -right-6 -bottom-6 p-6 rounded-2xl bg-surface border border-white/10 shadow-2xl backdrop-blur-md hidden md:block"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                                        <CheckCircle className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">10+</p>
                                        <p className="text-xs text-text-muted uppercase tracking-tighter">{t('about.stats.projects_done')}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Content Side (Span 7) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-7 space-y-8"
                    >
                        <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                            <Trans i18nKey="about.headline" components={{ 1: <span className="text-primary" /> }} />
                        </h3>

                        <p className="text-lg text-text-muted leading-relaxed font-light">
                            {t('about.description')}
                        </p>

                        {/* Highlights: Reimagined as "Pills" */}
                        <div className="flex flex-wrap gap-4">
                            {highlights.map((item, index) => (
                                <div key={index} className="flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:border-primary/30 transition-colors">
                                    <item.icon className={`w-5 h-5 ${item.color}`} />
                                    <span className="text-sm font-medium">{item.value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Stats: Minimalist & Bold */}
                        <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/5">
                            {[
                                { label: t('about.stats.exp'), val: '2+' },
                                { label: t('about.stats.clients'), val: '05+' },
                                { label: t('about.stats.speed'), val: '100%' }
                            ].map((stat, i) => (
                                <div key={i}>
                                    <p className="text-3xl md:text-4xl font-black text-white">{stat.val}</p>
                                    <p className="text-xs uppercase tracking-[0.2em] text-text-muted mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}