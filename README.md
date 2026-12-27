# ASOAGROTURÍ · Landing y Escuela virtual

> 🚧 **Proyecto en ajustes y remodelación.** El sitio funciona, pero el diseño, los textos y algunas funciones todavía pueden cambiar. No es la versión final.

Sitio web de **ASOAGROTURÍ**, la Asociación Agropecuaria y Turística de Productores del Campo de Ariguaní (Magdalena, Colombia). Reúne dos partes:

- **Landing:** presenta la asociación, su territorio y el proyecto *Fincas que Rinden*, e invita a posibles aliados.
- **Escuela virtual:** un programa gratuito de 180 lecciones cortas sobre finanzas y manejo de la finca, para familias campesinas.

## Estado actual

### Listo

**Landing**

- [x] Menú de escritorio y menú móvil
- [x] Secciones: portada, propósito, Nosotros, desafío, territorio, proyecto, financiación, transparencia y contacto
- [x] Nosotros con misión, visión, valores y órganos de gobierno
- [x] Tipografía Branding en todo el sitio
- [x] Diseño adaptable a celular, tablet y computador

**Escuela virtual**

- [x] 180 lecciones organizadas en 6 meses, con buscador
- [x] 20 calculadoras, juegos, listas de chequeo y preguntas
- [x] Quiz «¿En qué momento está su finca?» e indicador de sostenibilidad
- [x] Ingreso con nombre y celular, sin claves
- [x] Avance guardado en el navegador, separado por persona
- [x] Certificados descargables por lección, por mes y del programa completo

### En ajustes

- [ ] Revisión de textos, cifras y fotografías
- [ ] Reemplazar las dos imágenes de Unsplash de la landing por fotos propias
- [ ] Título e idioma en `src/index.html`
- [ ] Configurar las rutas para publicar en Vercel

### Por hacer

- [ ] Conectar el formulario de contacto a un servicio de envío (hoy abre el programa de correo del visitante)
- [ ] Enlazar la política de privacidad en el formulario
- [ ] Backend para conservar el avance de la escuela entre dispositivos

## Tecnologías

- Angular 22 y TypeScript
- HTML y CSS, sin librerías de estilos
- Vitest para las pruebas

## Instalación

Necesitas [Node.js](https://nodejs.org) 22.22.3 o superior de la serie 22, 24.15 o superior de la serie 24, o 26 en adelante.

```bash
git clone https://github.com/Mgroyes/asoagroturi-landing.git
cd asoagroturi-landing
npm install
npm start
```

Abre `http://localhost:4200` para ver la landing y `http://localhost:4200/escuela` para la escuela.

| Comando | Qué hace |
|---|---|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm test` | Ejecuta las pruebas |

## Estructura

```text
public/
├── assets/fonts/          Tipografía Branding
└── images/
    └── escuela/           Fotos de las lecciones
src/
├── styles.css             Fuentes y estilos base
└── app/
    ├── app.html           Menú y pie, comunes a todas las páginas
    ├── app.css            Colores, botones y estilos de la landing
    ├── app.routes.ts      Rutas principales
    ├── landing/           Contenido de la landing
    └── escuela/
        ├── paginas/       Portada, lección, quiz, indicador y certificado
        ├── componentes/   Calculadora, preguntas, juego, lista y glosario
        ├── datos/         Textos de las lecciones (m1.ts a m6.ts)
        ├── calculos.ts    Fórmulas de las calculadoras
        └── perfil.service.ts   Guardado del avance
```

### Rutas

| Ruta | Página |
|---|---|
| `/` | Landing |
| `/escuela` | Portada de la escuela |
| `/escuela/:leccion` | Lección, por ejemplo `/escuela/casa` |
| `/escuela/mi-etapa` | Quiz de etapa |
| `/escuela/indicador` | Indicador de sostenibilidad |
| `/escuela/certificado/:id` | Certificado |

## Datos de los estudiantes

La escuela no tiene servidor por el momento. El nombre, el celular y el avance se guardan solo en el navegador de cada persona (`localStorage`) y no se envían a nadie. Por eso:

- El avance no pasa de un dispositivo a otro.
- Se pierde si se borran los datos del navegador.
- Quien use el mismo equipo puede abrir el avance de otra persona, porque no hay clave.

## Despliegue

El proyecto está preparado para su publicación mediante:

- **GitHub:** almacenamiento y control de versiones del código fuente.
- **Vercel:** alojamiento y despliegue de la landing page.
- **Link:** https://asoagroturi-landing-qx9f.vercel.app/

## Contacto

correspondencia@asoagroturi.com · [asoagroturi.com](https://asoagroturi.com)

© 2026 Asoagroturí. Todos los derechos reservados.
