/**
 * Navbar.jsx — Top navigation bar with theme toggle & user avatar
 */
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, Bell, Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Map path segments → human-readable titles
const PAGE_TITLES = {
    dashboard: { title: 'Dashboard', sub: 'Overview & statistics' },
    services: { title: 'Public Services', sub: 'Manage city services' },
    infrastructure: { title: 'Infrastructure', sub: 'Roads, water & electricity' },
    amenities: { title: 'Amenities', sub: 'Parks, malls & libraries' },
    issues: { title: 'Issue Reports', sub: 'Citizen-reported problems' },
    'user-services': { title: 'City Services', sub: 'Browse available services' },
    'report-issue': { title: 'Report an Issue', sub: 'Submit a problem report' },
    'track-issues': { title: 'My Issue Tracker', sub: 'Track your submitted issues' },
    'user-infra': { title: 'Infrastructure', sub: 'View city infrastructure' },
    feedback: { title: 'Amenity Feedback', sub: 'Share your experience' },
};

export default function Navbar({ onMenuClick }) {
    const { currentUser, theme, toggleTheme, issues } = useApp();
    const location = useLocation();

    const segment = location.pathname.split('/').filter(Boolean).pop() || 'dashboard';
    const info = PAGE_TITLES[segment] || { title: 'Smart City', sub: 'Management System' };

    const pendingCount = issues.filter(i => i.status === 'Pending').length;

    const initials = (currentUser?.name || 'U')
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <header className="navbar">
            {/* Left: Menu toggle (mobile) + page title */}
            <div className="navbar-left">
                <button
                    className="navbar-btn"
                    onClick={onMenuClick}
                    style={{ display: 'flex' }}
                    title="Toggle sidebar"
                    id="nav-menu-toggle"
                >
                    <Menu size={18} />
                </button>
                <div>
                    <div className="navbar-title">{info.title}</div>
                    <div className="navbar-subtitle">{info.sub}</div>
                </div>
            </div>

            {/* Right: theme toggle, notifications, avatar */}
            <div className="navbar-right">
                {/* Theme toggle */}
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                    id="theme-toggle-btn"
                >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>

                {/* Notification bell (admin badge for pending issues) */}
                {currentUser?.role === 'admin' && (
                    <button className="navbar-btn" title="Pending issues" id="nav-notif-btn" style={{ position: 'relative' }}>
                        <Bell size={18} />
                        {pendingCount > 0 && (
                            <span style={{
                                position: 'absolute', top: '-5px', right: '-5px',
                                background: 'var(--danger)', color: '#fff',
                                borderRadius: '99px', fontSize: '0.65rem', fontWeight: 700,
                                padding: '1px 5px', lineHeight: 1.4,
                            }}>
                                {pendingCount}
                            </span>
                        )}
                    </button>
                )}

                {/* User avatar */}
                <div className="navbar-avatar" title={currentUser?.name} id="nav-avatar">
                    {initials}
                </div>
            </div>
        </header>
    );
}
