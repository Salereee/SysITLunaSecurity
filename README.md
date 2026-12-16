<p align="center">
  <img alt="SysIT Luna Security: Seguridad electrónica y videovigilancia en Tijuana" src="docs/img/portada.jpg" width="100%">
</p>

<h1 align="center">SysIT Luna Security</h1>

<p align="center"><b>Seguridad electrónica y videovigilancia en Tijuana</b></p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-663399?style=flat-square&logo=css&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-b8a200?style=flat-square&logo=javascript&logoColor=white">
  <img alt="Responsive" src="https://img.shields.io/badge/Responsive-275c84?style=flat-square&logo=googlechrome&logoColor=white">
</p>

## Sobre el proyecto

Sitio de **SysIT Luna Security**: instalación de cámaras de seguridad, videovigilancia, control de acceso y redes en Tijuana. Incluye un catálogo de productos y una página de aliados, con asesoría y cotización por WhatsApp.

Es un sitio estático, hecho con HTML, CSS y JavaScript, sin frameworks ni proceso de build.

## Secciones

| Sección | Contenido |
| --- | --- |
| **Inicio** | Servicios, nosotros, aliados, tienda y contacto |
| **Productos** | Catálogo: kits de cámaras, cámaras ColorVu, videoporteros y control de asistencia |
| **Aliados** | Marcas y aliados estratégicos |

## En computadora

<p align="center">
  <img alt="SysIT Luna Security en computadora" src="docs/img/escritorio.jpg" width="100%">
</p>

## En celular

<p align="center">
  <img alt="SysIT Luna Security en celular: tres pantallas" src="docs/img/celular.jpg" width="100%">
</p>

## Tecnologías

- HTML5, CSS3 y JavaScript sin frameworks ni proceso de build: una hoja de estilos (`css/sysit.css`) y un script ligero (`js/sysit.js`).
- Diseño adaptable a celular, tableta y computadora, con los colores del logotipo.
- Accesible: navegación con teclado, enlace para saltar al contenido, textos alternativos y respeto a "reducir movimiento".
- SEO técnico: títulos y descripciones por página, canonical, Open Graph, datos estructurados (LocalBusiness, FAQPage y BreadcrumbList), `robots.txt` y `sitemap.xml`.
- Cotizador que arma el mensaje de WhatsApp.
- Cabeceras de seguridad y caché en `_headers` (Cloudflare Pages).
- Publicado en dominio propio: sysitseguridad.com.mx.

## Estructura

```
SysITLunaSecurity/
├── index.html              # Inicio: servicios, clientes, productos, cotizador y preguntas
├── productos.html          # Catálogo
├── afiliados.html          # Clientes y marcas
├── 404.html                # Página no encontrada
├── css/sysit.css           # Estilos
├── js/sysit.js             # Menú, animaciones al hacer scroll y cotizador
├── img/                    # Imágenes en WebP (dos tamaños cada una)
├── _headers                # Cabeceras para Cloudflare Pages
├── robots.txt
├── sitemap.xml
└── docs/                   # Imágenes de este README
```

## Cambiar una imagen

Cada foto vive en `img/` en dos tamaños (por ejemplo `alarmas-480.webp` y `alarmas-960.webp`). Para reemplazarla, guarda la nueva en WebP con el mismo nombre y los mismos anchos.

## Créditos

Desarrollado por Salereee. Logotipos, fotografías y textos del negocio pertenecen a SysIT Luna Security.
