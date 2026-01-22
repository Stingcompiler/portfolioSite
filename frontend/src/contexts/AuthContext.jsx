import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '@/services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sessionExpired, setSessionExpired] = useState(false);

    // Check authentication status on mount
    const checkAuth = useCallback(async () => {
        try {
            const response = await authAPI.me();
            setUser(response.data);
            setSessionExpired(false);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        checkAuth();

        // Listen for session expired events
        const handleSessionExpired = () => {
            setUser(null);
            setSessionExpired(true);
        };

        window.addEventListener('session-expired', handleSessionExpired);
        return () => {
            window.removeEventListener('session-expired', handleSessionExpired);
        };
    }, [checkAuth]);

    const login = async (credentials) => {
        const response = await authAPI.login(credentials);
        setUser(response.data.user);
        setSessionExpired(false);
        return response.data;
    };

    const logout = async () => {
        try {
            await authAPI.logout();
        } finally {
            setUser(null);
        }
    };

    const clearSessionExpired = () => {
        setSessionExpired(false);
    };

    const value = {
        user,
        loading,
        sessionExpired,
        isAuthenticated: !!user,
        isAdmin: user?.is_staff || false,
        login,
        logout,
        checkAuth,
        clearSessionExpired,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
