import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SectionHeader, Card } from '@/components/common';
import {
    Code2, Database, Shield, GitBranch,
    Monitor, Terminal, Palette, Server
} from 'lucide-react';

export default function Skills() {
    const { t } = useTranslation();

    const skillCategories = [
        {
            category: 'frontend',
            label: t('skills.frontend'),
            icon: Palette,
            color: 'from-blue-500 to-cyan-400',
            skills: [
                'HTML5', 'CSS3 / Tailwind', 'JavaScript', 'React', 'HTMX'
            ],
        },
        {
            category: 'backend',
            label: t('skills.backend'),
            icon: Server,
            color: 'from-green-500 to-emerald-400',
            skills: [
                'Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'SQLite'
            ],
        },
        {
            category: 'auth',
            label: t('skills.auth'),
            icon: Shield,
            color: 'from-purple-500 to-violet-400',
            skills: [
                'JWT Authentication', 'Session Auth', 'OAuth'
            ],
        },
        {
            category: 'tools',
            label: t('skills.tools'),
            icon: GitBranch,
            color: 'from-orange-500 to-amber-400',
            skills: [
                'Git', 'GitHub', 'VS Code', 'Postman'
            ],
        },
        {
            category: 'os',
            label: t('skills.os'),
            icon: Terminal,
            color: 'from-pink-500 to-rose-400',
            skills: [
                'Windows', 'Linux (Ubuntu)'
            ],
        },
    ];

    return (
        <section id="skills" className="section">
            <div className="container mx-auto">
                <SectionHeader
                    title={t('skills.title')}
                    subtitle={t('skills.subtitle')}
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <Card className="h-full hover:border-primary/50 transition-colors">
                                {/* Category Header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg shadow-black/5`}>
                                        <category.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold">{category.label}</h3>
                                </div>

                                {/* Skills List - Tag Layout */}
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skill}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                                        >
                                            <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-surface-light border border-border-light text-sm font-medium hover:bg-surface hover:border-primary/50 hover:text-primary transition-all cursor-default">
                                                {skill}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
