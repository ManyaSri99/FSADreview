/**
 * App.jsx — Root application with routing, layout, and protected routes
 *
 * Architecture:
 *  /                     → Redirect based on auth
 *  /login                → Login/Register page (public)
 *  /admin/...            → Admin-only protected routes
 *  /user/...             → User protected routes
 *  *                     → 404 Not Found
 */
import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import { AppProvider, useApp } from './context/AppContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

/* ── Page imports ─────────────────────────────────────── */
import LoginPage from './pages/LoginPage';
import NotFound from './pages/NotFound';

// Admin
import AdminDashboard from './pages/Admin/Dashboard';
import AdminServices from './pages/Admin/Services';
import AdminInfrastructure from './pages/Admin/Infrastructure';
import AdminAmenities from './pages/Admin/Amenities';
import AdminIssues from './pages/Admin/Issues';

// User
import UserServices from './pages/User/Services';
import UserInfra from './pages/User/Infrastructure';
import UserAmenities from './pages/User/Amenities';
import ReportIssue from './pages/User/ReportIssue';
import TrackIssues from './pages/User/TrackIssues';
import UserFeedback from './pages/User/Feedback';

/* ── Smart redirect from "/" ─────────────────────────── */
function RootRedirect() {
    const { currentUser } = useApp();
    if (!currentUser) return <Navigate to="/login" replace />;
    return <Navigate to={currentUser.role === 'admin' ? '/admin/dashboard' : '/user/services'} replace />;
}

/* ── Authenticated Layout (sidebar + navbar + content) ── */
function AuthLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-layout">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="main-content">
                <Navbar onMenuClick={() => setSidebarOpen(o => !o)} />
                <main className="page-container">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
}

/* ── Route definitions ───────────────────────────────── */
function AppRoutes() {
    return (
        <Routes>
            {/* Public */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<RootRedirect />} />

            {/* Admin routes */}
            <Route path="/admin/dashboard" element={
                <ProtectedRoute requiredRole="admin">
                    <AuthLayout><AdminDashboard /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/admin/services" element={
                <ProtectedRoute requiredRole="admin">
                    <AuthLayout><AdminServices /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/admin/infrastructure" element={
                <ProtectedRoute requiredRole="admin">
                    <AuthLayout><AdminInfrastructure /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/admin/amenities" element={
                <ProtectedRoute requiredRole="admin">
                    <AuthLayout><AdminAmenities /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/admin/issues" element={
                <ProtectedRoute requiredRole="admin">
                    <AuthLayout><AdminIssues /></AuthLayout>
                </ProtectedRoute>
            } />

            {/* User routes */}
            <Route path="/user/services" element={
                <ProtectedRoute>
                    <AuthLayout><UserServices /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/user/infra" element={
                <ProtectedRoute>
                    <AuthLayout><UserInfra /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/user/amenities" element={
                <ProtectedRoute>
                    <AuthLayout><UserAmenities /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/user/report-issue" element={
                <ProtectedRoute>
                    <AuthLayout><ReportIssue /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/user/track-issues" element={
                <ProtectedRoute>
                    <AuthLayout><TrackIssues /></AuthLayout>
                </ProtectedRoute>
            } />
            <Route path="/user/feedback" element={
                <ProtectedRoute>
                    <AuthLayout><UserFeedback /></AuthLayout>
                </ProtectedRoute>
            } />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

/* ── Root export with provider ───────────────────────── */
export default function App() {
    return (
        <AppProvider>
            <AppRoutes />
        </AppProvider>
    );
}
