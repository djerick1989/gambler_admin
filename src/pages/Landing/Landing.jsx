import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, HeartHandshake, Lightbulb, MessageCircle, ShieldAlert, Target, Users, WalletCards } from 'lucide-react';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import es from './content/es';
import en from './content/en';
import './landing.css';

// Página de inicio pública: la ve quien abre ludopata.org sin sesión (por ejemplo, desde un
// anuncio). Explica qué es Ludopata, qué incluye cada plan y lleva a crear la cuenta. Quien ya
// tiene sesión no la ve: entra directo a la app (ver RootGate en App.jsx).

const CONTENIDO = { es, en };
const ICONOS = { users: Users, wallet: WalletCards, target: Target, lightbulb: Lightbulb, message: MessageCircle, heart: HeartHandshake };

const BotonRegistro = ({ children, variante = 'primario' }) => (
    <Link to="/signup" className={`lp-btn lp-btn-${variante}`}>
        {children}
        <ArrowRight size={18} aria-hidden="true" />
    </Link>
);

const Lista = ({ items }) => (
    <ul className="lp-checks">
        {items.map((item) => (
            <li key={item}><Check size={18} aria-hidden="true" />{item}</li>
        ))}
    </ul>
);

const Landing = () => {
    const { i18n } = useTranslation();
    const idioma = (i18n.resolvedLanguage || i18n.language || 'es').split('-')[0].toLowerCase();
    const c = CONTENIDO[idioma] || CONTENIDO.es;

    useEffect(() => {
        document.title = idioma === 'en' ? 'Ludopata · Quit gambling with support' : 'Ludopata · Deja de apostar con apoyo';
        return () => { document.title = 'Ludopata'; };
    }, [idioma]);

    return (
        <div className="lp">
            <header className="lp-header">
                <Link to="/" className="lp-brand">
                    <img src="/assets/logo_gambler.png" alt="" />
                    <span>Ludopata</span>
                </Link>
                <nav className="lp-nav">
                    <LanguageSwitcher style={{ position: 'relative', top: 'auto', right: 'auto' }} />
                    <Link to="/login" className="lp-nav-login">{c.nav.login}</Link>
                    <Link to="/signup" className="lp-btn lp-btn-primario lp-nav-cta">{c.nav.signup}</Link>
                </nav>
            </header>

            <section className="lp-hero">
                <div className="lp-hero-copy">
                    <p className="lp-kicker">{c.hero.kicker}</p>
                    <h1>{c.hero.title}</h1>
                    <p className="lp-lead">{c.hero.subtitle}</p>
                    <div className="lp-actions">
                        <BotonRegistro>{c.hero.cta}</BotonRegistro>
                        <Link to="/login" className="lp-btn lp-btn-secundario">{c.hero.secondary}</Link>
                    </div>
                    <ul className="lp-notes">
                        {c.hero.notes.map((nota) => <li key={nota}><Check size={16} aria-hidden="true" />{nota}</li>)}
                    </ul>
                </div>

                {/* Maqueta de la app hecha con HTML: así pesa poco y se traduce con el resto. */}
                <div className="lp-mock" aria-hidden="true">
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
            </section>

            <section className="lp-section">
                <h2>{c.features.title}</h2>
                <div className="lp-features">
                    {c.features.items.map((item) => {
                        const Icono = ICONOS[item.icon];
                        return (
                            <article key={item.title} className="lp-feature">
                                <span className="lp-feature-icon"><Icono size={22} aria-hidden="true" /></span>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="lp-section lp-steps-band">
                <h2>{c.steps.title}</h2>
                <ol className="lp-steps">
                    {c.steps.items.map((paso, indice) => (
                        <li key={paso.title}>
                            <span className="lp-step-num">{indice + 1}</span>
                            <h3>{paso.title}</h3>
                            <p>{paso.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="lp-section" id="planes">
                <h2>{c.plans.title}</h2>
                <div className="lp-plans">
                    <article className="lp-plan">
                        <h3>{c.plans.free.name}</h3>
                        <p className="lp-plan-price"><strong>{c.plans.free.price}</strong></p>
                        <Lista items={c.plans.free.items} />
                    </article>
                    <article className="lp-plan lp-plan-premium">
                        <h3>{c.plans.premium.name}</h3>
                        <p className="lp-plan-price">
                            <span>{c.plans.premium.from}</span> <strong>{c.plans.premium.price}</strong> <span>{c.plans.premium.per}</span>
                        </p>
                        <p className="lp-plan-note">{c.plans.premium.note}</p>
                        <Lista items={c.plans.premium.items} />
                        <div className="lp-periods">
                            {c.plans.periods.map((periodo) => (
                                <div key={periodo.name}>
                                    <span>{periodo.name}</span>
                                    <strong>{periodo.price}</strong>
                                    <small>{periodo.detail}</small>
                                </div>
                            ))}
                        </div>
                    </article>
                </div>
                <p className="lp-fine">{c.plans.fine}</p>
                <div className="lp-center"><BotonRegistro>{c.plans.cta}</BotonRegistro></div>
            </section>

            <section className="lp-section lp-faq">
                <h2>{c.faq.title}</h2>
                {c.faq.items.map((item) => (
                    <details key={item.q}>
                        <summary>{item.q}</summary>
                        <p>{item.a}</p>
                    </details>
                ))}
            </section>

            <section className="lp-closing">
                <h2>{c.closing.title}</h2>
                <p>{c.closing.text}</p>
                <BotonRegistro variante="claro">{c.closing.cta}</BotonRegistro>
            </section>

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
        </div>
    );
};

export default Landing;
