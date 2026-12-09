/**
 * Main JS - 13 Zapatería Template
 * Funciones generales: configuración, menú móvil y enlaces de WhatsApp.
 */

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    const config = window.siteConfig || {};
    loadConfig(config);
    initMobileMenu();
    initWhatsAppLinks(config);
    updateFooterYear();
}

function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
}

function loadConfig(config) {
    // Textos
    document.querySelectorAll('[data-config]').forEach((element) => {
        const key = element.getAttribute('data-config');
        if (config[key] !== undefined && config[key] !== null) {
            element.textContent = config[key];
        }
    });

    // Imágenes
    document.querySelectorAll('[data-image]').forEach((image) => {
        const key = image.getAttribute('data-image');
        if (config[key]) image.src = config[key];

        const altKey = image.getAttribute('data-image-alt');
        if (altKey && config[altKey]) image.alt = config[altKey];
    });

    // Teléfono
    document.querySelectorAll('[data-phone-link]').forEach((link) => {
        if (config.phone) link.href = `tel:${config.phone}`;
    });

    // Horarios del pie de página
    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && Array.isArray(config.schedule)) {
        scheduleList.innerHTML = config.schedule.map((item) => `
            <li><span>${escapeHtml(item[0])}</span><span>${escapeHtml(item[1])}</span></li>
        `).join('');
    }

    // Redes sociales
    const socialWrap = document.getElementById('social-links');
    if (socialWrap && config.social) {
        const labels = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok' };
        Object.keys(config.social).forEach((network) => {
            const url = config.social[network];
            if (!url) return;

            const link = document.createElement('a');
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = labels[network] || network;
            socialWrap.appendChild(link);
        });
    }

    // Mapa local (sin iframes ni servicios externos)
    const mapWrap = document.getElementById('map-wrap');
    if (mapWrap) {
        const mapLink = config.mapLink || '#';
        mapWrap.innerHTML = `
            <div class="map-card">
                <div class="map-visual">
                    <img src="${escapeHtml(config.mapImage || 'assets/images/map.svg')}"
                         alt="Mapa de ubicación de ${escapeHtml(config.businessName || 'la zapatería')}" loading="lazy">
                </div>
                <div class="map-info">
                    <p class="eyebrow">Visítanos</p>
                    <h3>${escapeHtml(config.businessName || 'Nuestra tienda')}</h3>
                    <p>${escapeHtml(config.address || '')}</p>
                    <p class="map-schedule">${escapeHtml(config.scheduleSummary || '')}</p>
                    <a class="button button-primary" href="${escapeHtml(mapLink)}"
                       target="_blank" rel="noopener noreferrer">Cómo llegar</a>
                </div>
            </div>
        `;
    }
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    const setMenu = (open) => {
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
        setMenu(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('active')) {
            setMenu(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) setMenu(false);
    });
}

function initWhatsAppLinks(config) {
    // Delegación de eventos: funciona también con productos y promos generados por JS.
    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;

        const trigger = event.target.closest('[data-whatsapp]');
        if (!trigger) return;

        event.preventDefault();

        const type = trigger.getAttribute('data-whatsapp');
        const messages = config.messages || {};
        const base = messages[type] || messages.general || 'Hola, deseo información.';
        const product = trigger.getAttribute('data-product');
        const message = type === 'product' && product ? base + product : base;

        if (!config.whatsapp) return;

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener');
    });
}

function updateFooterYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) yearElement.textContent = new Date().getFullYear();
}
