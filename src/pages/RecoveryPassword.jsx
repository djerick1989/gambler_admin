import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import { ArrowRight, KeyRound, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PublicFooter, PublicHeader } from '../components/Public/PublicShell';
import './Auth/auth.css';

const RecoveryPassword = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await authService.recoveryPassword({ email });
            setSent(true);
            setTimeout(() => navigate('/reset-password', { state: { email } }), 2000);
        } catch (err) {
            setError(err.response?.data?.message || t('recovery.error_default'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth">
            <PublicHeader page="login" />
            <main className="auth-main auth-main-single">
                <section className="auth-card" aria-labelledby="recovery-title">
                    <span className="auth-card-icon"><KeyRound size={26} aria-hidden="true" /></span>
                    <h1 id="recovery-title">{t('recovery.title')}</h1>
                    <p className="auth-card-sub">{t('recovery.subtitle')}</p>

                    {sent && <div className="auth-alert auth-alert-ok" role="status">{t('recovery.sent_subtitle')}</div>}
                    {error && <div className="auth-alert auth-alert-error" role="alert">{error}</div>}

                    {!sent && (
                        <form onSubmit={handleSubmit} className="auth-form">
                            <div className="auth-field">
                                <label htmlFor="recovery-email">{t('recovery.email_label')}</label>
                                <div className="auth-input">
                                    <Mail size={18} aria-hidden="true" />
                                    <input
                                        id="recovery-email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder={t('recovery.email_placeholder')}
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="lp-btn lp-btn-primario auth-submit" disabled={loading}>
                                {loading ? t('recovery.button_loading') : t('recovery.button')}
                                {!loading && <ArrowRight size={18} aria-hidden="true" />}
                            </button>
                        </form>
                    )}

                    <div className="auth-links">
                        <Link to="/login">{t('recovery.back_login')}</Link>
                    </div>
                </section>
            </main>
            <PublicFooter />
        </div>
    );
};

export default RecoveryPassword;
