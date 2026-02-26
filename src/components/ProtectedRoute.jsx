/**
 * ProtectedRoute.jsx — Guards routes based on authentication and role
 */
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ProtectedRoute({ children, requiredRole }) {
    const { currentUser } = useApp();
    const location = useLocation();

    if (!currentUser) {
        // Not logged in → redirect to login, remember where they were going
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (requiredRole && currentUser.role !== requiredRole) {
        // Wrong role → redirect to their own dashboard
        const dest = currentUser.role === 'admin' ? '/admin/dashboard' : '/user/services';
        return <Navigate to={dest} replace />;
    }

    return children;
}
