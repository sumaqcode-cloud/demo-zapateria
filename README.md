# Plantilla 13 - Zapatería / Calzado

Plantilla cálida y funcional para zapaterías, tiendas de calzado y accesorios. Enfocada en la exhibición de calzado, filtros por categoría y consultas por WhatsApp.

## 🚀 Características

- **Diseño cálido y funcional:** tonos café y crema con detalles en naranja.
- **Fotografías locales:** imágenes de calzado y taller incluidas en el proyecto, sin depender de internet.
- **Catálogo de calzado:** zapatillas, formales, infantil y deportes con filtros rápidos.
- **Consulta de talla:** el formulario abre WhatsApp con los datos ya redactados.
- **100% local:** sin CDN, sin Google Fonts y sin iframes. Se puede abrir con doble clic en `index.html`.
- **Mapa local:** se dibuja con un SVG; el botón «Cómo llegar» abre Google Maps solo cuando el usuario lo pulsa.
- **Autogestionable:** todo el contenido se edita desde `config/site-config.js`.
- **Responsive:** menú móvil, grillas adaptables y soporte para `prefers-reduced-motion`.

## 📁 Estructura

```
13-zapateria-template/
├── index.html
├── config/
│   └── site-config.js      # Datos del negocio, productos y promociones
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js             # Configuración, menú y WhatsApp
│   ├── catalog.js          # Categorías, productos, filtros y promos
│   └── contact.js          # Formulario de consulta
└── assets/
    ├── logo/favicon.svg
    └── images/
        ├── hero/hero.jpg
        ├── about/taller.jpg
        ├── categories/*.jpg
        ├── products/*.jpg
        ├── gallery/promo-zapatillas.jpg
        └── map.svg
```

## ✏️ Cómo personalizar

1. **Datos del negocio:** edita `config/site-config.js` (nombre, teléfono, WhatsApp, dirección, horarios, redes y textos).
2. **Productos y categorías:** agrega o modifica objetos en `categories` y `products`. La imagen debe apuntar a un archivo dentro de `assets/images/`.
3. **Imágenes:** la plantilla incluye fotografías locales de muestra (descargadas de Pexels, con licencia libre) en formato `.jpg`. Para usar tus propias fotos:
   - Guarda tus fotos en la carpeta correspondiente dentro de `assets/images/`.
   - Actualiza la ruta en `site-config.js` (por ejemplo `assets/images/products/mi-producto.jpg`).
   - Las imágenes se recortan automáticamente con `object-fit: cover`; lo ideal es 4:3 para categorías, 3:2 para hero y taller, y 4:5 para productos.
4. **Promociones:** edita el arreglo `promotions`. Si lo dejas vacío, la sección no se muestra.
5. **Redes sociales:** deja vacío (`''`) cualquier red que no uses y no se renderizará.

## 📱 WhatsApp

Los botones y el formulario abren `wa.me` con el mensaje preparado. Esto es lo único que necesita conexión a internet; el resto del sitio funciona sin conexión.

## 📷 Créditos de las fotografías

Las imágenes de muestra provienen de [Pexels](https://www.pexels.com/license/) y se pueden usar gratis, incluso en proyectos comerciales. Están descargadas dentro de `assets/images/`, así que la página no necesita internet para mostrarlas. Puedes reemplazarlas por fotos propias en cualquier momento.

## 🖼️ Favicon

El favicon es local (`assets/logo/favicon.svg`). Puedes reemplazarlo por un `.png` o `.ico` actualizando la etiqueta `<link rel="icon">` en `index.html`.

---

Diseñado por **Sumaq Code Studio**
