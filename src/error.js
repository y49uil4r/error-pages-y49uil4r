// ============================================================
// Copyright (c) 2026 y49uil4r. All Rights Reserved.
// Code licensed under MIT.
// ============================================================

// ============================================================
// 0. Utilidades: TLD raíz según el host actual
// ============================================================
function getRootTld(hostname = window.location.hostname) {
    if (hostname === 'y49uil4r.dev' || hostname.endsWith('.y49uil4r.dev')) return 'dev';
    if (hostname === 'y49uil4r.com' || hostname.endsWith('.y49uil4r.com')) return 'com';
    return 'dev'; // fallback para localhost / preview / otros
}

const rootTld = getRootTld();
const contactEmail = `hello@y49uil4r.${rootTld}`;
const reportEmail  = `report@y49uil4r.${rootTld}`;
const ecosystemUrl = `https://y49uil4r.${rootTld}/`;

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
    const errorCode = document.title.split(' ')[0] || 'Error';

    const subject = encodeURIComponent(`Broken link report - ${errorCode}`);
    const body = encodeURIComponent(
        `Hi,\n\nI encountered an error (${errorCode}) on the following page:\n` +
        `${window.location.href}\n\n` +
        `Additional details:\n\n` +
        `Thanks.`
    );

    reportLink.setAttribute('href', `mailto:${reportEmail}?subject=${subject}&body=${body}`);
}

// ============================================================
// 4. Rewrite footer links based on active root TLD
// ============================================================
const contactLink = document.getElementById('contact-link');
if (contactLink) {
    contactLink.setAttribute('href', `mailto:${contactEmail}`);
}

const ecosystemLink = document.getElementById('ecosystem-link');
if (ecosystemLink) {
    ecosystemLink.setAttribute('href', ecosystemUrl);
}

// ============================================================
// 5. Update copyright year dynamically
// ============================================================
const yearEl = document.getElementById('copyright-year');
if (yearEl) {
    yearEl.textContent = `© ${new Date().getFullYear()}`;
}