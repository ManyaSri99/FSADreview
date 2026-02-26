/**
 * LoginPage.jsx — Unified Auth page with Login + Register tabs
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Lock, Mail, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';

/* ── Helper input component (defined outside LoginPage to avoid re-mounting on every render) ── */
const AuthInput = ({ id, label, type = 'text', value, onChange, error, placeholder, icon: Icon, rightEl }) => (
    <div className="form-group">
        <label className="auth-form-label" htmlFor={id}>{label}</label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            {Icon && (
                <span style={{ position: 'absolute', left: 12, color: 'rgba(255,255,255,0.4)' }}>
                    <Icon size={16} />
                </span>
            )}
            <input
                id={id}
                type={type}
                className={`auth-form-control ${error ? 'error' : ''}`}
                style={{ paddingLeft: Icon ? '36px' : '14px', paddingRight: rightEl ? '40px' : '14px' }}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete="off"
            />
            {rightEl && (
                <span style={{ position: 'absolute', right: 12, color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>
                    {rightEl}
                </span>
            )}
        </div>
        {error && <div className="form-error" style={{ color: '#fca5a5' }}>{error}</div>}
    </div>
);

export default function LoginPage() {
    const { login, register } = useApp();
    const navigate = useNavigate();

    const [tab, setTab] = useState('login'); // 'login' | 'register'
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    /* ── Login form state ── */
    const [loginForm, setLoginForm] = useState({ username: '', password: '' });

    /* ── Register form state ── */
    const [regForm, setRegForm] = useState({ name: '', username: '', email: '', password: '', confirm: '' });

    /* ── Validation helpers ── */
    const validateLogin = () => {
        const e = {};
        if (!loginForm.username.trim()) e.username = 'Username is required.';
        if (!loginForm.password) e.password = 'Password is required.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const validateRegister = () => {
        const e = {};
        if (!regForm.name.trim()) e.name = 'Full name is required.';
        if (!regForm.username.trim()) e.username = 'Username is required.';
        if (regForm.username.length < 4) e.username = 'At least 4 characters.';
        if (!regForm.email.includes('@')) e.email = 'Valid email required.';
        if (regForm.password.length < 6) e.password = 'At least 6 characters.';
        if (regForm.password !== regForm.confirm) e.confirm = 'Passwords do not match.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ── Submit handlers ── */
    const handleLogin = async (e) => {
        e.preventDefault();
        if (!validateLogin()) return;
        setLoading(true);
        await new Promise(r => setTimeout(r, 600)); // simulate async
        const result = login(loginForm.username, loginForm.password);
        setLoading(false);
        if (result.ok) {
            navigate(result.role === 'admin' ? '/admin/dashboard' : '/user/services', { replace: true });
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validateRegister()) return;
        setLoading(true);
        await new Promise(r => setTimeout(r, 600));
        const ok = register(regForm.name, regForm.username, regForm.email, regForm.password);
        setLoading(false);
        if (ok) navigate('/user/services', { replace: true });
    };

    return (
        <main className="auth-page">
            <div className="auth-card">
                {/* Brand */}
                <div className="auth-brand">
                    <div className="auth-brand-icon">🏙️</div>
                    <h1>Smart City Portal</h1>
                    <p>Management System — v2.0</p>
                </div>

                {/* Tabs */}
                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
                        onClick={() => { setTab('login'); setErrors({}); }}
                        id="tab-login"
                    >
                        Sign In
                    </button>
                    <button
                        className={`auth-tab ${tab === 'register' ? 'active' : ''}`}
                        onClick={() => { setTab('register'); setErrors({}); }}
                        id="tab-register"
                    >
                        Register
                    </button>
                </div>

                {/* ── LOGIN FORM ── */}
                {tab === 'login' && (
                    <form onSubmit={handleLogin} noValidate>
                        <AuthInput
                            id="login-username"
                            label="Username"
                            value={loginForm.username}
                            onChange={e => setLoginForm(p => ({ ...p, username: e.target.value }))}
                            error={errors.username}
                            placeholder="admin / user1 / demo"
                            icon={User}
                        />
                        <AuthInput
                            id="login-password"
                            label="Password"
                            type={showPw ? 'text' : 'password'}
                            value={loginForm.password}
                            onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                            error={errors.password}
                            placeholder="Enter your password"
                            icon={Lock}
                            rightEl={
                                <span onClick={() => setShowPw(p => !p)}>
                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                </span>
                            }
                        />

                        {/* Demo credential hint */}
                        <div style={{
                            background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.25)',
                            borderRadius: '8px', padding: '10px 12px', marginBottom: '18px', fontSize: '0.77rem',
                            color: 'rgba(255,255,255,0.65)', lineHeight: 1.7,
                        }}>
                            <strong style={{ color: 'rgba(255,255,255,0.85)' }}>Demo Credentials</strong><br />
                            🔑 Admin: <code>admin</code> / <code>admin123</code><br />
                            👤 User:&nbsp; <code>user1</code> / <code>user123</code>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            style={{ justifyContent: 'center', padding: '12px' }}
                            disabled={loading}
                            id="login-submit-btn"
                        >
                            {loading ? '⏳ Signing in…' : '🚀 Sign In'}
                        </button>
                    </form>
                )}

                {/* ── REGISTER FORM ── */}
                {tab === 'register' && (
                    <form onSubmit={handleRegister} noValidate>
                        <AuthInput
                            id="reg-name"
                            label="Full Name"
                            value={regForm.name}
                            onChange={e => setRegForm(p => ({ ...p, name: e.target.value }))}
                            error={errors.name}
                            placeholder="Your full name"
                            icon={UserPlus}
                        />
                        <AuthInput
                            id="reg-username"
                            label="Username"
                            value={regForm.username}
                            onChange={e => setRegForm(p => ({ ...p, username: e.target.value }))}
                            error={errors.username}
                            placeholder="Choose a username"
                            icon={User}
                        />
                        <AuthInput
                            id="reg-email"
                            label="Email"
                            type="email"
                            value={regForm.email}
                            onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))}
                            error={errors.email}
                            placeholder="you@example.com"
                            icon={Mail}
                        />
                        <AuthInput
                            id="reg-password"
                            label="Password"
                            type={showPw ? 'text' : 'password'}
                            value={regForm.password}
                            onChange={e => setRegForm(p => ({ ...p, password: e.target.value }))}
                            error={errors.password}
                            placeholder="Min 6 characters"
                            icon={Lock}
                            rightEl={<span onClick={() => setShowPw(p => !p)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
                        />
                        <AuthInput
                            id="reg-confirm"
                            label="Confirm Password"
                            type="password"
                            value={regForm.confirm}
                            onChange={e => setRegForm(p => ({ ...p, confirm: e.target.value }))}
                            error={errors.confirm}
                            placeholder="Re-enter password"
                            icon={Lock}
                        />
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            style={{ justifyContent: 'center', padding: '12px' }}
                            disabled={loading}
                            id="register-submit-btn"
                        >
                            {loading ? '⏳ Creating account…' : '✅ Create Account'}
                        </button>
                    </form>
                )}
            </div>
        </main>
    );
}
