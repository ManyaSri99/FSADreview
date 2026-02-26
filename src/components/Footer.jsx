/**
 * Footer.jsx — Application footer
 */
import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            padding: '14px 28px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.76rem',
            color: 'var(--text-muted)',
            background: 'var(--card-bg)',
            flexWrap: 'wrap',
            gap: '8px',
        }}>
            <span>🏙️ Smart City Management System &copy; {new Date().getFullYear()}</span>
            <span>Built with React &nbsp;|&nbsp; All rights reserved</span>
        </footer>
    );
}
