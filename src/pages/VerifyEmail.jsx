import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { ArrowRight, MailCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PublicFooter, PublicHeader } from '../components/Public/PublicShell';
import SignupSteps from './Auth/SignupSteps';
import './Auth/auth.css';

const VerifyEmail = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const [code, setCode] = useState('');
    // El correo llega desde el registro. Si la persona recarga o abre la página directamente, no lo
    // tenemos: en ese caso le pedimos que lo escriba en vez de dejarla sin forma de confirmar.
    const correoConocido = location.state?.email || sessionStorage.getItem('pendingVerificationEmail') || '';
    const [email, setEmail] = useState(correoConocido);
    const [error, setError] = useState('');
    const [aviso, setAviso] = useState('');
    const [loading, setLoading] = useState(false);
    const [reenviando, setReenviando] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setAviso('');
        setLoading(true);
        try {
            await authService.verifyEmail({ email, code });
            sessionStorage.removeItem('pendingVerificationEmail');
            navigate('/login', {
                state: {
                    message: t('verify.success_message'),
                    verifiedEmail: email
                }
            });
        } catch (err) {
            setError(err.response?.data?.message || t('verify.error_default'));
        } finally {
            setLoading(false);
        }
    };

    const resendCode = async () => {
        setError('');
        setAviso('');
        setReenviando(true);
        try {
            await authService.resendVerificationCode({ email });
            setAviso(t('verify.resend_success'));
        } catch {
            setError(t('verify.resend_error'));
        } finally {
            setReenviando(false);
        }
    };

    return (
        <div className="auth">
            <PublicHeader page="login" />
            <main className="auth-main">
                <section className="auth-card" aria-labelledby="verify-title">
                    <span className="auth-card-icon"><MailCheck size={26} aria-hidden="true" /></span>
                    <h1 id="verify-title">{t('verify.title')}</h1>
                    <p className="auth-card-sub">
                        {correoConocido ? t('verify.subtitle', { email: correoConocido }) : t('verify.subtitle_no_email')}
                    </p>

                    {aviso && <div className="auth-alert auth-alert-ok" role="status">{aviso}</div>}
                    {error && <div className="auth-alert auth-alert-error" role="alert">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        {!correoConocido && (
                            <div className="auth-field">
                                <label htmlFor="verify-email">{t('verify.email_label')}</label>
                                <input id="verify-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                        )}
                        <div className="auth-field auth-code">
                            <label htmlFor="verify-code">{t('verify.code_label')}</label>
                            <input
                                id="verify-code"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                required
                                placeholder={t('verify.placeholder')}
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="lp-btn lp-btn-primario auth-submit" disabled={loading}>
                            {loading ? t('verify.button_loading') : t('verify.button')}
                            {!loading && <ArrowRight size={18} aria-hidden="true" />}
                        </button>
                    </form>

                    <div className="auth-links">
                        <span>{t('verify.resend_hint')}</span>
                        <span>
                            <button type="button" className="auth-linkbtn" onClick={resendCode} disabled={reenviando || !email}>
                                {reenviando ? t('verify.resending') : t('verify.resend')}
                            </button>
                        </span>
                    </div>
                </section>

                <SignupSteps current={1} />
            </main>
            <PublicFooter />
        </div>
    );
};

export default VerifyEmail;
