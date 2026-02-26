/**
 * User/TrackIssues.jsx — Track user's own submitted issues
 */
import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const DOT_CLASS = { Pending: 'pending', 'In Progress': 'progress', Resolved: 'resolved' };
const STATUS_EMOJI = { Pending: '🕐', 'In Progress': '🔄', Resolved: '✅' };
const URGENCY_COLOR = { Low: '#10b981', Medium: '#f59e0b', High: '#ef4444', Critical: '#7c3aed' };

export default function TrackIssues() {
    const { issues, currentUser } = useApp();
    const [filter, setFilter] = useState('All');

    // Show only current user's issues
    const myIssues = useMemo(() =>
        issues
            .filter(i => i.reportedBy === currentUser?.username)
            .filter(i => filter === 'All' || i.status === filter)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
        , [issues, currentUser, filter]);

    const statusBadge = (s) => {
        const map = { Pending: 'badge-pending', 'In Progress': 'badge-progress', Resolved: 'badge-resolved' };
        return <span className={`badge ${map[s] || 'badge-info'}`}>{STATUS_EMOJI[s]} {s}</span>;
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>My Issue Tracker</h1>
                    <p>Monitor the status of issues you've reported</p>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                    {['All', 'Pending', 'In Progress', 'Resolved'].map(s => (
                        <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(s)} id={`filter-${s}`}>
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary cards */}
            <div className="stats-grid" style={{ marginBottom: 24 }}>
                {[
                    { label: 'Total Reported', value: issues.filter(i => i.reportedBy === currentUser?.username).length, color: 'blue' },
                    { label: 'Pending', value: issues.filter(i => i.reportedBy === currentUser?.username && i.status === 'Pending').length, color: 'orange' },
                    { label: 'In Progress', value: issues.filter(i => i.reportedBy === currentUser?.username && i.status === 'In Progress').length, color: 'purple' },
                    { label: 'Resolved', value: issues.filter(i => i.reportedBy === currentUser?.username && i.status === 'Resolved').length, color: 'green' },
                ].map(s => (
                    <div key={s.label} className="stat-card">
                        <div className={`stat-icon ${s.color}`}>📋</div>
                        <div className="stat-info">
                            <div className="stat-value">{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Issue list */}
            {myIssues.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <h3>No issues found</h3>
                    <p>{filter !== 'All' ? `No ${filter} issues.` : "You haven't reported any issues yet."}</p>
                </div>
            ) : (
                <div className="issue-list">
                    {myIssues.map(issue => (
                        <div key={issue.id} className="issue-item">
                            <div className={`issue-dot ${DOT_CLASS[issue.status] || 'pending'}`} />
                            <div className="issue-info">
                                <div className="issue-title">
                                    {issue.title}
                                    {issue.urgency && (
                                        <span style={{
                                            marginLeft: 8, fontSize: '0.68rem', fontWeight: 700,
                                            padding: '1px 7px', borderRadius: 99,
                                            background: URGENCY_COLOR[issue.urgency] + '22',
                                            color: URGENCY_COLOR[issue.urgency],
                                        }}>
                                            {issue.urgency}
                                        </span>
                                    )}
                                </div>
                                <div className="issue-desc">{issue.description}</div>
                                <div className="issue-meta">
                                    <span>📁 {issue.category}</span>
                                    <span>🗓️ {issue.date}</span>
                                    {issue.location && <span>📍 {issue.location}</span>}
                                </div>
                                {/* Admin note */}
                                {issue.adminNote && (
                                    <div style={{
                                        marginTop: 10, padding: '8px 12px',
                                        background: 'rgba(14,165,233,0.08)',
                                        border: '1px solid rgba(14,165,233,0.2)',
                                        borderRadius: 'var(--radius-sm)',
                                        fontSize: '0.78rem',
                                        color: 'var(--primary)',
                                    }}>
                                        <strong>Admin Update:</strong> {issue.adminNote}
                                    </div>
                                )}
                            </div>
                            <div>{statusBadge(issue.status)}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
