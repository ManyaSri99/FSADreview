/**
 * Admin/Dashboard.jsx — Admin overview with stats and charts
 */
import React, { useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Stethoscope, Building2, Trees, AlertCircle, CheckCircle, Clock, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/StatCard';

const COLORS = ['#0ea5e9', '#14b8a6', '#6366f1', '#f59e0b', '#10b981', '#ef4444'];

export default function AdminDashboard() {
    const { services, infra, amenities, issues, users, feedback } = useApp();

    /* ── Computed stats ── */
    const pending = issues.filter(i => i.status === 'Pending').length;
    const progress = issues.filter(i => i.status === 'In Progress').length;
    const resolved = issues.filter(i => i.status === 'Resolved').length;

    /* ── Service category chart ── */
    const serviceData = useMemo(() => {
        const counts = {};
        services.forEach(s => { counts[s.category] = (counts[s.category] || 0) + 1; });
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [services]);

    /* ── Issues status chart ── */
    const issueData = [
        { name: 'Pending', value: pending, color: '#f59e0b' },
        { name: 'In Progress', value: progress, color: '#0ea5e9' },
        { name: 'Resolved', value: resolved, color: '#10b981' },
    ];

    /* ── Infrastructure type chart ── */
    const infraData = useMemo(() => {
        const counts = {};
        infra.forEach(i => { counts[i.type] = (counts[i.type] || 0) + 1; });
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [infra]);

    /* ── Recent issues ── */
    const recentIssues = [...issues].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    const statusBadge = (s) => {
        const map = { Pending: 'badge-pending', 'In Progress': 'badge-progress', Resolved: 'badge-resolved' };
        return <span className={`badge ${map[s] || 'badge-info'}`}>{s}</span>;
    };

    return (
        <div>
            {/* Stats grid */}
            <div className="stats-grid">
                <StatCard icon={<Stethoscope size={24} />} label="Total Services" value={services.length} color="blue" trend="2 this month" />
                <StatCard icon={<Building2 size={24} />} label="Infrastructure" value={infra.length} color="teal" trend="1 added" />
                <StatCard icon={<Trees size={24} />} label="Amenities" value={amenities.length} color="green" />
                <StatCard icon={<AlertCircle size={24} />} label="Pending Issues" value={pending} color="orange" />
                <StatCard icon={<Clock size={24} />} label="In Progress" value={progress} color="purple" />
                <StatCard icon={<CheckCircle size={24} />} label="Resolved Issues" value={resolved} color="green" trend={`${Math.round((resolved / (issues.length || 1)) * 100)}% rate`} />
                <StatCard icon={<Users size={24} />} label="Registered Users" value={users.length} color="blue" />
                <StatCard icon={<AlertCircle size={24} />} label="Feedback Submissions" value={feedback.length} color="teal" />
            </div>

            {/* Charts */}
            <div className="charts-grid">
                {/* Services by category */}
                <div className="card">
                    <div className="card-header">
                        <div className="card-title">📊 Services by Category</div>
                    </div>
                    <div className="card-body">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={serviceData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} allowDecimals={false} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: 12 }}
                                    labelStyle={{ color: 'var(--text-primary)' }}
                                />
                                <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]}>
                                    {serviceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Issue status distribution */}
                <div className="card">
                    <div className="card-header">
                        <div className="card-title">🔵 Issue Status Distribution</div>
                    </div>
                    <div className="card-body">
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie data={issueData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                    {issueData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                                </Pie>
                                <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: 12 }} />
                                <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-muted)' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Infrastructure by type */}
                <div className="card">
                    <div className="card-header">
                        <div className="card-title">🏗️ Infrastructure by Type</div>
                    </div>
                    <div className="card-body">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={infraData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} allowDecimals={false} />
                                <YAxis dataKey="name" type="category" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} width={90} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: 12 }}
                                />
                                <Bar dataKey="value" fill="#14b8a6" radius={[0, 4, 4, 0]}>
                                    {infraData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Issues table */}
            <div className="card">
                <div className="card-header">
                    <div className="card-title">🚨 Recent Issue Reports</div>
                </div>
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Reported By</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentIssues.length === 0 ? (
                                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '30px' }}>No issues reported yet.</td></tr>
                            ) : recentIssues.map(issue => (
                                <tr key={issue.id}>
                                    <td style={{ fontWeight: 600 }}>{issue.title}</td>
                                    <td>{issue.category}</td>
                                    <td>@{issue.reportedBy}</td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{issue.date}</td>
                                    <td>{statusBadge(issue.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
