import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
    LayoutDashboard, FolderKanban, Users, Mail,
    Settings, Menu, X, LogOut, Globe, ChevronRight,
    Briefcase, Home
} from 'lucide-react';

export default function DashboardLayout() {
    const { t } = useTranslation();
    const { logout, user } = useAuth();
    const { language, toggleLanguage } = useLanguage();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    const menuItems = [
        { to: '/dashboard', icon: LayoutDashboard, label: t('dashboard.menu.overview'), end: true },
        { to: '/dashboard/projects', icon: FolderKanban, label: t('dashboard.menu.projects') },
        { to: '/dashboard/clients', icon: Users, label: t('dashboard.menu.clients') },
        { to: '/dashboard/messages', icon: Mail, label: t('dashboard.menu.messages') },
        { to: '/dashboard/services', icon: Briefcase, label: t('dashboard.menu.services') },
        { to: '/dashboard/settings', icon: Settings, label: t('dashboard.menu.settings') },
    ];

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar - Desktop */}
            <aside
                className={`hidden lg:flex flex-col transition-all duration-300 ${sidebarOpen ? 'w-72' : 'w-20'
                    } bg-[#0A0A0F] border-r border-white/5 relative overflow-hidden`}
            >
                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-full h-96 bg-primary/5 blur-[100px] pointer-events-none" />

                {/* Logo */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-white/5 relative z-10">
                    {sidebarOpen && (
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                                A
                            </div>
                            <span className="text-lg font-bold text-white tracking-tight">Dashboard</span>
                        </div>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-xl hover:bg-white/5 text-text-muted hover:text-white transition-all"
                    >
                        <ChevronRight
                            className={`w-4 h-4 transition-transform duration-300 ${sidebarOpen ? 'rotate-180' : ''}`}
                        />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2 relative z-10">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${isActive
                                    ? 'bg-primary text-white shadow-[0_0_20px_-5px_rgba(var(--primary-rgb),0.5)]'
                                    : 'text-text-muted hover:bg-white/5 hover:text-white'
                                }`
                            }
                        >
                            <item.icon className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && (
                                <span className="font-medium tracking-wide text-sm">{item.label}</span>
                            )}
                            {/* Active Indicator Line */}
                            {sidebarOpen && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full opacity-0 transition-opacity duration-300 [&.active]:opacity-100" />
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Actions */}
                <div className="p-4 border-t border-white/5 space-y-2 relative z-10">
                    <NavLink
                        to="/"
                        className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-text-muted hover:bg-white/5 hover:text-white transition-colors group"
                    >
                        <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                            <Globe className="w-4 h-4" />
                        </div>
                        {sidebarOpen && <span className="text-sm font-medium">View Live Site</span>}
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors group"
                    >
                        <div className="p-2 rounded-lg bg-red-500/10 group-hover:bg-red-500/20 transition-colors">
                            <LogOut className="w-4 h-4" />
                        </div>
                        {sidebarOpen && <span className="text-sm font-medium">{t('nav.logout')}</span>}
                    </button>
                </div>
            </aside>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="lg:hidden fixed inset-0 bg-black/50 z-40"
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 20 }}
                            className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-surface z-50 flex flex-col"
                        >
                            <div className="h-16 flex items-center justify-between px-4 border-b border-border-light">
                                <span className="text-xl font-bold gradient-text">Dashboard</span>
                                <button onClick={() => setMobileOpen(false)}>
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            <nav className="flex-1 p-4 space-y-2">
                                {menuItems.map((item) => (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        end={item.end}
                                        onClick={() => setMobileOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                                ? 'bg-primary text-white'
                                                : 'text-text-muted hover:bg-surface-light'
                                            }`
                                        }
                                    >
                                        <item.icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </NavLink>

                                ))}
                            </nav>
                            <div className="p-4 border-t border-border-light">
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-text-muted hover:bg-white/5 hover:text-white transition-colors group"
                                >
                                    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                                        <Globe className="w-4 h-4" />
                                    </div>
                                    {sidebarOpen && <span className="text-sm font-medium">View Live Site</span>}
                                </NavLink>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors group"
                                >
                                    <div className="p-2 rounded-lg bg-red-500/10 group-hover:bg-red-500/20 transition-colors">
                                        <LogOut className="w-4 h-4" />
                                    </div>
                                    {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Top Bar */}
                <header className="h-16 flex items-center justify-between px-4 lg:px-8 bg-surface border-b border-border-light">
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="lg:hidden p-2 rounded-lg hover:bg-surface-light"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <div className="flex items-center gap-4 ml-auto">
                        <div className="text-right">
                            <p className="font-medium">{user?.first_name || user?.username}</p>
                            <p className="text-xs text-text-muted">Admin</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <span className="text-white font-bold">
                                {(user?.first_name?.[0] || user?.username?.[0] || 'A').toUpperCase()}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 lg:p-8 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
