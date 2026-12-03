import { useTranslation } from 'react-i18next';
import es from '../../pages/Landing/content/es';
import en from '../../pages/Landing/content/en';

// Textos de las páginas públicas (inicio, login y registro) en el idioma actual.
export const usePublicContent = () => {
    const { i18n } = useTranslation();
    const idioma = (i18n.resolvedLanguage || i18n.language || 'es').split('-')[0].toLowerCase();
    return { idioma, c: idioma === 'en' ? en : es };
};
