import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import {
    Menu, X, Globe, User, LogOut,
    LayoutDashboard, ChevronRight
} from 'lucide-react';


export default function Navbar() {
    const { t } = useTranslation();
    const { language, toggleLanguage } = useLanguage();
    const { isAuthenticated, isAdmin, logout } = useAuth();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/', label: t('nav.home') },
        { href: '/#about', label: t('nav.about') },
        { href: '/#skills', label: t('nav.skills') },
        { href: '/#services', label: t('nav.services') },
        { href: '/#projects', label: t('nav.projects') },
        { href: '/#contact', label: t('nav.contact') },
    ];

    const handleNavClick = (href) => {
        setIsOpen(false);
        if (href.startsWith('/#')) {
            const element = document.querySelector(href.substring(1));
            element?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-surface/80 backdrop-blur-md border-white/5 py-3'
                : 'bg-transparent border-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-black tracking-tighter">
                        <span className="text-text">{t('hero.brand').substring(0, 5)}</span>
                        <span className="text-primary">{t('hero.brand').substring(5)}</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => {
                                    if (link.href.startsWith('/#')) {
                                        e.preventDefault();
                                        handleNavClick(link.href);
                                    }
                                }}
                                className="relative group text-sm font-medium text-text-muted hover:text-text transition-colors"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden lg:flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className="p-2 rounded-full hover:bg-white/5 transition-colors text-text-muted hover:text-text"
                        >
                            <Globe className="w-5 h-5" />
                        </button>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-3">
                                {isAdmin && (
                                    <Link to="/dashboard" className="btn-primary-sm">
                                        {t('nav.dashboard')}
                                    </Link>
                                )}
                                <button onClick={logout} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium"
                            >
                                {t('nav.login')}
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 text-text"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 top-[60px] z-40 bg-surface/95 backdrop-blur-xl lg:hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick(link.href);
                                    }}
                                    className="text-2xl font-bold py-4 border-b border-white/5 flex justify-between items-center group"
                                >
                                    {link.label}
                                    <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                </motion.a>
                            ))}
                            <div className="mt-8 flex gap-4">
                                {isAuthenticated ? (
                                    <div className="flex items-center gap-3">
                                        {isAdmin && (
                                            <Link to="/dashboard" className="btn-primary-sm">
                                                {t('nav.dashboard')}
                                            </Link>
                                        )}
                                        <button onClick={logout} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg">
                                            <LogOut className="w-5 h-5" />
                                        </button>
                                    </div>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium"
                                    >
                                        {t('nav.login')}
                                    </Link>
                                )}
                                <button onClick={toggleLanguage} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg">
                                    <Globe className="w-4 h-4" /> {language === 'en' ? 'العربية' : 'English'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}