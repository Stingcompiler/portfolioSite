import { createContext, useContext, useState, useEffect } from 'react';
import i18n from '@/i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => {
        return localStorage.getItem('language') || 'en';
    });

    const isRTL = language === 'ar';

    useEffect(() => {
        // Update i18n language
        i18n.changeLanguage(language);

        // Update document direction and language
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
        document.documentElement.lang = language;

        // Store preference
        localStorage.setItem('language', language);
    }, [language, isRTL]);

    const setLanguage = (lang) => {
        setLanguageState(lang);
    };

    const toggleLanguage = () => {
        setLanguageState(prev => prev === 'en' ? 'ar' : 'en');
    };

    // Helper to get localized field from API data
    const getLocalizedField = (obj, field) => {
        if (!obj) return '';
        const localizedKey = `${field}_${language}`;
        return obj[localizedKey] || obj[`${field}_en`] || obj[field] || '';
    };

    const value = {
        language,
        isRTL,
        setLanguage,
        toggleLanguage,
        getLocalizedField,
        t: (key) => i18n.t(key),
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
