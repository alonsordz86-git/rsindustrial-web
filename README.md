# RS Industrial Web
Landing page corporativa para **RS Servicios Industriales**, construida en HTML/CSS/JS, con enfoque visual moderno, animaciones y lineamientos de identidad de marca.

## Estado actual
El proyecto ya incluye una versión funcional de la landing con:

- Diseño **full width**.
- Hero inicial tipo **full cover slider**.
- Navegación sticky con estado activo por sección.
- Sección de servicios con slider informativo.
- Sección de contacto con:
- Formulario estilizado (inputs transparentes con borde inferior).
- Mapa embebido de Google Maps con ubicación de la empresa.
- Botón flotante **Go to top**.
- Logotipo oficial integrado en navbar, hero y footer.
- Favicon isotipo generado desde el logo oficial.

## Stack y librerías
- HTML5
- CSS3
- JavaScript (vanilla)
- Bootstrap 5.3.3 (CDN)
- Font Awesome 6 (CDN)
- AOS (Animate On Scroll) (CDN)

## Estructura de archivos
```text
rsindustrial-web/
|-- index.html
|-- README.md
`-- assets/
    |-- css/
    |   `-- styles.css
    |-- js/
    |   `-- main.js
    `-- img/
        |-- logo-oficial-rs.png
        |-- rs-favicon-isotipo.png
        |-- apple-touch-icon.png
        |-- hero-cover-1.svg
        |-- hero-cover-2.svg
        |-- hero-cover-3.svg
        |-- service-substation.svg
        |-- service-thermo.svg
        |-- service-control.svg
        `-- ...
```

## Secciones implementadas en `index.html`
- `#inicio` Hero full cover con slider.
- `#indicadores` Métricas con contador animado.
- `#nosotros` Presentación y valores.
- `#servicios` Slider de servicios.
- `#proyectos` Tarjetas de capacidades/escenarios.
- `#contacto` CTA + formulario + mapa de ubicación.

## Branding y assets
- Logo principal en uso: `assets/img/logo-oficial-rs.png`
- Favicon isotipo: `assets/img/rs-favicon-isotipo.png`
- Apple touch icon: `assets/img/apple-touch-icon.png`

## Comportamiento JS (`assets/js/main.js`)
- Inicialización de AOS.
- Navbar con efecto al hacer scroll.
- Activación de links de menú según sección visible.
- Animación de contadores en viewport.
- Lógica del botón flotante Go to top.
- Año dinámico en footer.

## Cómo ejecutar
Este proyecto es estático. Puedes abrir `index.html` directamente o levantar un servidor local.

Ejemplo con VS Code + Live Server:
1. Abrir la carpeta del proyecto.
2. Click derecho en `index.html`.
3. `Open with Live Server`.

## Pendientes recomendados
- Conectar el formulario a un servicio real (Formspree / EmailJS / backend propio).
- Optimizar imágenes para performance (WebP/AVIF).
- Añadir políticas SEO avanzadas (Open Graph, schema.org).
- Revisar accesibilidad AA (contraste y navegación por teclado en todos los componentes).
