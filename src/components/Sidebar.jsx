/**
 * Sidebar.jsx — Role-aware navigation sidebar
 */
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Stethoscope, Building2, Trees, AlertCircle,
    Search, ClipboardList, MessageSquare, Map, LogOut, X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

/* ── Navigation definitions per role ───────────────────────────── */
const ADMIN_NAV = [
    { section: 'Overview' },
    { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
    { section: 'Management' },
    { to: '/admin/services', label: 'Public Services', icon: <Stethoscope size={17} /> },
    { to: '/admin/infrastructure', label: 'Infrastructure', icon: <Building2 size={17} /> },
    { to: '/admin/amenities', label: 'Amenities', icon: <Trees size={17} /> },
    { section: 'Citizen Reports' },
    { to: '/admin/issues', label: 'Issue Reports', icon: <AlertCircle size={17} /> },
];

const USER_NAV = [
    { section: 'Explore' },
    { to: '/user/services', label: 'City Services', icon: <Search size={17} /> },
    { to: '/user/infra', label: 'Infrastructure', icon: <Map size={17} /> },
    { to: '/user/amenities', label: 'Amenities', icon: <Trees size={17} /> },
    { section: 'My Activity' },
    { to: '/user/report-issue', label: 'Report Issue', icon: <AlertCircle size={17} /> },
    { to: '/user/track-issues', label: 'Track Issues', icon: <ClipboardList size={17} /> },
    { to: '/user/feedback', label: 'My Feedback', icon: <MessageSquare size={17} /> },
];

export default function Sidebar({ isOpen, onClose }) {
    const { currentUser, logout } = useApp();
    const navigate = useNavigate();

    const navItems = currentUser?.role === 'admin' ? ADMIN_NAV : USER_NAV;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const initials = (currentUser?.name || 'U')
        .split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: 'fixed', inset: 0,
                        background: 'rgba(0,0,0,0.5)',
                        zIndex: 190,
                        display: 'none',
                    }}
                    className="sidebar-overlay"
                />
            )}

            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                {/* Brand */}
                <div className="sidebar-brand">
                    <div className="sidebar-brand-icon">🏙️</div>
                    <div className="sidebar-brand-text">
                        <h2>SmartCity</h2>
                        <span>Management System</span>
                    </div>
                    {/* Mobile close */}
                    <button
                        onClick={onClose}
                        style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}
                        id="sidebar-close-btn"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    {navItems.map((item, idx) =>
                        item.section ? (
                            <div key={idx} className="sidebar-section-label">{item.section}</div>
                        ) : (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                                onClick={onClose}
                                id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        )
                    )}
                </nav>

                {/* Footer with user info & logout */}
                <div className="sidebar-footer">
                    <div className="sidebar-user">
                        <div className="sidebar-user-avatar">{initials}</div>
                        <div>
                            <div className="sidebar-user-name">{currentUser?.name}</div>
                            <div className="sidebar-user-role">{currentUser?.role === 'admin' ? '🔑 Admin' : '👤 User'}</div>
                        </div>
                        <button
                            className="sidebar-logout-btn"
                            onClick={handleLogout}
                            title="Logout"
                            id="sidebar-logout-btn"
                        >
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
