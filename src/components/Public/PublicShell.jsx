import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import LanguageSwitcher from '../LanguageSwitcher';
import { usePublicContent } from './usePublicContent';
import './public.css';

// Piezas comunes de las páginas públicas (inicio, login y registro): la cabecera, el pie y la
// maqueta de la app. Están juntas para que pasar de una página a otra no se sienta como cambiar de
// sitio.

// `page` dice en qué página estamos, para no mostrar un botón que lleve a la misma página.
export const PublicHeader = ({ page = 'landing' }) => {
    const { c } = usePublicContent();
    return (
        <header className="lp-header">
            <Link to="/" className="lp-brand">
                <img src="/assets/logo_gambler.png" alt="" />
                <span>Ludopata</span>
            </Link>
            <nav className="lp-nav">
                <LanguageSwitcher style={{ position: 'relative', top: 'auto', right: 'auto' }} />
                {page === 'landing' && <Link to="/login" className="lp-nav-login">{c.nav.login}</Link>}
                {page === 'signup'
                    ? <Link to="/login" className="lp-btn lp-btn-secundario lp-nav-cta">{c.nav.login}</Link>
                    : <Link to="/signup" className="lp-btn lp-btn-primario lp-nav-cta">{c.nav.signup}</Link>}
            </nav>
        </header>
    );
};

export const PublicFooter = () => {
    const { c } = usePublicContent();
    return (
        <footer className="lp-footer">
            <p className="lp-safety"><ShieldAlert size={18} aria-hidden="true" />{c.safety}</p>
            <div className="lp-footer-row">
                <span>© {new Date().getFullYear()} {c.footer.rights}</span>
                <nav>
                    <Link to="/legal/terms">{c.footer.terms}</Link>
                    <Link to="/legal/privacy">{c.footer.privacy}</Link>
                    <Link to="/legal/refunds">{c.footer.refunds}</Link>
                    <a href="mailto:info@ludopata.org">info@ludopata.org</a>
                </nav>
            </div>
        </footer>
    );
};

// Maqueta de la app hecha con HTML: así pesa poco y se traduce con el resto.
export const AppMock = ({ compact = false }) => {
    const { c } = usePublicContent();
    return (
        <div className={compact ? 'lp-mock lp-mock-compact' : 'lp-mock'} aria-hidden="true">
            <div className="lp-mock-card lp-mock-main">
                <div className="lp-mock-row">
                    <div>
                        <span className="lp-mock-label">{c.mock.days}</span>
                        <strong className="lp-mock-big">{c.mock.daysValue}</strong>
                    </div>
                    <img src="/assets/logo_gambler.png" alt="" className="lp-mock-coin" />
                </div>
                <span className="lp-mock-label">{c.mock.debt} · {c.mock.debtValue}</span>
                <div className="lp-mock-bar"><span style={{ width: c.mock.debtValue }} /></div>
                <div className="lp-mock-commit">
                    <span className="lp-mock-label">{c.mock.commitment}</span>
                    <p>{c.mock.commitmentText}</p>
                </div>
            </div>
            <div className="lp-mock-card lp-mock-post">
                <div className="lp-mock-author"><span className="lp-mock-avatar">M</span>{c.mock.postAuthor}</div>
                <p>{c.mock.post}</p>
            </div>
            <span className="lp-mock-sample">{c.mock.sample}</span>
        </div>
    );
};
