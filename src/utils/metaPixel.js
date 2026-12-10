// Píxel de Meta, limitado a las páginas públicas del sitio.
//
// Sirve para saber si los anuncios de Facebook e Instagram traen visitas y registros reales. Por
// eso solo mide dos cosas: las visitas a las páginas públicas (inicio, registro, inicio de sesión,
// textos legales) y el registro completado. Nunca se carga ni envía nada desde dentro de la app,
// donde están las deudas, recaídas y demás registros personales, y nunca se envían nombre, correo
// ni ningún otro dato de la persona.
//
// El script de Meta se descarga solo la primera vez que alguien entra a una página pública. Quien
// llega con sesión iniciada directo a la app no lo descarga nunca.

export const META_PIXEL_ID = '2346709289387644';

// Rutas públicas donde se permite medir. Cualquier otra ruta queda fuera.
const RUTAS_PUBLICAS = [/^\/$/, /^\/signup\/?$/, /^\/login\/?$/, /^\/verify-email\/?$/, /^\/legal(\/.*)?$/];

export const esRutaPublica = (pathname) => RUTAS_PUBLICAS.some((re) => re.test(pathname));

let cargado = false;

const cargar = () => {
    if (cargado || typeof window === 'undefined') return;
    cargado = true;

    // Fragmento base de Meta, sin el PageView automático: lo enviamos nosotros solo en rutas públicas.
    !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
        t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    // Sin esto, Meta enviaría un PageView en cada cambio de ruta de la app (también dentro de la
    // sesión) y recogería datos de botones y formularios por su cuenta.
    window.fbq.disablePushState = true;
    window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
    window.fbq('init', META_PIXEL_ID);
};

export const trackPageView = (pathname) => {
    if (!esRutaPublica(pathname)) return;
    cargar();
    window.fbq('track', 'PageView');
};

export const trackCompleteRegistration = () => {
    cargar();
    window.fbq('track', 'CompleteRegistration');
};
