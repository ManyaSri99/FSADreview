/**
 * Admin/Amenities.jsx — CRUD for Parks, Malls, Libraries
 */
import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

const CATEGORIES = ['Park', 'Mall', 'Library', 'Sports', 'Museum', 'Other'];
const ZONES = ['North', 'South', 'East', 'West', 'Central'];
const EMPTY = { name: '', category: 'Park', zone: 'North', rating: 4.0, description: '' };
const CAT_ICON = { Park: '🌳', Mall: '🏬', Library: '📚', Sports: '⚽', Museum: '🏛️', Other: '🏙️' };

function StarRating({ value }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            {[1, 2, 3, 4, 5].map(n => (
                <Star key={n} size={13} fill={n <= Math.round(value) ? '#f59e0b' : 'none'} color={n <= Math.round(value) ? '#f59e0b' : 'var(--border)'} />
            ))}
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 4 }}>{Number(value).toFixed(1)}</span>
        </div>
    );
}

export default function AdminAmenities() {
    const { amenities, addAmenity, updateAmenity, deleteAmenity, feedback } = useApp();

    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState('All');
    const [modal, setModal] = useState({ open: false, mode: 'add' });
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [deleteId, setDeleteId] = useState(null);

    const filtered = useMemo(() => amenities.filter(a =>
        (catFilter === 'All' || a.category === catFilter) &&
        a.name.toLowerCase().includes(search.toLowerCase())
    ), [amenities, search, catFilter]);

    const openAdd = () => { setForm(EMPTY); setErrors({}); setModal({ open: true, mode: 'add' }); };
    const openEdit = (a) => { setForm({ ...a }); setErrors({}); setModal({ open: true, mode: 'edit' }); };
    const closeModal = () => setModal(m => ({ ...m, open: false }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required.';
        setErrors(e);
        return !e.name;
    };

    const handleSubmit = () => {
        if (!validate()) return;
        modal.mode === 'add' ? addAmenity(form) : updateAmenity(form);
        closeModal();
    };

    const F = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

    // Count feedbacks per amenity
    const fbCount = (id) => feedback.filter(f => f.amenityId === id).length;

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Amenities</h1>
                    <p>Manage parks, malls, libraries and recreational spaces</p>
                </div>
                <button className="btn btn-primary" onClick={openAdd} id="add-amenity-btn">
                    <Plus size={16} /> Add Amenity
                </button>
            </div>

            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 320 }}>
                    <Search size={16} />
                    <input placeholder="Search amenities…" value={search} onChange={e => setSearch(e.target.value)} id="amenity-search" />
                </div>
                <select className="filter-select" value={catFilter} onChange={e => setCatFilter(e.target.value)} id="amenity-cat-filter">
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
            </div>

            {/* Grid cards */}
            <div className="service-grid">
                {filtered.length === 0 ? (
                    <div className="empty-state" style={{ gridColumn: '1/-1' }}>
                        <div className="empty-state-icon">🔍</div>
                        <h3>No amenities found</h3>
                    </div>
                ) : filtered.map(a => (
                    <div key={a.id} className="service-card">
                        <div className="service-card-icon">{CAT_ICON[a.category] || '🏙️'}</div>
                        <h3>{a.name}</h3>
                        <p>{a.description}</p>
                        <div className="service-card-meta">
                            <span className="badge badge-info">{a.category}</span>
                            <span className="badge badge-progress">📍 {a.zone}</span>
                            {fbCount(a.id) > 0 && <span className="badge badge-resolved">💬 {fbCount(a.id)} reviews</span>}
                        </div>
                        <StarRating value={a.rating} />
                        <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => openEdit(a)} id={`edit-am-${a.id}`}><Pencil size={13} /> Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(a.id)} id={`del-am-${a.id}`}><Trash2 size={13} /> Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            <Modal isOpen={modal.open} onClose={closeModal}
                title={modal.mode === 'add' ? '➕ Add Amenity' : '✏️ Edit Amenity'}
                footer={<>
                    <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleSubmit} id="amenity-form-submit">{modal.mode === 'add' ? 'Add' : 'Save'}</button>
                </>}
            >
                <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={F('name')} placeholder="Amenity name" id="am-name" />
                    {errors.name && <div className="form-error">{errors.name}</div>}
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select className="form-control" value={form.category} onChange={F('category')} id="am-cat">{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Zone</label>
                        <select className="form-control" value={form.zone} onChange={F('zone')} id="am-zone">{ZONES.map(z => <option key={z}>{z}</option>)}</select>
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Rating (1–5) : {form.rating}</label>
                    <input type="range" min={1} max={5} step={0.1} className="form-control" style={{ padding: '6px 0' }} value={form.rating} onChange={F('rating')} id="am-rating" />
                </div>
                <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" value={form.description} onChange={F('description')} placeholder="Brief description…" id="am-desc" />
                </div>
            </Modal>

            {/* Delete Confirm */}
            <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="🗑️ Delete Amenity"
                footer={<>
                    <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
                    <button className="btn btn-danger" onClick={() => { deleteAmenity(deleteId); setDeleteId(null); }} id="confirm-del-am">Delete</button>
                </>}
            >
                <p style={{ color: 'var(--text-secondary)' }}>Are you sure? This cannot be undone.</p>
            </Modal>
        </div>
    );
}
