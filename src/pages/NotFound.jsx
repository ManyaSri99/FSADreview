/**
 * NotFound.jsx — 404 page
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function NotFound() {
    const navigate = useNavigate();
    const { currentUser } = useApp();

    const home = currentUser?.role === 'admin' ? '/admin/dashboard' : currentUser ? '/user/services' : '/login';

    return (
        <div className="not-found">
            {/* Animated city silhouette */}
            <div style={{ fontSize: '4rem', marginBottom: 8, animation: 'pulse 2s ease infinite' }}>🏙️</div>
            <div className="not-found-code">404</div>
            <h2>Page Not Found</h2>
            <p>Looks like this route doesn't exist in our smart city.</p>
            <button className="btn btn-primary" onClick={() => navigate(home)} id="back-home-btn">
                🏠 Go Back Home
            </button>
        </div>
    );
}
