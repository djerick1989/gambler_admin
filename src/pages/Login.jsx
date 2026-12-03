import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { authService } from '../services/api';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { AppMock, PublicFooter, PublicHeader } from '../components/Public/PublicShell';
import { usePublicContent } from '../components/Public/usePublicContent';
import LegalLinks from '../components/LegalLinks';
import './Auth/auth.css';

const Login = () => {
    const { t } = useTranslation();
    const { c } = usePublicContent();
    const location = useLocation();
    const verifiedEmail = location.state?.verifiedEmail || '';
    const [formData, setFormData] = useState({ login: verifiedEmail, password: '', loginType: 0 });
    const [error, setError] = useState('');
    const [successMessage] = useState(location.state?.message || '');
    const [loading, setLoading] = useState(false);
    const { fetchUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await authService.signin(formData);
            await fetchUser();
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || t('login.error_default'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth">
            <PublicHeader page="login" />
            <main className="auth-main">
                <section className="auth-card" aria-labelledby="login-title">
                    <h1 id="login-title">{t('login.title')}</h1>
                    <p className="auth-card-sub">{t('login.subtitle')}</p>

                    {successMessage && <div className="auth-alert auth-alert-ok" role="status">{successMessage}</div>}
                    {error && <div className="auth-alert auth-alert-error" role="alert">{error}</div>}

                    <form onSubmit={handleSubmit} autoComplete="off" className="auth-form">
                        <div className="auth-field">
                            <label htmlFor="login-email">{t('login.email_user')}</label>
                            <div className="auth-input">
                                <Mail size={18} aria-hidden="true" />
                                <input
                                    id="login-email"
                                    type="email"
                                    name="login"
                                    autoComplete="email"
                                    placeholder={t('login.email_placeholder')}
                                    value={formData.login}
                                    onChange={(e) => setFormData({ ...formData, login: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-field">
                            <label htmlFor="login-password">{t('login.password')}</label>
                            <div className="auth-input">
                                <Lock size={18} aria-hidden="true" />
                                <input
                                    id="login-password"
                                    type="password"
                                    name="password"
                                    autoComplete="current-password"
                                    placeholder={t('login.password_placeholder')}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="lp-btn lp-btn-primario auth-submit" disabled={loading}>
                            {loading ? t('login.button_loading') : t('login.button')}
                            {!loading && <ArrowRight size={18} aria-hidden="true" />}
                        </button>
                    </form>

                    <div className="auth-links">
                        <Link to="/recovery-password">{t('login.forgot_password')}</Link>
                        <span>{t('login.no_account')} <Link to="/signup">{t('login.signup')}</Link></span>
                    </div>
                    <LegalLinks />
                </section>

                <aside className="auth-panel">
                    <h2>{c.auth.login.title}</h2>
                    <p>{c.auth.login.text}</p>
                    <AppMock compact />
                </aside>
            </main>
            <PublicFooter />
        </div>
    );
};

export default Login;
