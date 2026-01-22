import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Button, Input } from '@/components/common';
import { Lock, User, AlertCircle, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function Login() {
    const { t } = useTranslation();
    const { login } = useAuth();
    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(credentials);
            navigate('/dashboard');
        } catch (err) {
            setError(t('auth.error') || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden animated-gradient px-4">
            {/* Background Orbs - Matches your Hero Style */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
                    transition={{ duration: 25, repeat: Infinity }}
                    className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]"
                />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-[440px] z-10"
            >
                <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary opacity-50" />

                    {/* Header */}
                    <div className="text-center mb-10">
                        <motion.div
                            variants={itemVariants}
                            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 rotate-3 hover:rotate-0 transition-transform duration-300"
                        >
                            <ShieldCheck className="w-10 h-10 text-white" />
                        </motion.div>
                        <motion.h1 variants={itemVariants} className="text-3xl font-bold tracking-tight mb-2">
                            {t('نظام الإدارة') || 'Secure Login'}
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-text-muted text-sm">
                            {t('أدخل بيانات الاعتماد الخاصة بك للوصول إلى لوحة التحكم') || 'أدخل بيانات الاعتماد الخاصة بك للوصول إلى لوحة التحكم'}
                        </motion.p>
                    </div>

                    {/* Error Message */}
                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-start gap-3 p-4 rounded-xl bg-error/10 border border-error/20 text-error mb-6"
                            >
                                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                                <span className="text-sm font-medium">{error}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div variants={itemVariants} className="space-y-2">
                            <label className="text-sm font-medium ml-1 text-text-muted">{t('auth.username')}</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                                <input
                                    type="text"
                                    value={credentials.username}
                                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                                    className="w-full bg-surface/50 border border-border group-hover:border-primary/50 focus:border-primary focus:bg-surface transition-all outline-none rounded-xl py-3 pl-12 pr-4"
                                    placeholder="Username"
                                    required
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-sm font-medium text-text-muted">{t('auth.password')}</label>
                                <button type="button" className="text-xs text-primary hover:underline transition-all">
                                    {t('  sssssنسيت كلمة المرور') || 'Forgot?'}
                                </button>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                    className="w-full bg-surface/50 border border-border group-hover:border-primary/50 focus:border-primary focus:bg-surface transition-all outline-none rounded-xl py-3 pl-12 pr-12"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-2">
                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                isLoading={loading}
                                className="w-full shadow-xl shadow-primary/20 py-4 text-base font-semibold"
                            >
                                {loading ? t('جاري تسجيل الدخول') : t('تسجيل الدخول')}
                            </Button>
                        </motion.div>
                    </form>

                    {/* Footer Actions */}
                    <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-border/50 text-center">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            {t('العودة إلى الموقع   ') || 'Back to Portfolio'}
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}