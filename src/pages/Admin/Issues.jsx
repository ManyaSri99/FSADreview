/**
 * Admin/Issues.jsx — View and manage citizen-reported issues
 */
import React, { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

const STATUSES = ['Pending', 'In Progress', 'Resolved'];
const DOT_CLASS = { Pending: 'pending', 'In Progress': 'progress', Resolved: 'resolved' };

export default function AdminIssues() {
    const { issues, updateIssueStatus, deleteIssue } = useApp();

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [modal, setModal] = useState({ open: false, issue: null });
    const [newStatus, setNewStatus] = useState('');
    const [adminNote, setAdminNote] = useState('');
    const [deleteId, setDeleteId] = useState(null);

    const filtered = useMemo(() => issues.filter(i =>
        (statusFilter === 'All' || i.status === statusFilter) &&
        (i.title.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase()))
    ), [issues, search, statusFilter]);

    const openModal = (issue) => {
        setModal({ open: true, issue });
        setNewStatus(issue.status);
        setAdminNote(issue.adminNote || '');
    };

    const handleUpdate = () => {
        updateIssueStatus(modal.issue.id, newStatus, adminNote);
        setModal({ open: false, issue: null });
    };

    const statusBadge = (s) => {
        const map = { Pending: 'badge-pending', 'In Progress': 'badge-progress', Resolved: 'badge-resolved' };
        return <span className={`badge ${map[s] || 'badge-info'}`}>{s}</span>;
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Issue Reports</h1>
                    <p>Review and update citizen-reported problems</p>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="badge badge-pending">Pending: {issues.filter(i => i.status === 'Pending').length}</span>
                    <span className="badge badge-progress">In Progress: {issues.filter(i => i.status === 'In Progress').length}</span>
                    <span className="badge badge-resolved">Resolved: {issues.filter(i => i.status === 'Resolved').length}</span>
                </div>
            </div>

            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 340 }}>
                    <Search size={16} />
                    <input placeholder="Search issues…" value={search} onChange={e => setSearch(e.target.value)} id="issues-search" />
                </div>
                <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} id="issues-status-filter">
                    <option value="All">All Statuses</option>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
            </div>

            <div className="card">
                <div className="card-header">
                    <div className="card-title">🚨 All Reports <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.82rem' }}>({filtered.length})</span></div>
                </div>
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr><th>Title</th><th>Category</th><th>Reported By</th><th>Date</th><th>Status</th><th>Admin Note</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={7}><div className="empty-state"><div className="empty-state-icon">✅</div><h3>No issues match the filter</h3></div></td></tr>
                            ) : filtered.map(issue => (
                                <tr key={issue.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span className={`issue-dot ${DOT_CLASS[issue.status] || 'pending'}`} />
                                            <span style={{ fontWeight: 600 }}>{issue.title}</span>
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{issue.description?.slice(0, 60)}…</div>
                                    </td>
                                    <td><span className="badge badge-info">{issue.category}</span></td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>@{issue.reportedBy}</td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{issue.date}</td>
                                    <td>{statusBadge(issue.status)}</td>
                                    <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: 160 }}>{issue.adminNote || '—'}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button className="btn btn-primary btn-sm" onClick={() => openModal(issue)} id={`update-issue-${issue.id}`}>
                                                <ChevronDown size={13} /> Update
                                            </button>
                                            <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(issue.id)} id={`del-issue-${issue.id}`}>
                                                🗑️
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Update Modal */}
            <Modal isOpen={modal.open} onClose={() => setModal({ open: false, issue: null })}
                title="📋 Update Issue Status"
                footer={<>
                    <button className="btn btn-secondary" onClick={() => setModal({ open: false, issue: null })}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleUpdate} id="update-issue-submit">Save Changes</button>
                </>}
            >
                {modal.issue && (
                    <div>
                        <div style={{ marginBottom: 16, padding: '12px 14px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                            <div style={{ fontWeight: 700 }}>{modal.issue.title}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{modal.issue.description}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>
                                By @{modal.issue.reportedBy} · {modal.issue.date} · Category: {modal.issue.category}
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Update Status</label>
                            <select className="form-control" value={newStatus} onChange={e => setNewStatus(e.target.value)} id="issue-new-status">
                                {STATUSES.map(s => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Admin Note (optional)</label>
                            <textarea className="form-control" value={adminNote} onChange={e => setAdminNote(e.target.value)} placeholder="e.g. Team deployed, estimated resolution in 2 days…" id="issue-admin-note" />
                        </div>
                    </div>
                )}
            </Modal>

            {/* Delete Confirm */}
            <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="🗑️ Delete Issue"
                footer={<>
                    <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
                    <button className="btn btn-danger" onClick={() => { deleteIssue(deleteId); setDeleteId(null); }} id="confirm-del-issue">Delete</button>
                </>}
            >
                <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete this issue report?</p>
            </Modal>
        </div>
    );
}
