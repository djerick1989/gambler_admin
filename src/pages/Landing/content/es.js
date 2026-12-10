// Textos de la página de inicio pública (la que ve quien llega a ludopata.org sin sesión, por
// ejemplo desde un anuncio). Mantener en sintonía con content/en.js.
//
// Ojo con lo que se promete aquí: tiene que coincidir con los Términos (Ludopata no es un
// tratamiento ni atiende emergencias, el apoyo del equipo es Premium) y con los límites reales del
// plan gratis (SubscriptionAccessService en la API). Los anuncios de Meta revisan también la página
// a la que llevan, así que nada de "¿eres ludópata?" ni frases que den por hecho la situación del
// lector.

const es = {
    nav: { login: 'Iniciar sesión', signup: 'Crear cuenta gratis' },
    hero: {
        kicker: 'Comunidad y herramientas para dejar las apuestas',
        title: 'Dejar de apostar es más fácil cuando no lo haces a solas',
        subtitle: 'Ludopata reúne a personas que quieren dejar el juego y a sus familias. Ordena tus deudas, marca tus compromisos, prepárate para los momentos difíciles y habla con gente que entiende lo que vives.',
        cta: 'Crear cuenta gratis',
        secondary: 'Ya tengo cuenta',
        notes: ['Gratis para empezar', 'Sin tarjeta', 'Participas con un nombre de usuario']
    },
    mock: {
        days: 'Días sin apostar',
        daysValue: '23',
        debt: 'Deuda pagada',
        debtValue: '38%',
        commitment: 'Mi compromiso',
        commitmentText: 'Borré las apps de apuestas y le pedí a mi hermana que me acompañe con el dinero.',
        post: 'Hoy se cumplen tres semanas. Gracias a todos los que me respondieron el sábado.',
        postAuthor: 'maria_r',
        sample: 'Ejemplo ilustrativo'
    },
    features: {
        title: 'Qué encuentras en Ludopata',
        items: [
            { icon: 'users', title: 'Una comunidad que entiende', text: 'Comparte cómo vas, lee a quienes ya pasaron por lo mismo y pide ánimo cuando lo necesites.' },
            { icon: 'wallet', title: 'Tus deudas, con números claros', text: 'Registra lo que debes y cada pago. Ver cómo baja la deuda ayuda a no buscar recuperarla apostando.' },
            { icon: 'target', title: 'Compromisos y recaídas', text: 'Escribe por qué quieres dejarlo, marca tus compromisos y, si recaes, regístralo para entender qué pasó.' },
            { icon: 'lightbulb', title: 'Estrategias que funcionan', text: 'Ideas de la comunidad para los momentos de riesgo: el día de pago, un partido, una mala noticia.' },
            { icon: 'message', title: 'Asistente a cualquier hora', text: 'Un asistente virtual para hablar cuando llegan las ganas de apostar, de día o de noche.' },
            { icon: 'heart', title: 'Apoyo de nuestro equipo', text: 'Con Premium puedes pedir que una persona del equipo te acompañe en la conversación.' }
        ]
    },
    steps: {
        title: 'Cómo empezar',
        items: [
            { title: 'Crea tu cuenta', text: 'Solo necesitas tu correo y un nombre de usuario. Es gratis.' },
            { title: 'Escribe tu primer compromiso', text: 'Por qué quieres dejarlo y qué vas a hacer cuando lleguen las ganas.' },
            { title: 'Preséntate en la comunidad', text: 'Un "hola" basta. Alguien te va a responder.' }
        ]
    },
    plans: {
        title: 'Empieza gratis. Pasa a Premium cuando quieras',
        free: {
            name: 'Gratis',
            price: '$0',
            items: ['Comunidad: hasta 10 publicaciones', 'Registro de deudas y pagos', '1 compromiso y 1 registro de recaída', 'Ver las estrategias de la comunidad', '1 conversación con el asistente']
        },
        premium: {
            name: 'Premium',
            price: '$5',
            per: 'al mes',
            note: 'O $4 al mes si eliges el plan anual ($48 al año).',
            items: ['Todo lo del plan gratis, sin límites', 'Apoyo de una persona de nuestro equipo', 'Crear y compartir estrategias', 'Todas las autoevaluaciones', 'Conversaciones ilimitadas con el asistente']
        },
        // Precios de Stripe en modo real. Si cambian allí, cambiarlos aquí también.
        periods: [
            { name: 'Mensual', price: '$5', detail: 'al mes' },
            { name: 'Trimestral', price: '$14', detail: '$4.67 al mes' },
            { name: 'Semestral', price: '$27', detail: '$4.50 al mes' },
            { name: 'Anual', price: '$48', detail: '$4 al mes' }
        ],
        fine: 'Tu primera suscripción incluye 7 días extra. Se renueva sola y puedes cancelar cuando quieras desde la app; mantienes Premium hasta el final del periodo pagado.',
        cta: 'Crear cuenta gratis'
    },
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Ludopata es un tratamiento?', a: 'No. Es una comunidad y un conjunto de herramientas de autoayuda. No reemplaza la atención de profesionales de la salud; si lo necesitas, te animamos a buscarla también.' },
            { q: '¿Los demás van a saber quién soy?', a: 'En la comunidad apareces con tu nombre de usuario. Tus deudas, recaídas, compromisos y autoevaluaciones solo los ves tú.' },
            { q: '¿Puedo unirme si quien apuesta es alguien de mi familia?', a: 'Sí. Ludopata también es para familiares y amigos que quieren entender lo que pasa y saber cómo acompañar.' },
            { q: '¿Cuánto cuesta?', a: 'Puedes usar Ludopata gratis. Premium cuesta $5 al mes, o menos si eliges un plan más largo. No necesitas tarjeta para crear tu cuenta.' },
            { q: '¿Puedo cancelar Premium?', a: 'Sí, cuando quieras y desde la propia app. No se te vuelve a cobrar y conservas Premium hasta que termine el periodo que pagaste.' },
            { q: '¿Qué hacen con mis datos?', a: 'Los usamos solo para darte el servicio. No los vendemos ni los compartimos con casas de apuestas, anunciantes o entidades financieras.' }
        ]
    },
    closing: {
        title: 'El primer paso puede ser hoy',
        text: 'Crea tu cuenta, escribe tu primer compromiso y preséntate. No tienes que tenerlo todo resuelto para empezar.',
        cta: 'Crear cuenta gratis'
    },
    // Panel lateral del login y del registro.
    auth: {
        login: {
            title: 'Qué bueno verte de nuevo',
            text: 'Tus compromisos, tus deudas y la comunidad siguen donde los dejaste.'
        },
        signup: {
            title: 'Así empiezas',
            steps: [
                { title: 'Crea tu cuenta', text: 'Tu correo, un nombre de usuario y una contraseña.' },
                { title: 'Confirma tu correo', text: 'Te enviamos un código para verificarlo.' },
                { title: 'Escribe tu primer compromiso', text: 'Y preséntate en la comunidad cuando quieras.' }
            ],
            nickname: 'Nombre de usuario',
            nicknameHint: 'Así te verán en la comunidad.'
        }
    },
    safety: 'Ludopata no atiende emergencias. Si estás en peligro o piensas en hacerte daño, llama a los servicios de emergencia de tu país.',
    footer: { terms: 'Términos', privacy: 'Privacidad', refunds: 'Reembolsos', rights: 'Ludopata, LLC' }
};

export default es;
