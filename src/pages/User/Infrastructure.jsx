/**
 * User/Infrastructure.jsx — View city infrastructure details
 */
import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const TYPE_ICON = { Road: '🛣️', 'Water Supply': '💧', Electricity: '⚡', Other: '🏗️' };

export default function UserInfra() {
    const { infra } = useApp();
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    const types = ['All', ...new Set(infra.map(i => i.type))];

    const filtered = useMemo(() => infra.filter(i =>
        (typeFilter === 'All' || i.type === typeFilter) &&
        i.name.toLowerCase().includes(search.toLowerCase())
    ), [infra, search, typeFilter]);

    const statusBadge = (s) => {
        const map = { Operational: 'badge-resolved', 'Under Maintenance': 'badge-pending', Decommissioned: 'badge-danger' };
        return <span className={`badge ${map[s] || 'badge-info'}`}>{s}</span>;
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Infrastructure</h1>
                    <p>View the city's roads, water supply and electricity infrastructure</p>
                </div>
            </div>

            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 340 }}>
                    <Search size={16} />
                    <input placeholder="Search infrastructure…" value={search} onChange={e => setSearch(e.target.value)} id="user-infra-search" />
                </div>
                <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)} id="user-infra-type">
                    {types.map(t => <option key={t}>{t}</option>)}
                </select>
            </div>

            {filtered.length === 0 ? (
                <div className="empty-state"><div className="empty-state-icon">🔍</div><h3>No infrastructure found</h3></div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {filtered.map(item => (
                        <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                            <div style={{ padding: '18px 22px', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                                <div style={{
                                    width: 52, height: 52, flexShrink: 0,
                                    background: 'var(--bg-secondary)', borderRadius: 'var(--radius)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.5rem',
                                }}>
                                    {TYPE_ICON[item.type] || '🏗️'}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                                        <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{item.name}</h3>
                                        {statusBadge(item.status)}
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem', marginTop: 4 }}>{item.description}</p>
                                    <div style={{ display: 'flex', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
                                        <span className="badge badge-info">{item.type}</span>
                                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>📍 {item.zone} Zone</span>
                                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>🗓️ Updated: {item.lastUpdated}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
