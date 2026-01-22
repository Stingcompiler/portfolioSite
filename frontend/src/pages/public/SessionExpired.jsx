import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Clock, LogIn } from 'lucide-react';

export default function SessionExpired() {
    const { t } = useTranslation();
    const { clearSessionExpired } = useAuth();
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    clearSessionExpired();
                    navigate('/login');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [navigate, clearSessionExpired]);

    const handleLoginNow = () => {
        clearSessionExpired();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center max-w-md mx-4"
            >
                {/* Icon */}
                <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-full bg-warning/20 flex items-center justify-center"
                >
                    <Clock className="w-12 h-12 text-warning" />
                </motion.div>

                {/* Message */}
                <h1 className="text-3xl font-bold mb-4">{t('auth.session_expired')}</h1>
                <p className="text-text-muted mb-8">
                    {t('auth.session_expired_message')} <span className="text-primary font-bold">{countdown}</span> {t('auth.seconds')}
                </p>

                {/* Countdown Circle */}
                <div className="relative w-20 h-20 mx-auto mb-8">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle
                            cx="40"
                            cy="40"
                            r="36"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            className="text-surface-light"
                        />
                        <motion.circle
                            cx="40"
                            cy="40"
                            r="36"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            className="text-primary"
                            initial={{ pathLength: 1 }}
                            animate={{ pathLength: 0 }}
                            transition={{ duration: 5, ease: 'linear' }}
                            style={{
                                strokeDasharray: '226.2',
                            }}
                        />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                        {countdown}
                    </span>
                </div>

                {/* Login Button */}
                <button
                    onClick={handleLoginNow}
                    className="btn btn-primary"
                >
                    <LogIn className="w-5 h-5" />
                    <span>Login Now</span>
                </button>
            </motion.div>
        </div>
    );
}
