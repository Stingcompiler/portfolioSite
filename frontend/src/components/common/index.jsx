import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled = false,
    icon: Icon,
    iconPosition = 'left',
    className = '',
    ...props
}) {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        accent: 'btn-accent',
        ghost: 'bg-transparent hover:bg-surface-light text-text-muted hover:text-text',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-5 py-2.5',
        lg: 'px-8 py-3 text-lg',
    };

    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            className={`btn ${variants[variant]} ${sizes[size]} ${className} ${disabled || isLoading ? 'opacity-60 cursor-not-allowed' : ''
                }`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{children}</span>
                </>
            ) : (
                <>
                    {Icon && iconPosition === 'left' && <Icon className="w-4 h-4" />}
                    <span>{children}</span>
                    {Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
                </>
            )}
        </motion.button>
    );
}

export function Input({
    label,
    error,
    className = '',
    ...props
}) {
    return (
        <div className="space-y-1">
            {label && (
                <label className="block text-sm font-medium text-text-muted">
                    {label}
                </label>
            )}
            <input
                className={`input ${error ? 'border-error' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="text-sm text-error">{error}</p>
            )}
        </div>
    );
}

export function Textarea({
    label,
    error,
    className = '',
    rows = 4,
    ...props
}) {
    return (
        <div className="space-y-1">
            {label && (
                <label className="block text-sm font-medium text-text-muted">
                    {label}
                </label>
            )}
            <textarea
                rows={rows}
                className={`input resize-none ${error ? 'border-error' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="text-sm text-error">{error}</p>
            )}
        </div>
    );
}

export function Card({ children, className = '', hover = true, ...props }) {
    return (
        <motion.div
            whileHover={hover ? { y: -4 } : undefined}
            className={`card ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function Badge({ children, variant = 'primary', className = '' }) {
    const variants = {
        primary: 'badge-primary',
        success: 'badge-success',
        warning: 'badge-warning',
    };

    return (
        <span className={`badge ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
}

export function Spinner({ size = 'md', className = '' }) {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    return (
        <Loader2 className={`${sizes[size]} animate-spin text-primary ${className}`} />
    );
}

export function LoadingScreen({ message = 'Loading...' }) {
    return (
        <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
            <div className="text-center">
                <Spinner size="lg" className="mx-auto mb-4" />
                <p className="text-text-muted">{message}</p>
            </div>
        </div>
    );
}

// ... existing exports
export function SectionHeader({ title, subtitle, className = '' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-center mb-12 ${className}`}
        >
            <h2 className="section-title gradient-text">{title}</h2>
            {subtitle && <p className="section-subtitle mt-2">{subtitle}</p>}
        </motion.div>
    );
}

export * from './Modal';
