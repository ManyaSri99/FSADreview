/**
 * AppContext.jsx
 * Global state for Smart City Management System
 * Handles: auth, theme, services, infrastructure, amenities, issues, feedback
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const AppContext = createContext(null);

// ─ Seed data so the app is populated on first load ───────────────────────────
const SEED_SERVICES = [
    { id: 1, name: 'City General Hospital', category: 'Hospital', location: 'North Zone', contact: '040-22334455', status: 'Active', description: '24/7 emergency services, 500-bed multi-specialty hospital.' },
    { id: 2, name: 'Central Police Station', category: 'Police', location: 'Central Zone', contact: '100', status: 'Active', description: 'Main law enforcement hub with rapid response squad.' },
    { id: 3, name: 'Govt. High School No.1', category: 'School', location: 'East Zone', contact: '040-33445566', status: 'Active', description: 'State-run high school with smart classrooms.' },
    { id: 4, name: 'Metro Bus Terminal', category: 'Transport', location: 'South Zone', contact: '040-44556677', status: 'Active', description: 'Integrated bus terminal connecting all city zones.' },
    { id: 5, name: 'St. Mary Medical Center', category: 'Hospital', location: 'West Zone', contact: '040-55667788', status: 'Active', description: 'Private hospital with cardiac and oncology units.' },
    { id: 6, name: 'East Zone Police Post', category: 'Police', location: 'East Zone', contact: '100', status: 'Active', description: 'Neighbourhood outpost ensuring local safety.' },
];

const SEED_INFRA = [
    { id: 1, name: 'NH-44 Highway Stretch', type: 'Road', status: 'Operational', zone: 'North', lastUpdated: '2024-01-10', description: '12 km 6-lane national highway expansion.' },
    { id: 2, name: 'Water Treatment Plant A', type: 'Water Supply', status: 'Operational', zone: 'South', lastUpdated: '2024-02-05', description: 'Treats 200 MLD water daily for southern zones.' },
    { id: 3, name: 'Zone-C Power Substation', type: 'Electricity', status: 'Operational', zone: 'Central', lastUpdated: '2024-01-18', description: '220kV substation powering central business district.' },
    { id: 4, name: 'Ring Road Phase II', type: 'Road', status: 'Under Maintenance', zone: 'East', lastUpdated: '2024-02-20', description: 'Outer ring road phase II resurfacing in progress.' },
    { id: 5, name: 'Solar Microgrid West', type: 'Electricity', status: 'Operational', zone: 'West', lastUpdated: '2024-01-25', description: '5 MW solar microgrid powering 10,000 households.' },
];

const SEED_AMENITIES = [
    { id: 1, name: 'Nehru Botanical Gardens', category: 'Park', zone: 'North', rating: 4.5, description: '40-acre garden with jogging track and botanical collection.' },
    { id: 2, name: 'City Central Mall', category: 'Mall', zone: 'Central', rating: 4.2, description: '3-floor retail and entertainment complex.' },
    { id: 3, name: 'Dr. Ambedkar Library', category: 'Library', zone: 'East', rating: 4.7, description: "City's largest public library with digital reading room." },
    { id: 4, name: 'Riverside Sports Park', category: 'Park', zone: 'South', rating: 4.3, description: 'Riverfront park with cricket and football grounds.' },
];

const SEED_ISSUES = [
    { id: 1, title: 'Pothole on MG Road', category: 'Road', description: 'Large pothole causing accidents near signal no.3.', status: 'Pending', reportedBy: 'user1', date: '2024-02-10', adminNote: '' },
    { id: 2, title: 'Water Supply Disruption', category: 'Water', description: 'No water supply in Sector 4 for 3 days.', status: 'In Progress', reportedBy: 'user1', date: '2024-02-12', adminNote: 'Team deployed.' },
    { id: 3, title: 'Street Light Outage', category: 'Electricity', description: 'Multiple street lights not working in Lane 6.', status: 'Resolved', reportedBy: 'demo', date: '2024-01-30', adminNote: 'Fixed on 2024-02-02.' },
];

const SEED_FEEDBACK = [
    { id: 1, amenityId: 1, amenityName: 'Nehru Botanical Gardens', comment: 'Beautiful and well-maintained!', rating: 5, user: 'user1', date: '2024-02-08' },
    { id: 2, amenityId: 3, amenityName: 'Dr. Ambedkar Library', comment: 'Excellent digital resources.', rating: 5, user: 'demo', date: '2024-02-01' },
];

const SEED_USERS = [
    { id: 'admin1', username: 'admin', password: 'admin123', role: 'admin', name: 'Administrator', email: 'admin@smartcity.gov' },
    { id: 'user1', username: 'user1', password: 'user123', role: 'user', name: 'Alex Johnson', email: 'alex@example.com' },
    { id: 'demo', username: 'demo', password: 'demo123', role: 'user', name: 'Demo User', email: 'demo@example.com' },
];

// ── Helper to load from localStorage with fallback ───────────────────────────
const load = (key, fallback) => {
    try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch {
        return fallback;
    }
};
const save = (key, val) => localStorage.setItem(key, JSON.stringify(val));

// ── Provider Component ────────────────────────────────────────────────────────
export function AppProvider({ children }) {
    /* ---- Auth ---- */
    const [currentUser, setCurrentUser] = useState(() => load('scms_user', null));

    /* ---- Theme ---- */
    const [theme, setTheme] = useState(() => load('scms_theme', 'light'));

    /* ---- Data ---- */
    const [services, setServices] = useState(() => load('scms_services', SEED_SERVICES));
    const [infra, setInfra] = useState(() => load('scms_infra', SEED_INFRA));
    const [amenities, setAmenities] = useState(() => load('scms_amenities', SEED_AMENITIES));
    const [issues, setIssues] = useState(() => load('scms_issues', SEED_ISSUES));
    const [feedback, setFeedback] = useState(() => load('scms_feedback', SEED_FEEDBACK));
    const [users, setUsers] = useState(() => load('scms_users', SEED_USERS));

    /* ---- Sync to localStorage ---- */
    useEffect(() => { save('scms_services', services); }, [services]);
    useEffect(() => { save('scms_infra', infra); }, [infra]);
    useEffect(() => { save('scms_amenities', amenities); }, [amenities]);
    useEffect(() => { save('scms_issues', issues); }, [issues]);
    useEffect(() => { save('scms_feedback', feedback); }, [feedback]);
    useEffect(() => { save('scms_users', users); }, [users]);

    /* ---- Apply theme to <html> ---- */
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        save('scms_theme', theme);
    }, [theme]);

    /* ---- Auth handlers ---- */
    const login = useCallback((username, password) => {
        const found = users.find(u => u.username === username && u.password === password);
        if (found) {
            const userData = { ...found };
            delete userData.password;
            setCurrentUser(userData);
            save('scms_user', userData);
            toast.success('Welcome back, ' + userData.name + '! \uD83D\uDC4B');
            return { ok: true, role: found.role };
        }
        toast.error('Invalid username or password.');
        return { ok: false };
    }, [users]);

    const register = useCallback((name, username, email, password) => {
        if (users.find(u => u.username === username)) {
            toast.error('Username already taken.');
            return false;
        }
        const newUser = { id: 'u_' + Date.now(), username, password, role: 'user', name, email };
        setUsers(prev => [...prev, newUser]);
        const userData = { ...newUser };
        delete userData.password;
        setCurrentUser(userData);
        save('scms_user', userData);
        toast.success('Account created! Welcome \uD83C\uDF89');
        return true;
    }, [users]);

    const logout = useCallback(() => {
        setCurrentUser(null);
        localStorage.removeItem('scms_user');
        toast('Logged out successfully.', { icon: '\uD83D\uDC4B' });
    }, []);

    /* ---- Theme toggle ---- */
    const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

    /* ---- Service CRUD ---- */
    const addService = (s) => { setServices(p => [...p, { ...s, id: Date.now() }]); toast.success('Service added!'); };
    const updateService = (s) => { setServices(p => p.map(x => x.id === s.id ? s : x)); toast.success('Service updated!'); };
    const deleteService = (id) => { setServices(p => p.filter(x => x.id !== id)); toast.success('Service deleted.'); };

    /* ---- Infrastructure CRUD ---- */
    const addInfra = (i) => { setInfra(p => [...p, { ...i, id: Date.now() }]); toast.success('Infrastructure added!'); };
    const updateInfra = (i) => { setInfra(p => p.map(x => x.id === i.id ? i : x)); toast.success('Infrastructure updated!'); };
    const deleteInfra = (id) => { setInfra(p => p.filter(x => x.id !== id)); toast.success('Infrastructure deleted.'); };

    /* ---- Amenity CRUD ---- */
    const addAmenity = (a) => { setAmenities(p => [...p, { ...a, id: Date.now() }]); toast.success('Amenity added!'); };
    const updateAmenity = (a) => { setAmenities(p => p.map(x => x.id === a.id ? a : x)); toast.success('Amenity updated!'); };
    const deleteAmenity = (id) => { setAmenities(p => p.filter(x => x.id !== id)); toast.success('Amenity deleted.'); };

    /* ---- Issue management ---- */
    const reportIssue = (issue) => {
        setIssues(p => [...p, {
            ...issue,
            id: Date.now(),
            status: 'Pending',
            date: new Date().toISOString().slice(0, 10),
            reportedBy: currentUser ? currentUser.username : 'guest',
            adminNote: '',
        }]);
        toast.success('Issue reported!');
    };

    const updateIssueStatus = (id, status, note) => {
        setIssues(p => p.map(x => x.id === id ? { ...x, status, adminNote: note != null ? note : x.adminNote } : x));
        toast.success('Issue status updated!');
    };

    const deleteIssue = (id) => { setIssues(p => p.filter(x => x.id !== id)); toast.success('Issue removed.'); };

    /* ---- Feedback ---- */
    const submitFeedback = (fb) => {
        setFeedback(p => [...p, {
            ...fb,
            id: Date.now(),
            user: currentUser ? currentUser.username : 'guest',
            date: new Date().toISOString().slice(0, 10),
        }]);
        toast.success('Feedback submitted! Thank you \uD83C\uDF1F');
    };

    const value = {
        currentUser, login, register, logout,
        theme, toggleTheme,
        services, addService, updateService, deleteService,
        infra, addInfra, updateInfra, deleteInfra,
        amenities, addAmenity, updateAmenity, deleteAmenity,
        issues, reportIssue, updateIssueStatus, deleteIssue,
        feedback, submitFeedback,
        users,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// ── Custom hook ───────────────────────────────────────────────────────────────
export const useApp = () => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used inside AppProvider');
    return ctx;
};
