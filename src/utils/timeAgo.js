// Fecha relativa ("Hace 11 horas" / "11 hours ago") que usan los posts y sus comentarios.
// Pasado un mes se muestra la fecha completa.
export const timeAgo = (dateString, language = 'es') => {
    if (!dateString) return "";

    // El backend manda las fechas en UTC sin sufijo: hay que marcarlas como UTC.
    const normalizedDate = dateString.endsWith('Z') || dateString.includes('+')
        ? dateString
        : `${dateString.replace(' ', 'T')}Z`;

    const date = new Date(normalizedDate);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    const isEs = (language || '').substring(0, 2).toLowerCase() === 'es';

    // Fechas en el futuro por desfase de reloj
    if (diffInSeconds < 0) {
        return isEs ? 'Recién ahora' : 'Just now';
    }

    if (diffInSeconds < 60) {
        const val = Math.max(1, Math.floor(diffInSeconds));
        if (isEs) return `Hace ${val} ${val === 1 ? 'segundo' : 'segundos'}`;
        return `${val} ${val === 1 ? 'second' : 'seconds'} ago`;
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
        if (isEs) return `Hace ${diffInMinutes} ${diffInMinutes === 1 ? 'minuto' : 'minutos'}`;
        return `${diffInMinutes} ${diffInMinutes === 1 ? 'minute' : 'minutes'} ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
        if (isEs) return `Hace ${diffInHours} ${diffInHours === 1 ? 'hora' : 'horas'}`;
        return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
        if (isEs) return `Hace ${diffInDays} ${diffInDays === 1 ? 'día' : 'días'}`;
        return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
    }

    if (diffInDays < 30) {
        const diffInWeeks = Math.floor(diffInDays / 7);
        if (isEs) return `Hace ${diffInWeeks} ${diffInWeeks === 1 ? 'semana' : 'semanas'}`;
        return `${diffInWeeks} ${diffInWeeks === 1 ? 'week' : 'weeks'} ago`;
    }

    return date.toLocaleDateString(isEs ? 'es' : 'en', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};
