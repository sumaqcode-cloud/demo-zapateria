/**
 * Configuración central del sitio.
 * Edita este archivo para personalizar la plantilla sin tocar el HTML.
 * Todo funciona de forma local: no hay dependencias externas obligatorias.
 */
window.siteConfig = {
    businessName: 'Zapatería Piel Suave',
    tagline: 'Calidad y confort para tus pies.',

    // Contacto
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'atencion@pelsueve.pe',
    address: 'Av. Ejército 101, Arequipa',
    city: 'Arequipa, Perú',

    // Imágenes principales (reemplázalas por tus propias fotos cuando quieras)
    heroImage: 'assets/images/hero/zapatilla-piedras.webp',
    heroImageAlt: 'Colección de zapatillas en exhibición en Zapatería Piel Suave',
    aboutImage: 'assets/images/about/taller.jpg',
    aboutImageAlt: 'Artesano trabajando el cuero en el taller de Zapatería Piel Suave',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Av.%20Ej%C3%A9rcito%20101%2C%20Arequipa%2C%20Per%C3%BA&t=&z=16&ie=UTF8&iwloc=&output=embed',

    // El mapa se muestra localmente; este enlace solo se abre si el usuario lo pulsa
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Av.+Ej%C3%A9rcito+101%2C+Arequipa%2C+Per%C3%BA',

    // Horarios
    schedule: [
        ['Lunes - Sábado', '9:00 a.m. - 8:00 p.m.'],
        ['Domingos', 'Cerrado']
    ],
    scheduleSummary: 'Lun - Sáb: 9 AM - 8 PM',

    // Redes sociales (deja vacío lo que no uses)
    social: {
        facebook: 'https://facebook.com/zapateriapelsueve',
        instagram: 'https://instagram.com/zapateriapelsueve',
        tiktok: ''
    },

    aboutText: 'Zapatería Piel Suave ha calzado a generaciones de familias con calzado de alta calidad y diseños cómodos. Nuestra misión es ofrecer el calzado perfecto para cada ocasión, combinando estilo, durabilidad y precio justo.',
    footerText: 'Calidad y confort en cada paso.',

    categories: [
        { id: 'zapatillas', name: 'Zapatillas y Sneakers', image: 'assets/images/categories/zapatillas.jpg' },
        { id: 'formales', name: 'Zapatos Formales', image: 'assets/images/categories/formales.jpg' },
        { id: 'infantil', name: 'Infantil y Primeros Pasos', image: 'assets/images/categories/infantil.jpg' },
        { id: 'deportes', name: 'Deportes y Running', image: 'assets/images/categories/deportes.jpg' }
    ],

    products: [
        {
            name: 'Zapatillas Runner Pro',
            category: 'deportes',
            description: 'Diseño ligero, suela de goma antideslizante y amortiguación superior.',
            price: '180.00',
            image: 'assets/images/products/zapatillas-deporte.jpg',
            featured: true
        },
        {
            name: 'Zapato Formal Negro',
            category: 'formales',
            description: 'Cuero genuino, suela de cuero y acabados en costura europea.',
            price: '150.00',
            image: 'assets/images/products/zapato-formal.jpg',
            featured: true
        },
        {
            name: 'Zapatillas Infantiles First Step',
            category: 'infantil',
            description: 'Suela flexible y materiales transpirables para el correcto desarrollo.',
            price: '95.00',
            image: 'assets/images/products/zapatillas-infantil.jpg',
            featured: true
        },
        {
            name: 'Sneakers Urbanos Premium',
            category: 'zapatillas',
            description: 'Diseño urbano limitado, materiales premium y suela de caucho.',
            price: '220.00',
            image: 'assets/images/products/sneakers-premium.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Oferta Bimestral',
            description: '20% de descuento en toda la colección de zapatillas y sneakers.',
            image: 'assets/images/gallery/promo-zapatillas.jpg',
            validUntil: 'Válido hasta el 31 de diciembre'
        }
    ],

    messages: {
        general: 'Hola, deseo información sobre modelos y tallas.',
        order: 'Hola, deseo agendar una consulta de talla.',
        product: 'Hola, deseo consultar por el modelo: ',
        promo: 'Hola, deseo aprovechar la promoción vigente.'
    }
};
