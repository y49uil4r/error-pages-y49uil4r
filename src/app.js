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
// Centralized ecosystem configuration
// ============================================================
const ecosystem = [
    { domain: 'me.y49uil4r.com', name: 'About me', icon: 'user' },
    { domain: 'books.y49uil4r.dev', name: 'My Books', icon: 'book-open' },
    { domain: 'notes.y49uil4r.com', name: 'Notes', icon: 'notebook-text' },
    { domain: 'github.com/orgs/y49-lab/discussions/', name: 'Discuss', icon: 'messages-square'},
    { domain: 'toolbox.y49uil4r.dev', name: 'Toolbox', icon: 'toolbox'},
    { domain: 'github.com/orgs/y49-lab', name: 'Lab', icon: 'flask-conical' },
    { domain: 'port.y49uil4r.dev', name: 'Portfolio', icon: 'briefcase' },
    { domain: 'services.y49uil4r.com', name: 'Services', icon: 'life-buoy' },
    { domain: 'status.y49uil4r.dev', name: 'Status', icon: 'activity'}
];

const currentHost = window.location.hostname;

// ============================================================
// Detect organization based on domain
// ============================================================
const getOrganization = () => {
    if (currentHost.includes('lab-loc.dev')) {
        return 'lab-local';
    }
    return 'y49uil4r';
};

// ============================================================
// Exact match + subdomains
// ============================================================
const currentService = ecosystem.find(s =>
    currentHost === s.domain || currentHost.endsWith('.' + s.domain)
) || {
    domain: currentHost,
    name: 'hub',
    desc: 'I build fast, secure systems — and teach people to understand them. <span class="inline-block px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md text-[12px] font-semibold">Fast & Secure by Design.</span>'
};

// ============================================================
// Inject content based on detected subdomain
// ============================================================
const org = getOrganization();

document.getElementById('page-title').innerText = `${currentService.name} [ ${org} ]`;
document.getElementById('service-title').innerHTML = `${currentService.name} <span class="text-blue-600">[ ${org} ]</span>`;
document.getElementById('service-desc').innerHTML = currentService.desc;

// ============================================================
// Render dynamic menu
// ============================================================
const linksContainer = document.getElementById('ecosystem-links');
ecosystem.forEach(item => {
    const isCurrent = currentHost === item.domain || currentHost.endsWith('.' + item.domain);
    const a = document.createElement('a');
    a.href = `https://${item.domain}`;
    a.className = `flex items-center justify-between p-2 rounded-lg transition-all ${
        isCurrent
        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

    a.innerHTML = `
        <div class="flex items-center gap-2">
            <i data-lucide="${item.icon}" class="w-4 h-4 ${isCurrent ? 'text-white' : 'text-blue-600'}"></i>
            <span>${item.name}</span>
        </div>
        <span class="text-[10px] font-mono opacity-80">${isCurrent ? 'Current' : '↗'}</span>
    `;
    linksContainer.appendChild(a);
});

// ============================================================
// Rewrite footer links based on active root TLD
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
// Update copyright year dynamically
// ============================================================
const yearEl = document.getElementById('copyright-year');
if (yearEl) {
    yearEl.textContent = `© ${new Date().getFullYear()}`;
}

// ============================================================
// Initialize Lucide icons
// ============================================================
lucide.createIcons();