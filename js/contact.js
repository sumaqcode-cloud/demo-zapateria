/**
 * Contact JS - 13 Zapatería Template
 * Envía la consulta del formulario directamente a WhatsApp.
 */

document.addEventListener('DOMContentLoaded', initContactForm);

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;

    if (!form || !config) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const service = String(data.get('service') || '').trim();
        const detail = String(data.get('message') || '').trim();

        const intro = (config.messages && config.messages.order) || 'Hola, deseo realizar una consulta.';
        const message = [
            intro,
            '',
            '*Consulta de talla:*',
            `• Cliente: ${name}`,
            `• Calzado: ${service}`,
            `• Talla / comentarios: ${detail}`
        ].join('\n');

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

        // Se abre en el mismo gesto del usuario para que el navegador no lo bloquee.
        window.open(url, '_blank', 'noopener');
        form.reset();
    });
}
