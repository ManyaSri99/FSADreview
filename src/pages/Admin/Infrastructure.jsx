/**
 * Admin/Infrastructure.jsx — CRUD for roads, water, electricity
 */
import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

const TYPES = ['Road', 'Water Supply', 'Electricity', 'Other'];
const ZONES = ['North', 'South', 'East', 'West', 'Central'];
const STATUSES = ['Operational', 'Under Maintenance', 'Decommissioned'];
const EMPTY = { name: '', type: 'Road', zone: 'North', status: 'Operational', lastUpdated: '', description: '' };
const TYPE_ICON = { Road: '🛣️', 'Water Supply': '💧', Electricity: '⚡', Other: '🏗️' };

export default function AdminInfrastructure() {
    const { infra, addInfra, updateInfra, deleteInfra } = useApp();

    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [modal, setModal] = useState({ open: false, mode: 'add' });
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [deleteId, setDeleteId] = useState(null);

    const filtered = useMemo(() => infra.filter(i =>
        (typeFilter === 'All' || i.type === typeFilter) &&
        (i.name.toLowerCase().includes(search.toLowerCase()) || i.zone.toLowerCase().includes(search.toLowerCase()))
    ), [infra, search, typeFilter]);

    const openAdd = () => { setForm(EMPTY); setErrors({}); setModal({ open: true, mode: 'add' }); };
    const openEdit = (item) => { setForm({ ...item }); setErrors({}); setModal({ open: true, mode: 'edit' }); };
    const closeModal = () => setModal(m => ({ ...m, open: false }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required.';
        setErrors(e);
        return !e.name;
    };

    const handleSubmit = () => {
        if (!validate()) return;
        modal.mode === 'add' ? addInfra(form) : updateInfra(form);
        closeModal();
    };

    const F = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

    const statusBadge = (s) => {
        const map = { Operational: 'badge-resolved', 'Under Maintenance': 'badge-pending', Decommissioned: 'badge-danger' };
        return <span className={`badge ${map[s] || 'badge-info'}`}>{s}</span>;
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Infrastructure</h1>
                    <p>Manage roads, water supply & electricity networks</p>
                </div>
                <button className="btn btn-primary" onClick={openAdd} id="add-infra-btn">
                    <Plus size={16} /> Add Infrastructure
                </button>
            </div>

            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 320 }}>
                    <Search size={16} />
                    <input placeholder="Search by name or zone…" value={search} onChange={e => setSearch(e.target.value)} id="infra-search" />
                </div>
                <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)} id="infra-type-filter">
                    <option value="All">All Types</option>
                    {TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
            </div>

            <div className="card">
                <div className="card-header">
                    <div className="card-title">🏗️ All Infrastructure <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.82rem' }}>({filtered.length})</span></div>
                </div>
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr><th>Name</th><th>Type</th><th>Zone</th><th>Status</th><th>Last Updated</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={6}><div className="empty-state"><div className="empty-state-icon">🔍</div><h3>No infrastructure found</h3></div></td></tr>
                            ) : filtered.map(item => (
                                <tr key={item.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span style={{ fontSize: '1.2rem' }}>{TYPE_ICON[item.type] || '🏗️'}</span>
                                            <span style={{ fontWeight: 600 }}>{item.name}</span>
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.description?.slice(0, 60)}…</div>
                                    </td>
                                    <td><span className="badge badge-info">{item.type}</span></td>
                                    <td>{item.zone}</td>
                                    <td>{statusBadge(item.status)}</td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.lastUpdated}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(item)} id={`edit-infra-${item.id}`}><Pencil size={14} /></button>
                                            <button className="btn btn-danger btn-sm btn-icon" onClick={() => setDeleteId(item.id)} id={`del-infra-${item.id}`}><Trash2 size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            <Modal isOpen={modal.open} onClose={closeModal}
                title={modal.mode === 'add' ? '➕ Add Infrastructure' : '✏️ Edit Infrastructure'}
                footer={<>
                    <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleSubmit} id="infra-form-submit">{modal.mode === 'add' ? 'Add' : 'Save'}</button>
                </>}
            >
                <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={F('name')} placeholder="e.g. NH-44 Highway" id="infra-name" />
                    {errors.name && <div className="form-error">{errors.name}</div>}
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Type</label>
                        <select className="form-control" value={form.type} onChange={F('type')} id="infra-type">{TYPES.map(t => <option key={t}>{t}</option>)}</select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Zone</label>
                        <select className="form-control" value={form.zone} onChange={F('zone')} id="infra-zone">{ZONES.map(z => <option key={z}>{z}</option>)}</select>
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select className="form-control" value={form.status} onChange={F('status')} id="infra-status">{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Last Updated</label>
                        <input type="date" className="form-control" value={form.lastUpdated} onChange={F('lastUpdated')} id="infra-date" />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" value={form.description} onChange={F('description')} placeholder="Brief description…" id="infra-desc" />
                </div>
            </Modal>

            {/* Delete Confirm */}
            <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="🗑️ Delete Infrastructure"
                footer={<>
                    <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
                    <button className="btn btn-danger" onClick={() => { deleteInfra(deleteId); setDeleteId(null); }} id="confirm-del-infra">Delete</button>
                </>}
            >
                <p style={{ color: 'var(--text-secondary)' }}>Are you sure? This cannot be undone.</p>
            </Modal>
        </div>
    );
}
