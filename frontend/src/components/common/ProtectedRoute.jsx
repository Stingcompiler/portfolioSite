import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { LoadingScreen } from '@/components/common';

export default function ProtectedRoute({ children }) {
    const { isAuthenticated, isAdmin, loading, sessionExpired } = useAuth();
    const location = useLocation();

    if (loading) {
        return <LoadingScreen />;
    }

    if (sessionExpired) {
        return <Navigate to="/session-expired" replace />;
    }

    if (!isAuthenticated || !isAdmin) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}
