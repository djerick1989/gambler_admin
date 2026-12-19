// Etiqueta de Google (Google Analytics 4), con las mismas reglas que el píxel de Meta.
//
// Sirve para saber si los anuncios de YouTube y Google traen visitas y registros reales. Solo
// mide las visitas a las páginas públicas (inicio, registro, inicio de sesión, verificación de
// correo, textos legales) y el registro completado. Nunca se carga ni envía nada desde dentro de
// la app, y nunca se envían nombre, correo ni ningún otro dato de la persona.
//
// Google Signals y la personalización de anuncios van desactivados: el tema es de salud y las
// políticas de Google no permiten usar estas visitas para segmentar anuncios. En la propiedad de
// Analytics también está apagada la medición mejorada, para que Google no envíe por su cuenta
// vistas de página al cambiar de ruta dentro de la app, ni clics o formularios.
//
// El script de Google se descarga solo la primera vez que alguien entra a una página pública.

import { esRutaPublica } from './metaPixel';

export const GA4_MEASUREMENT_ID = 'G-8XF8PNQMTT';

// De la URL solo pasan los parámetros de campaña (utm_*) y los identificadores de clic de Google
// Ads. Así no viaja nunca, por ejemplo, el token del enlace de verificación de correo.
const PARAMS_PERMITIDOS = /^(utm_[a-z_]+|gclid|gbraid|wbraid)$/;

const urlLimpia = () => {
    const limpios = new URLSearchParams();
    new URLSearchParams(window.location.search).forEach((valor, clave) => {
        if (PARAMS_PERMITIDOS.test(clave)) limpios.append(clave, valor);
    });
    const query = limpios.toString();
    return window.location.origin + window.location.pathname + (query ? `?${query}` : '');
};

let cargado = false;

// Devuelve true si la etiqueta está lista para enviar eventos.
const cargar = () => {
    if (cargado) return true;
    if (typeof window === 'undefined' || !/^G-[A-Z0-9]+$/.test(GA4_MEASUREMENT_ID)) return false;
    cargado = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
    // Sin page_view automático: lo enviamos nosotros solo en rutas públicas.
    window.gtag('config', GA4_MEASUREMENT_ID, { send_page_view: false, page_location: urlLimpia() });
    return true;
};

export const trackPageView = (pathname) => {
    if (!esRutaPublica(pathname) || !cargar()) return;
    window.gtag('event', 'page_view', { page_location: urlLimpia(), page_title: document.title });
};

export const trackSignUp = () => {
    if (!cargar()) return;
    window.gtag('event', 'sign_up', { method: 'email', page_location: urlLimpia() });
};
