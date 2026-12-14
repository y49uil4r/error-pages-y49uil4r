// ============================================================
// Copyright (c) 2026 y49uil4r. All Rights Reserved.
// Code licensed under MIT.
// ============================================================

// ============================================================
// 1. Inicializar iconos de Lucide (si están cargados)
// ============================================================
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// ============================================================
// 2. Configurar CTA Principal (Back to hub / Back to home)
// ============================================================
const ctaLink = document.getElementById('cta-link');
if (ctaLink) {
    // Si el HTML no tiene un href válido, forzamos el fallback a "/"
    const currentHref = ctaLink.getAttribute('href');
    if (!currentHref || currentHref === '#') {
        ctaLink.setAttribute('href', '/');
    }
}

// ============================================================
// 3. Configurar CTA Secundario (Report a broken link)
// ============================================================
const reportLink = document.getElementById('report-link');
if (reportLink) {
    // Obtenemos el código de error desde el título (ej. "404 — Page Not Found")
    // o desde el badge si tiene un ID específico (te recomiendo añadirlo)
    const errorCode = document.title.split(' ')[0] || 'Error';
    
    const subject = encodeURIComponent(`Broken link report - ${errorCode}`);
    const body = encodeURIComponent(
        `Hi,\n\nI encountered an error (${errorCode}) on the following page:\n` +
        `${window.location.href}\n\n` +
        `Additional details:\n\n` +
        `Thanks.`
    );
    
    // Actualizamos el mailto dinámicamente con el contexto de la página actual
    reportLink.setAttribute('href', `mailto:report@y49uil4r.com?subject=${subject}&body=${body}`);
}

// ============================================================
// 4. Lógica opcional: Auto-redirección (útil para 503 o 504)
// ============================================================
// Si en tu HTML añades un atributo `data-auto-redirect` o similar,
// este script podría manejar la redirección. Ejemplo:
/*
const redirectUrl = document.body.dataset.redirectUrl;
if (redirectUrl) {
    setTimeout(() => {
        window.location.href = redirectUrl;
    }, 5000); // Redirige después de 5 segundos
}
*/