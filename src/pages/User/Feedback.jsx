/**
 * User/Feedback.jsx — View user's own submitted feedback
 */
import React from 'react';
import { Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function StarRow({ value }) {
    return (
        <div style={{ display: 'flex', gap: 2 }}>
            {[1, 2, 3, 4, 5].map(n => (
                <Star key={n} size={13} fill={n <= value ? '#f59e0b' : 'none'} color={n <= value ? '#f59e0b' : 'var(--border)'} />
            ))}
        </div>
    );
}

export default function UserFeedback() {
    const { feedback, currentUser } = useApp();

    const myFeedback = feedback
        .filter(f => f.user === currentUser?.username)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div>
            <div className="page-header">
                <div className="page-header-left">
                    <h1>My Feedback</h1>
                    <p>Reviews you've submitted for city amenities</p>
                </div>
                <span className="badge badge-info">{myFeedback.length} Reviews</span>
            </div>

            {myFeedback.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">💬</div>
                    <h3>No feedback yet</h3>
                    <p>Visit the Amenities page to leave your first review!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {myFeedback.map(fb => (
                        <div key={fb.id} className="card">
                            <div style={{ padding: '18px 22px' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{fb.amenityName}</div>
                                        <div style={{ marginTop: 6 }}><StarRow value={fb.rating} /></div>
                                    </div>
                                    <span style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>🗓️ {fb.date}</span>
                                </div>
                                <p style={{ marginTop: 10, color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                                    "{fb.comment}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
