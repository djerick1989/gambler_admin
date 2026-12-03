import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { authService } from '../services/api';
import { ArrowRight, Check, Facebook, Twitter, Chrome, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PublicFooter, PublicHeader } from '../components/Public/PublicShell';
import { usePublicContent } from '../components/Public/usePublicContent';
import LegalLinks from '../components/LegalLinks';
import './Auth/auth.css';

/**
 * Codigos que devuelve el servidor traducidos a algo que una persona pueda leer.
 *
 * El servidor manda codigos y no frases a proposito: distingue si lo repetido es el correo o el
 * apodo, para poder decir cual de los dos hay que cambiar. Lo que faltaba era esta tabla, asi que
 * el codigo salia tal cual a la pantalla.
 *
 * Se conserva la frase antigua "user already exists" porque puede seguir llegando de instalaciones
 * que aun no se hayan actualizado.
 */
const SIGNUP_ERROR_KEYS = {
    'email_already_registered': 'signup.errors.email_taken',
    'nickname_already_taken': 'signup.errors.nickname_taken',
    'nickname_taken': 'signup.errors.nickname_taken',
    'nickname already in use': 'signup.errors.nickname_taken',
    'user already exists': 'signup.errors.user_exists'
};

/**
 * Reconoce un codigo interno: mayusculas, numeros y guiones bajos, sin espacios.
 *
 * Sirve de red de seguridad. Si manana el servidor anade un codigo que no este en la tabla, es
 * preferible un mensaje generico a soltarle CODIGO_EN_MAYUSCULAS a quien intenta registrarse.
 */
const esCodigoInterno = (texto) => /^[A-Z0-9_]+$/.test(texto.trim());

const SHOW_SOCIAL_SIGNUP = false;

