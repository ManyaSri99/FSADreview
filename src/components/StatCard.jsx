/**
 * StatCard.jsx — Dashboard statistic card
 */
import React from 'react';

export default function StatCard({ icon, label, value, color = 'blue', trend }) {
    return (
        <div className="stat-card">
            <div className={`stat-icon ${color}`}>{icon}</div>
            <div className="stat-info">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
                {trend && <div className="stat-trend">↑ {trend}</div>}
            </div>
        </div>
    );
}
