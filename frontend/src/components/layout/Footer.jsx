import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    const { t } = useTranslation();
    const { language } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-surface border-t border-border-light">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-bold gradient-text mb-4">{t('hero.brand')}</h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                            {t('footer.description')}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">{t('footer.quick_links')}</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="/#about" className="text-text-muted hover:text-primary text-sm transition-colors">
                                    {t('nav.about')}
                                </a>
                            </li>
                            <li>
                                <a href="/#projects" className="text-text-muted hover:text-primary text-sm transition-colors">
                                    {t('nav.projects')}
                                </a>
                            </li>
                            <li>
                                <a href="/#services" className="text-text-muted hover:text-primary text-sm transition-colors">
                                    {t('nav.services')}
                                </a>
                            </li>
                            <li>
                                <a href="/#contact" className="text-text-muted hover:text-primary text-sm transition-colors">
                                    {t('nav.contact')}
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-semibold mb-4">{t('footer.connect')}</h4>
                        <div className="flex gap-4">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a
                                href="mailto:contact@example.com"
                                className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <hr className="border-border-light my-8" />

                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-text-muted text-sm">
                        © {currentYear} {t('hero.brand')}. {t('footer.rights')}
                    </p>
                    <p className="text-text-muted text-sm flex items-center gap-1">
                        {t('footer.made_with')}
                        <Heart className="w-4 h-4 text-accent fill-accent" />
                        {t('footer.location')}
                    </p>
                </div>
            </div>
        </footer>
    );
}
