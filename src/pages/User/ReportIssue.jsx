/**
 * User/ReportIssue.jsx — Form to report a public service issue
 */
import React, { useState } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const CATEGORIES = ['Road', 'Water', 'Electricity', 'Garbage', 'Park', 'Transport', 'Other'];

const EMPTY = { title: '', category: 'Road', description: '', urgency: 'Medium', location: '' };

export default function ReportIssue() {
    const { reportIssue } = useApp();

    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.title.trim()) e.title = 'Issue title is required.';
        if (!form.description.trim()) e.description = 'Description is required (min 20 chars).';
        else if (form.description.length < 20) e.description = 'Please provide at least 20 characters.';
        if (!form.location.trim()) e.location = 'Location is required.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        reportIssue(form);
        setForm(EMPTY);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 5000);
    };

    const F = (field) => (e) => {
        setForm(p => ({ ...p, [field]: e.target.value }));
        if (errors[field]) setErrors(p => ({ ...p, [field]: '' }));
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Report an Issue</h1>
                    <p>Help us improve the city by reporting problems in public services</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(260px, 300px)', gap: 24, alignItems: 'start' }}>
                {/* Main form */}
                <div className="card">
                    <div className="card-header">
                        <div className="card-title"><AlertCircle size={18} color="var(--danger)" /> Issue Report Form</div>
                    </div>
                    <div className="card-body">
                        {/* Success banner */}
                        {success && (
                            <div style={{
                                background: 'rgba(16,185,129,0.12)',
                                border: '1px solid rgba(16,185,129,0.3)',
                                borderRadius: 'var(--radius-sm)',
                                padding: '12px 16px',
                                marginBottom: 20,
                                color: 'var(--success)',
                                fontWeight: 600,
                                fontSize: '0.875rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                            }}>
                                ✅ Your issue has been submitted successfully! We'll review it shortly.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} noValidate>
                            <div className="form-group">
                                <label className="form-label">Issue Title *</label>
                                <input
                                    className={`form-control ${errors.title ? 'error' : ''}`}
                                    value={form.title}
                                    onChange={F('title')}
                                    placeholder="e.g. Pothole on Main Street"
                                    id="issue-title"
                                />
                                {errors.title && <div className="form-error">{errors.title}</div>}
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Category *</label>
                                    <select className="form-control" value={form.category} onChange={F('category')} id="issue-cat">
                                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Urgency Level</label>
                                    <select className="form-control" value={form.urgency} onChange={F('urgency')} id="issue-urgency">
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                        <option>Critical</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Location *</label>
                                <input
                                    className={`form-control ${errors.location ? 'error' : ''}`}
                                    value={form.location}
                                    onChange={F('location')}
                                    placeholder="e.g. MG Road, near Signal No.3, North Zone"
                                    id="issue-location"
                                />
                                {errors.location && <div className="form-error">{errors.location}</div>}
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Detailed Description *
                                    <span style={{ fontWeight: 400, color: 'var(--text-muted)', marginLeft: 6 }}>
                                        ({form.description.length}/500)
                                    </span>
                                </label>
                                <textarea
                                    className={`form-control ${errors.description ? 'error' : ''}`}
                                    value={form.description}
                                    onChange={F('description')}
                                    placeholder="Describe the issue clearly — when did it start, how severe is it, and what impact it has…"
                                    style={{ minHeight: 130 }}
                                    maxLength={500}
                                    id="issue-description"
                                />
                                {errors.description && <div className="form-error">{errors.description}</div>}
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }} id="report-issue-submit">
                                <Send size={16} /> Submit Issue Report
                            </button>
                        </form>
                    </div>
                </div>

                {/* Side panel - tips */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="card">
                        <div className="card-header"><div className="card-title">💡 Tips for a Good Report</div></div>
                        <div className="card-body">
                            {[
                                ['Be specific', 'Include exact location with landmarks.'],
                                ['Explain impact', 'Describe how it affects residents.'],
                                ['Urgency first', 'Mark critical issues as High/Critical.'],
                                ['Clear title', 'Use a descriptive, concise title.'],
                            ].map(([t, d]) => (
                                <div key={t} style={{ marginBottom: 14 }}>
                                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--primary)' }}>✓ {t}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{d}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card" style={{ background: 'rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)' }}>
                        <div className="card-body">
                            <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: 6 }}>🚨 Emergency?</div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                For life-threatening emergencies, call <strong style={{ color: 'var(--text-primary)' }}>112</strong> immediately. Do not rely on this form.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
