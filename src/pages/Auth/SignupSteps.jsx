import React from 'react';
import { Check } from 'lucide-react';
import { usePublicContent } from '../../components/Public/usePublicContent';

// Panel verde con los pasos para crear la cuenta. Lo usan el registro (paso 1) y la confirmación
// del correo (paso 2), para que quien se registra vea en qué punto va.
const SignupSteps = ({ current = 0 }) => {
    const { c } = usePublicContent();
    return (
        <aside className="auth-panel">
            <h2>{c.auth.signup.title}</h2>
            <ol className="auth-steps">
                {c.auth.signup.steps.map((paso, indice) => {
                    const estado = indice < current ? 'done' : indice === current ? 'current' : '';
                    return (
                        <li key={paso.title} className={estado} aria-current={indice === current ? 'step' : undefined}>
                            <span className="auth-num">
                                {indice < current ? <Check size={18} aria-hidden="true" /> : indice + 1}
                            </span>
                            <strong>{paso.title}</strong>
                            <span>{paso.text}</span>
                        </li>
                    );
                })}
            </ol>
            <ul className="auth-notes">
                {c.hero.notes.map((nota) => <li key={nota}><Check size={16} aria-hidden="true" />{nota}</li>)}
            </ul>
        </aside>
    );
};

export default SignupSteps;
