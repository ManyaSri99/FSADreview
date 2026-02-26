/**
 * User/Services.jsx — Browse and search city services
 */
import React, { useState, useMemo } from 'react';
import { Search, Phone, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const CATEGORIES = ['All', 'Hospital', 'School', 'Police', 'Transport', 'Other'];
const ICON_MAP = { Hospital: '🏥', School: '🏫', Police: '👮', Transport: '🚌', Other: '🏢' };
const COLOR_MAP = {
    Hospital: 'rgba(239,68,68,0.08)',
    School: 'rgba(99,102,241,0.08)',
    Police: 'rgba(14,165,233,0.08)',
    Transport: 'rgba(20,184,166,0.08)',
    Other: 'rgba(245,158,11,0.08)',
};

export default function UserServices() {
    const { services } = useApp();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const filtered = useMemo(() => services.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.location.toLowerCase().includes(search.toLowerCase()) ||
            s.description?.toLowerCase().includes(search.toLowerCase());
        const matchCat = category === 'All' || s.category === category;
        return matchSearch && matchCat && s.status === 'Active';
    }), [services, search, category]);

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>City Services</h1>
                    <p>Find hospitals, schools, police stations and transport services near you</p>
                </div>
            </div>

            {/* Filter bar */}
            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 380 }}>
                    <Search size={16} />
                    <input
                        placeholder="Search services by name, location…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        id="user-service-search"
                    />
                </div>
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`btn ${category === cat ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        onClick={() => setCategory(cat)}
                        id={`cat-btn-${cat}`}
                    >
                        {cat !== 'All' && ICON_MAP[cat]} {cat}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">🔍</div>
                    <h3>No services found</h3>
                    <p>Try different keywords or reset the filter.</p>
                </div>
            ) : (
                <div className="service-grid">
                    {filtered.map(s => (
                        <div key={s.id} className="service-card" style={{ background: `var(--card-bg)` }}>
                            {/* Coloured accent */}
                            <div style={{
                                position: 'absolute', inset: 0, background: COLOR_MAP[s.category] || 'transparent',
                                borderRadius: 'var(--radius-lg)', pointerEvents: 'none',
                            }} />
                            <div style={{ position: 'relative' }}>
                                <div className="service-card-icon">{ICON_MAP[s.category] || '🏢'}</div>
                                <h3>{s.name}</h3>
                                <p>{s.description}</p>
                                <div className="service-card-meta">
                                    <span className="badge badge-info">{s.category}</span>
                                    <span className="badge badge-resolved">✅ {s.status}</span>
                                </div>
                                <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        <MapPin size={13} /> {s.location}
                                    </div>
                                    {s.contact && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            <Phone size={13} /> {s.contact}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
