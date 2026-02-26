/**
 * Admin/Services.jsx — Full CRUD for Public Services
 */
import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

const CATEGORIES = ['Hospital', 'School', 'Police', 'Transport', 'Other'];
const EMPTY_FORM = { name: '', category: 'Hospital', location: '', contact: '', status: 'Active', description: '' };

const ICON_MAP = { Hospital: '🏥', School: '🏫', Police: '👮', Transport: '🚌', Other: '🏢' };

export default function AdminServices() {
    const { services, addService, updateService, deleteService } = useApp();

    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState('All');
    const [modal, setModal] = useState({ open: false, mode: 'add', data: null });
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [deleteId, setDeleteId] = useState(null);

    /* ── Filtered list ── */
    const filtered = useMemo(() => services.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.location.toLowerCase().includes(search.toLowerCase());
        const matchCat = catFilter === 'All' || s.category === catFilter;
        return matchSearch && matchCat;
    }), [services, search, catFilter]);

    /* ── Form helpers ── */
    const openAdd = () => {
        setForm(EMPTY_FORM);
        setErrors({});
        setModal({ open: true, mode: 'add', data: null });
    };
    const openEdit = (svc) => {
        setForm({ ...svc });
        setErrors({});
        setModal({ open: true, mode: 'edit', data: svc });
    };
    const closeModal = () => setModal(m => ({ ...m, open: false }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required.';
        if (!form.location.trim()) e.location = 'Location is required.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        if (modal.mode === 'add') addService(form);
        else updateService(form);
        closeModal();
    };

    const handleDelete = () => {
        deleteService(deleteId);
        setDeleteId(null);
    };

    /* ── Field change ── */
    const F = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

    return (
        <div>
            {/* Page header */}
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Public Services</h1>
                    <p>Manage city hospitals, schools, police & transport</p>
                </div>
                <button className="btn btn-primary" onClick={openAdd} id="add-service-btn">
                    <Plus size={16} /> Add Service
                </button>
            </div>

            {/* Filter bar */}
            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 340 }}>
                    <Search size={16} />
                    <input
                        placeholder="Search by name or location…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        id="service-search"
                    />
                </div>
                <select className="filter-select" value={catFilter} onChange={e => setCatFilter(e.target.value)} id="service-cat-filter">
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
            </div>

            {/* Table */}
            <div className="card">
                <div className="card-header">
                    <div className="card-title">🏥 All Services <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.82rem' }}>({filtered.length})</span></div>
                </div>
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Service Name</th>
                                <th>Category</th>
                                <th>Location</th>
                                <th>Contact</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={6}>
                                    <div className="empty-state">
                                        <div className="empty-state-icon">🔍</div>
                                        <h3>No services found</h3>
                                        <p>Try a different search or add a new service.</p>
                                    </div>
                                </td></tr>
                            ) : filtered.map(s => (
                                <tr key={s.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span style={{ fontSize: '1.3rem' }}>{ICON_MAP[s.category] || '🏢'}</span>
                                            <span style={{ fontWeight: 600 }}>{s.name}</span>
                                        </div>
                                    </td>
                                    <td><span className="badge badge-info">{s.category}</span></td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{s.location}</td>
                                    <td style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{s.contact}</td>
                                    <td>
                                        <span className={`badge ${s.status === 'Active' ? 'badge-resolved' : 'badge-danger'}`}>
                                            {s.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(s)} id={`edit-svc-${s.id}`}>
                                                <Pencil size={14} />
                                            </button>
                                            <button className="btn btn-danger btn-sm btn-icon" onClick={() => setDeleteId(s.id)} id={`del-svc-${s.id}`}>
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add / Edit Modal */}
            <Modal
                isOpen={modal.open}
                onClose={closeModal}
                title={modal.mode === 'add' ? '➕ Add Service' : '✏️ Edit Service'}
                footer={
                    <>
                        <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleSubmit} id="service-form-submit">
                            {modal.mode === 'add' ? 'Add Service' : 'Save Changes'}
                        </button>
                    </>
                }
            >
                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Service Name *</label>
                            <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={F('name')} placeholder="e.g. City Hospital" id="svc-name" />
                            {errors.name && <div className="form-error">{errors.name}</div>}
                        </div>
                        <div className="form-group">
                            <label className="form-label">Category *</label>
                            <select className="form-control" value={form.category} onChange={F('category')} id="svc-cat">
                                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Location *</label>
                            <input className={`form-control ${errors.location ? 'error' : ''}`} value={form.location} onChange={F('location')} placeholder="e.g. North Zone" id="svc-loc" />
                            {errors.location && <div className="form-error">{errors.location}</div>}
                        </div>
                        <div className="form-group">
                            <label className="form-label">Contact</label>
                            <input className="form-control" value={form.contact} onChange={F('contact')} placeholder="Phone / Ext" id="svc-contact" />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select className="form-control" value={form.status} onChange={F('status')} id="svc-status">
                            <option>Active</option>
                            <option>Inactive</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" value={form.description} onChange={F('description')} placeholder="Brief description…" id="svc-desc" />
                    </div>
                </form>
            </Modal>

            {/* Delete Confirm Modal */}
            <Modal
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                title="🗑️ Delete Service"
                footer={
                    <>
                        <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
                        <button className="btn btn-danger" onClick={handleDelete} id="confirm-delete-svc">Delete</button>
                    </>
                }
            >
                <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete this service? This action cannot be undone.</p>
            </Modal>
        </div>
    );
}
