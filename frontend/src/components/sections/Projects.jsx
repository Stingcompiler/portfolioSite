import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { publicAPI } from '@/services/api';
import { SectionHeader, Card, Badge, Button, Spinner } from '@/components/common';
import { ExternalLink, Github, ArrowRight, CloudCog } from 'lucide-react';

export default function Projects() {
    const { t } = useTranslation();
    const { language, getLocalizedField } = useLanguage();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const response = await publicAPI.getProjects();
            setProjects(response.data.results || response.data || []);
        } catch (error) {
            console.error('Failed to load projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const displayedProjects = showAll ? projects : projects.slice(0, 6);

    const statusColors = {
        completed: 'success',
        ongoing: 'warning',
        archived: 'primary',
    };

    if (loading) {
        return (
            <section id="projects" className="section">
                <div className="container mx-auto text-center">
                    <Spinner size="lg" />
                </div>
            </section>
        );
    }

    console.log(projects);

    return (
        <section id="projects" className="section">
            <div className="container mx-auto">
                <SectionHeader
                    title={t('projects.title')}
                    subtitle={t('projects.subtitle')}
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full group overflow-hidden">
                                {/* Image */}
                                <div className="relative h-48 -mx-6 -mt-6 mb-5 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                                    {project.featured_image ? (
                                        <img
                                            src={project.featured_image}
                                            alt={getLocalizedField(project, 'title')}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <span className="text-6xl font-bold text-primary/30">
                                                {(language === 'ar' ? project.title_ar : project.title_en)?.[0] || 'P'}
                                            </span>
                                        </div>
                                    )}

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0
                                     bg-black/60 opacity-0 group-hover:opacity-100 
                                     transition-opacity flex items-center justify-center
                                      gap-4 backdrop-blur-sm">
                                        {project.demo_url && (
                                            <Button
                                                href={project.demo_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                variant="primary"
                                                size="sm"
                                                icon={ExternalLink}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    window.open(project.demo_url, '_blank');
                                                }}
                                            >
                                                Live
                                            </Button>
                                        )}
                                        {project.github_url && (
                                            <Button
                                                href={project.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                variant="secondary"
                                                size="sm"
                                                icon={Github}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    window.open(project.github_url, '_blank');
                                                }}
                                            >
                                                Code
                                            </Button>
                                        )}
                                    </div>
                                </div>

                                {/* Status Badge */}
                                <Badge variant={statusColors[project.status] || 'primary'}>
                                    {t(`projects.status.${project.status}`)}
                                </Badge>

                                {/* Content */}
                                <h3 className="text-xl font-semibold mt-3 mb-2">
                                    {getLocalizedField(project, 'title')}
                                </h3>
                                <p className="text-text-muted text-sm line-clamp-2 mb-4">
                                    {getLocalizedField(project, 'description')}
                                </p>

                                {/* Services Tags */}
                                {project.services && project.services.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {project.services.slice(0, 3).map((service, i) => (
                                            <span
                                                key={i}
                                                className="px-2 py-1 text-xs rounded bg-surface-light text-text-muted"
                                            >
                                                {getLocalizedField(service, 'title')}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                {projects.length > 6 && !showAll && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mt-10"
                    >
                        <Button
                            variant="secondary"
                            icon={ArrowRight}
                            iconPosition="right"
                            onClick={() => setShowAll(true)}
                        >
                            {t('projects.view_all')}
                        </Button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
