import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PublicFooter, PublicHeader } from '../components/Public/PublicShell';
import './Auth/auth.css';

const ResetPassword = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    // El correo llega desde "Recuperar contraseña". Si la persona recarga la página, se pierde: en
    // ese caso el campo queda editable para que pueda escribirlo y no se quede atascada.
    const correoConocido = location.state?.email || '';
    const [formData, setFormData] = useState({
        email: correoConocido,
        code: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.newPassword !== formData.confirmPassword) {
            setError(t('reset_password.error_mismatch'));
            return;
        }
        setLoading(true);
        try {
            const payload = {
                email: formData.email,
                code: formData.code,
                newPassword: formData.newPassword
            };
            await authService.resetPassword(payload);
            // El aviso de éxito se muestra en el login, con el correo ya escrito.
            navigate('/login', { state: { message: t('reset_password.success'), verifiedEmail: formData.email } });
        } catch (err) {
            setError(err.response?.data?.message || t('reset_password.error_default'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth">
            <PublicHeader page="login" />
            <main className="auth-main auth-main-single">
                <section className="auth-card" aria-labelledby="reset-title">
                    <span className="auth-card-icon"><LockKeyhole size={26} aria-hidden="true" /></span>
                    <h1 id="reset-title">{t('reset_password.title')}</h1>
                    <p className="auth-card-sub">{t('reset_password.subtitle')}</p>

                    {error && <div className="auth-alert auth-alert-error" role="alert">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="auth-field">
                            <label htmlFor="reset-email">{t('reset_password.email_sent')}</label>
                            <input
                                id="reset-email"
                                type="email"
                                required
                                autoComplete="email"
                                value={formData.email}
                                disabled={Boolean(correoConocido)}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="auth-field auth-code">
                            <label htmlFor="reset-code">{t('reset_password.code')}</label>
                            <input
                                id="reset-code"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                required
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value.replace(/\D/g, '') })}
                                placeholder={t('reset_password.code_placeholder')}
                            />
                        </div>
                        <div className="auth-row">
                            <div className="auth-field">
                                <label htmlFor="reset-new">{t('reset_password.new_password')}</label>
                                <input id="reset-new" type="password" required autoComplete="new-password" value={formData.newPassword} onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })} />
                            </div>
                            <div className="auth-field">
                                <label htmlFor="reset-confirm">{t('reset_password.confirm_password')}</label>
                                <input id="reset-confirm" type="password" required autoComplete="new-password" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} />
                            </div>
                        </div>
                        <button type="submit" className="lp-btn lp-btn-primario auth-submit" disabled={loading}>
                            {loading ? t('reset_password.button_loading') : t('reset_password.button')}
                            {!loading && <ArrowRight size={18} aria-hidden="true" />}
                        </button>
                    </form>

                    <div className="auth-links">
                        <Link to="/recovery-password">{t('reset_password.request_new')}</Link>
                        <Link to="/login">{t('recovery.back_login')}</Link>
                    </div>
                </section>
            </main>
            <PublicFooter />
        </div>
    );
};

export default ResetPassword;