const Signup = () => {
    const { t, i18n } = useTranslation();
    const { c } = usePublicContent();
    const location = useLocation();
    const [formData, setFormData] = useState({
        name: '',
        nickName: '',
        email: '',
        password: '',
        confirmPassword: '',
        languageCode: i18n.language ? i18n.language.toUpperCase() : 'ES',
        loginType: 0
    });

    React.useEffect(() => {
        setFormData(prev => ({ ...prev, languageCode: i18n.language ? i18n.language.toUpperCase() : 'ES' }));
    }, [i18n.language]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    React.useEffect(() => {
        if (location.state?.error) {
            setError(location.state.error);
            navigate(location.pathname, { replace: true });
        }
    }, [location.pathname, location.state, navigate]);

    // El aviso va encima del formulario; al pulsar "Crear cuenta" la persona está al final, así que
    // lo traemos a la vista para que no parezca que el botón no hizo nada.
    const alertaRef = React.useRef(null);
    React.useEffect(() => {
        if (error) alertaRef.current?.scrollIntoView({ block: 'center' });
    }, [error]);

    const updateField = (field) => (event) => {
        event.currentTarget.setCustomValidity('');
        setFormData(prev => ({ ...prev, [field]: event.target.value }));
    };

    const handleInvalidField = (event) => {
        const input = event.currentTarget;

        if (input.validity.valueMissing) {
            input.setCustomValidity(t('signup.validation.required'));
            return;
        }

        if (input.validity.typeMismatch) {
            input.setCustomValidity(t('signup.validation.email'));
            return;
        }

        input.setCustomValidity('');
    };

    const handleSocialSignup = (provider) => {
        setError('');
        window.location.href = authService.getExternalLoginUrl(
            provider,
            i18n.language ? i18n.language.toUpperCase() : 'ES'
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.password !== formData.confirmPassword) {
            setError(t('signup.password_mismatch'));
            return;
        }
        setLoading(true);
        try {
            await authService.signup(formData);
            sessionStorage.setItem('pendingVerificationEmail', formData.email);
            navigate('/verify-email', { state: { email: formData.email } });
        } catch (err) {
            const payload = err.response?.data;
            const backendMessage = payload?.errorMessage || payload?.message || (typeof payload?.data === 'string' ? payload.data : null);
            const normalizedMessage = backendMessage?.trim().toLowerCase();
            const translationKey = SIGNUP_ERROR_KEYS[normalizedMessage];

            if (translationKey) {
                setError(t(translationKey));
            } else if (backendMessage && !esCodigoInterno(backendMessage)) {
                setError(backendMessage);
            } else {
                setError(t('signup.error_default'));
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth">
            <PublicHeader page="signup" />
            <main className="auth-main">
                <section className="auth-card" aria-labelledby="signup-title">
                    <h1 id="signup-title">{t('signup.title')}</h1>
                    <p className="auth-card-sub">{t('signup.subtitle')}</p>

                    {error && <div ref={alertaRef} className="auth-alert auth-alert-error" role="alert">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="auth-field">
                            <label htmlFor="signup-nick">{c.auth.signup.nickname} <span className="auth-req" aria-hidden="true">*</span></label>
                            <input id="signup-nick" type="text" required autoComplete="username" value={formData.nickName} onInvalid={handleInvalidField} onChange={updateField('nickName')} aria-describedby="signup-nick-hint" />
                            <span id="signup-nick-hint" className="auth-hint">{c.auth.signup.nicknameHint}</span>
                        </div>
                        <div className="auth-field">
                            <label htmlFor="signup-name">{t('signup.name')}</label>
                            <input id="signup-name" type="text" autoComplete="name" value={formData.name} onChange={updateField('name')} />
                        </div>
                        <div className="auth-field">
                            <label htmlFor="signup-email">{t('signup.email')} <span className="auth-req" aria-hidden="true">*</span></label>
                            <input id="signup-email" type="email" required autoComplete="email" value={formData.email} onInvalid={handleInvalidField} onChange={updateField('email')} />
                        </div>
                        <div className="auth-row">
                            <div className="auth-field">
                                <label htmlFor="signup-password">{t('signup.password')} <span className="auth-req" aria-hidden="true">*</span></label>
                                <input id="signup-password" type="password" required autoComplete="new-password" value={formData.password} onInvalid={handleInvalidField} onChange={updateField('password')} />
                            </div>
                            <div className="auth-field">
                                <label htmlFor="signup-confirm">{t('signup.confirm')} <span className="auth-req" aria-hidden="true">*</span></label>
                                <input id="signup-confirm" type="password" required autoComplete="new-password" value={formData.confirmPassword} onInvalid={handleInvalidField} onChange={updateField('confirmPassword')} />
                            </div>
                        </div>
                        <button type="submit" className="lp-btn lp-btn-primario auth-submit" disabled={loading}>
                            {loading ? t('signup.button_loading') : t('signup.button')}
                            {!loading && <ArrowRight size={18} aria-hidden="true" />}
                        </button>

                    {SHOW_SOCIAL_SIGNUP && (
                        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{t('signup.or_social')}</div>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                <button type="button" className="btn-social" aria-label={t('signup.social_facebook')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--bg-card)' }} onClick={() => handleSocialSignup('facebook')}>
                                    <Facebook size={20} color="#1877F2" />
                                </button>
                                <button type="button" className="btn-social" aria-label={t('signup.social_google')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--bg-card)' }} onClick={() => handleSocialSignup('google')}>
                                    <Chrome size={20} color="#DB4437" />
                                </button>
                                <button type="button" className="btn-social" aria-label={t('signup.social_x')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--bg-card)' }} onClick={() => handleSocialSignup('x')}>
                                    <Twitter size={20} color="#000000" />
                                </button>
                                <button type="button" className="btn-social" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--bg-card)' }} onClick={() => console.log('Apple login')}>
                                    <Smartphone size={20} color="#000000" />
                                </button>
                            </div>
                        </div>
                    )}
                    </form>

                    <div className="auth-links">
                        <span>{t('signup.has_account')} <Link to="/login">{t('signup.login')}</Link></span>
                    </div>
                    <LegalLinks variant="signup" />
                </section>

                <aside className="auth-panel">
                    <h2>{c.auth.signup.title}</h2>
                    <ol className="auth-steps">
                        {c.auth.signup.steps.map((paso, indice) => (
                            <li key={paso.title}>
                                <span className="auth-num">{indice + 1}</span>
                                <strong>{paso.title}</strong>
                                <span>{paso.text}</span>
                            </li>
                        ))}
                    </ol>
                    <ul className="auth-notes">
                        {c.hero.notes.map((nota) => <li key={nota}><Check size={16} aria-hidden="true" />{nota}</li>)}
                    </ul>
                </aside>
            </main>
            <PublicFooter />
        </div>
    );
};

export default Signup;
