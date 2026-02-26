/**
 * User/Amenities.jsx — Browse amenities and submit feedback
 */
import React, { useState, useMemo } from 'react';
import { Search, Star, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

const CAT_ICON = { Park: '🌳', Mall: '🏬', Library: '📚', Sports: '⚽', Museum: '🏛️', Other: '🏙️' };

function StarPicker({ value, onChange }) {
    return (
        <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
            {[1, 2, 3, 4, 5].map(n => (
                <Star
                    key={n}
                    size={22}
                    style={{ cursor: 'pointer', transition: 'transform 0.15s' }}
                    fill={n <= value ? '#f59e0b' : 'none'}
                    color={n <= value ? '#f59e0b' : 'var(--border)'}
                    onClick={() => onChange(n)}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                />
            ))}
        </div>
    );
}

export default function UserAmenities() {
    const { amenities, feedback, submitFeedback } = useApp();
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState('All');
    const [modal, setModal] = useState({ open: false, amenity: null });
    const [form, setForm] = useState({ comment: '', rating: 5 });
    const [errors, setErrors] = useState({});

    const cats = ['All', ...new Set(amenities.map(a => a.category))];

    const filtered = useMemo(() => amenities.filter(a =>
        (catFilter === 'All' || a.category === catFilter) &&
        a.name.toLowerCase().includes(search.toLowerCase())
    ), [amenities, search, catFilter]);

    const openFeedback = (amenity) => {
        setModal({ open: true, amenity });
        setForm({ comment: '', rating: 5 });
        setErrors({});
    };

    const handleSubmit = () => {
        if (!form.comment.trim()) { setErrors({ comment: 'Please write a comment.' }); return; }
        submitFeedback({ amenityId: modal.amenity.id, amenityName: modal.amenity.name, comment: form.comment, rating: form.rating });
        setModal({ open: false, amenity: null });
    };

    const amenityFeedback = (id) => feedback.filter(f => f.amenityId === id);

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Amenities</h1>
                    <p>Explore parks, malls, libraries and leave your feedback</p>
                </div>
            </div>

            <div className="filter-bar">
                <div className="search-bar" style={{ flex: 1, maxWidth: 340 }}>
                    <Search size={16} />
                    <input placeholder="Search amenities…" value={search} onChange={e => setSearch(e.target.value)} id="user-amenity-search" />
                </div>
                {cats.map(c => (
                    <button key={c} className={`btn btn-sm ${catFilter === c ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setCatFilter(c)} id={`am-cat-${c}`}>
                        {c !== 'All' && CAT_ICON[c]} {c}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="empty-state"><div className="empty-state-icon">🔍</div><h3>No amenities found</h3></div>
            ) : (
                <div className="service-grid">
                    {filtered.map(a => {
                        const fb = amenityFeedback(a.id);
                        const avgRating = fb.length ? (fb.reduce((s, f) => s + Number(f.rating), 0) / fb.length).toFixed(1) : Number(a.rating).toFixed(1);
                        return (
                            <div key={a.id} className="service-card">
                                <div className="service-card-icon">{CAT_ICON[a.category] || '🏙️'}</div>
                                <h3>{a.name}</h3>
                                <p>{a.description}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
                                    {[1, 2, 3, 4, 5].map(n => (
                                        <Star key={n} size={13} fill={n <= Math.round(avgRating) ? '#f59e0b' : 'none'} color={n <= Math.round(avgRating) ? '#f59e0b' : 'var(--border)'} />
                                    ))}
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{avgRating} ({fb.length} reviews)</span>
                                </div>
                                <div className="service-card-meta">
                                    <span className="badge badge-info">{a.category}</span>
                                    <span className="badge badge-progress">📍 {a.zone}</span>
                                </div>
                                <button className="btn btn-primary btn-sm" style={{ marginTop: 14 }} onClick={() => openFeedback(a)} id={`feedback-btn-${a.id}`}>
                                    <Send size={13} /> Leave Feedback
                                </button>

                                {/* Show latest feedback snippet */}
                                {fb.length > 0 && (
                                    <div style={{ marginTop: 12, padding: '8px 10px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        💬 "{fb[fb.length - 1].comment.slice(0, 60)}{fb[fb.length - 1].comment.length > 60 ? '…' : ''}"
                                        <span style={{ display: 'block', marginTop: 2 }}>— @{fb[fb.length - 1].user}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Feedback Modal */}
            <Modal isOpen={modal.open} onClose={() => setModal({ open: false, amenity: null })}
                title={`⭐ Feedback — ${modal.amenity?.name}`}
                footer={<>
                    <button className="btn btn-secondary" onClick={() => setModal({ open: false, amenity: null })}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleSubmit} id="feedback-submit"><Send size={14} /> Submit</button>
                </>}
            >
                <div className="form-group">
                    <label className="form-label">Your Rating</label>
                    <StarPicker value={form.rating} onChange={r => setForm(p => ({ ...p, rating: r }))} />
                </div>
                <div className="form-group">
                    <label className="form-label">Your Comment *</label>
                    <textarea
                        className={`form-control ${errors.comment ? 'error' : ''}`}
                        value={form.comment}
                        onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
                        placeholder="Share your experience…"
                        id="feedback-comment"
                    />
                    {errors.comment && <div className="form-error">{errors.comment}</div>}
                </div>
            </Modal>
        </div>
    );
}
