/**
 * Catalog JS - 13 Zapatería Template
 * Renderiza categorías, productos, filtros y promociones.
 */

let catalogConfig = null;

document.addEventListener('DOMContentLoaded', () => {
    catalogConfig = window.siteConfig || null;
    if (!catalogConfig) return;

    renderCategories(catalogConfig);
    renderPromotions(catalogConfig);
    initFilters(catalogConfig);
});

function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
}

function getCategoryName(config, id) {
    const category = (config.categories || []).find((item) => item.id === id);
    return category ? category.name : id;
}

function setFilter(filter) {
    if (!catalogConfig) return;

    renderProducts(catalogConfig, filter);

    document.querySelectorAll('.filter-btn').forEach((button) => {
        const isActive = button.getAttribute('data-filter') === filter;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
}

function renderCategories(config) {
    const container = document.getElementById('categories-list');
    if (!container || !Array.isArray(config.categories)) return;

    container.innerHTML = config.categories.map((category) => `
        <a class="category-card" href="#productos" data-category="${escapeHtml(category.id)}">
            <div class="category-media">
                <img src="${escapeHtml(category.image)}" alt="${escapeHtml(category.name)}"
                     loading="lazy" width="400" height="300">
            </div>
            <div class="category-body">
                <h3>${escapeHtml(category.name)}</h3>
                <span class="category-link">Ver modelos</span>
            </div>
        </a>
    `).join('');

    container.querySelectorAll('[data-category]').forEach((card) => {
        card.addEventListener('click', (event) => {
            event.preventDefault();
            setFilter(card.getAttribute('data-category'));

            const productsSection = document.getElementById('productos');
            if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function renderProducts(config, filter) {
    const container = document.getElementById('products-list');
    if (!container || !Array.isArray(config.products)) return;

    const products = filter === 'all'
        ? config.products
        : config.products.filter((product) => product.category === filter);

    if (products.length === 0) {
        container.innerHTML = '<p class="empty-state">No hay productos disponibles en esta categoría.</p>';
        return;
    }

    container.innerHTML = products.map((product) => {
        const categoryName = getCategoryName(config, product.category);
        const price = product.price ? `S/ ${escapeHtml(product.price)}` : 'Consultar';

        return `
            <article class="product-card">
                <div class="product-image">
                    <img src="${escapeHtml(product.image)}"
                         alt="${escapeHtml(product.name)}"
                         loading="lazy" width="600" height="500">
                </div>
                <div class="product-body">
                    <span class="product-cat">${escapeHtml(categoryName)}</span>
                    <h3>${escapeHtml(product.name)}</h3>
                    <p class="product-desc">${escapeHtml(product.description)}</p>
                    <div class="product-footer">
                        <span class="product-price">${price}</span>
                        <a href="https://wa.me/51945625991" target="_blank" rel="noopener" class="btn-buy-ws"
                           data-whatsapp="product"
                           data-product="${escapeHtml(product.name)}"
                           aria-label="Consultar ${escapeHtml(product.name)} por WhatsApp">WhatsApp</a>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function initFilters(config) {
    const container = document.querySelector('.filter-controls');
    if (!container) return;

    const allButton = container.querySelector('[data-filter="all"]');
    if (allButton) {
        allButton.addEventListener('click', () => setFilter('all'));
    }

    const usedCategories = [...new Set((config.products || []).map((product) => product.category))];

    usedCategories.forEach((categoryId) => {
        const category = (config.categories || []).find((item) => item.id === categoryId);
        if (!category) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'filter-btn';
        button.dataset.filter = categoryId;
        button.textContent = category.name;
        button.addEventListener('click', () => setFilter(categoryId));
        container.appendChild(button);
    });

    setFilter('all');
}

function renderPromotions(config) {
    const container = document.getElementById('promos-list');
    if (!container || !Array.isArray(config.promotions) || config.promotions.length === 0) return;

    container.innerHTML = config.promotions.map((promotion) => `
        <article class="promo-card">
            <div class="promo-media">
                <img src="${escapeHtml(promotion.image)}" alt="${escapeHtml(promotion.title)}"
                     loading="lazy" width="1200" height="600">
            </div>
            <div class="promo-content">
                <p class="eyebrow">Promoción</p>
                <h3>${escapeHtml(promotion.title)}</h3>
                <p>${escapeHtml(promotion.description)}</p>
                ${promotion.validUntil ? `<p class="promo-valid">${escapeHtml(promotion.validUntil)}</p>` : ''}
                <a href="https://wa.me/51945625991" target="_blank" rel="noopener" class="button button-primary" data-whatsapp="promo">Aprovechar oferta</a>
            </div>
        </article>
    `).join('');
}
