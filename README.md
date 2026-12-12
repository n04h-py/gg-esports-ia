# GG eSports · Proyecto con IA (PEC 6)

Segunda versión de la web de **GG eSports**, un centro gaming y comunidad gamer en Granada, desarrollada con apoyo de IA y revisada por Noa. Es un proyecto académico: el local es ficticio. Esta versión no sustituye al proyecto manual, que es el proyecto final.

- **Diseño (Figma, PEC 3):** _pegar aquí el enlace_
- **Repositorio (GitHub):** _pegar aquí el enlace_
- **Proyecto manual (PEC 4 y 5):** [repositorio](https://github.com/n04h-py/GGeSports) · [web publicada](https://ggsesports.netlify.app)

## Qué hay en el proyecto

### Páginas (7, con navegación entre ellas)
| Página | Contenido |
|---|---|
| `index.html` | Hero, presentación, juegos con filtros y modal (7 juegos con su logo) |
| `comunidad.html` | Qué ofrece la comunidad, retos activos, carrusel de fotos, ranking, mejores jugadas, Discord y preguntas frecuentes |
| `local.html` | Galería con lightbox, sección «Explora el setup» y zonas del local |
| `torneos.html` | Torneos semanales de Valorant, EA FC y League of Legends con filtro, modal e inscripción |
| `reservas.html` | Tarifas por pestañas, solicitud de sesión en 3 pasos con calendario, horario y contacto |
| `login.html` | Inicio de sesión y registro (demo) |
| `perfil.html` | Horas jugadas, posición en el ranking, subir jugadas, juegos favoritos |

```mermaid
flowchart LR
  I[Inicio] --- C[Comunidad] --- L[El local] --- T[Torneos] --- R[Tarifas y reservas]
  I --> J[Juegos]
  C --> RK[Ranking y jugadas]
  C --> LG[Login / registro] --> P[Perfil]
  T --> R
```

### Funcionalidades con JavaScript
- Partículas de fondo que reaccionan al ratón, botones magnéticos, parallax del hero e inclinación de tarjetas.
- Loader con el logo, barra de progreso de scroll, botón de volver arriba y menú responsive.
- Filtros (juegos, torneos y tarifas), modales con navegación por teclado y lightbox de galería.
- Carrusel con arrastre y «Explora el setup».
- Reserva en 3 pasos con calendario mensual real, validación y horario del local (martes a domingo, 12:00-14:00 y 17:00-00:00; se edita en `js/data/horario.js`).
- Cuentas de usuario (demo): registro, login, perfil, ranking por horas, subida de jugadas con votos y juegos favoritos.

### Estructura
```
index.html, comunidad.html, local.html, torneos.html, reservas.html, login.html, perfil.html
css/styles.css
js/animations/   particles.js, reveal.js
js/components/   ui.js, modal.js, widgets.js, booking.js, auth.js
js/interactions/ pointer.js
js/data/         horario.js
assets/          img (logo y logos de juegos), icons
PLAN.md · AGENTS.md · agents/ · skills/ · .gitignore · .gitattributes
```

## Qué es real y qué es demo
- **Real:** tarifas, contacto, retos, torneos semanales y preguntas frecuentes, copiados de la web manual. El horario lo definió Noa.
- **Demo, sin backend:** las reservas no se envían ni se confirman; las cuentas, jugadas y ranking se guardan solo en el navegador (localStorage, contraseña con PBKDF2). No es autenticación segura.
- **Ejemplo:** las fotos son de Unsplash, enlazadas desde su CDN. Las horas jugadas las registraría el local; en la demo se suman a mano desde un panel de pruebas.
- **Pendiente (aviso «Web en desarrollo»):** Discord, redes sociales y aviso legal.
- **No incluido:** estadísticas inventadas (miembros, valoraciones, ranking de ejemplo), GSAP, Three.js, Lottie, Swiper y SCSS.

## Cómo se ha trabajado con IA

### Herramientas
Claude (Anthropic): generación de HTML, CSS, JavaScript, textos y documentación; búsqueda de fotos en Unsplash.

### Prompts principales
1. Prompt de dirección creativa: marca, secciones, estilo visual, SEO, reservas y perfil gamer.
2. Segundo prompt, más interactivo: partículas, filtros, modales, carruseles, setup interactivo y reservas por pasos.
3. Peticiones de montaje según la rúbrica (Git, plan, agentes, skills, README).
4. Iteraciones concretas: pasar la ciudad a Granada, quitar etiquetas de los juegos, añadir GTA VI, usar los datos reales de la web manual, calendario y horario, fotos y cuentas de usuario.

### Partes generadas con IA
Todo el código inicial: las 7 páginas, `styles.css`, los módulos de JavaScript, los textos y los archivos `.md`.

### Cambios y decisiones de Noa
- Ciudad: Granada (el primer prompt decía Málaga).
- Juegos sin etiqueta de «por confirmar» y con GTA VI añadido; logos propios.
- Logo oficial en cabecera, loader y favicon.
- Datos reales de tarifas, contacto, torneos y horario; tarifas ordenadas por pestañas.
- Elección del tipo de fotos y de las funciones de comunidad (login, ranking, jugadas).
- Decisión de mostrar el aviso «Web en desarrollo» en los enlaces sin función y de eliminar `!important` del CSS.

### Errores de la IA corregidos tras revisión
- Los logos de los juegos se recortaban y los títulos quedaban pegados arriba en las tarjetas.
- Un fallo en la tabla del ranking (`append` encadenado) que habría roto la página de perfil.
- Primera versión con la ciudad equivocada y con precios, horario y dirección como marcadores.
- **Botones sin función:** la IA dejó enlaces a `#` que no hacían nada (Discord, redes sociales y aviso legal, además del botón flotante de Discord), a pesar de que el propio prompt pedía que no hubiera botones que no funcionen. Se corrigió por este error de la IA: ahora abren el aviso «Web en desarrollo: estas herramientas estarán disponibles próximamente».
- **Uso de `!important`:** la IA escribió dos reglas con `!important` (`[hidden]` y movimiento reducido), contra la buena práctica que se exige en el proyecto manual. Se corrigió por este error de la IA con selectores más específicos y reglas colocadas al final del CSS.
- Pendiente de revisar a mano: pruebas en móvil, tablet y escritorio.

## Cumplimiento de la rúbrica
| Apartado | Dónde |
|---|---|
| Responsive a detalle | `css/styles.css`: rejillas `auto-fit`, menú hamburguesa bajo 800 px, tablas con scroll propio, `prefers-reduced-motion`, interacciones de ratón solo con `hover` |
| Git | `.gitignore`, `.gitattributes` e historial de commits por fases |
| Plan | `PLAN.md` |
| Agents | `AGENTS.md` y `agents/` |
| Skills | `skills/` |
| README | este archivo |

## Comparación con el proyecto manual
| Aspecto | Proyecto manual (PEC 4 y 5) | Proyecto con IA (PEC 6) |
|---|---|---|
| Páginas | 5 principales (inicio, reservas, torneos, comunidad y contacto), login y registro separados, 4 legales y 5 páginas de jugador | 7: inicio, comunidad, local, torneos, reservas, login (con registro) y perfil. Contacto va dentro de reservas; no hay páginas legales ni de jugador |
| CSS | 4 archivos (`variables`, `base`, `components`, `pages`), BEM, todos los colores en variables, medidas en rem, %, vh y fr, sin `!important` | Un solo `styles.css`, clases propias, mezcla de px y rem, algún color suelto y 2 reglas con `!important` (`[hidden]` y movimiento reducido) |
| JavaScript | Un `main.js`: menú, acordeón de preguntas, filtro de torneos, lightbox, reproductor de vídeo, validación de formularios y botón de subir | 9 módulos por carpetas: partículas, parallax, botones magnéticos, filtros, modales, carrusel, calendario de reservas por pasos, cuentas, ranking y subida de jugadas |
| Login y registro | Simulación: valida los campos pero no crea ninguna cuenta | Demo que sí guarda la cuenta en el navegador y alimenta el perfil y el ranking |
| Comunidad | Datos de la comunidad, testimonios, top 5 con vídeos y una página por jugador | Sin cifras ni testimonios inventados; ranking y jugadas salen de las cuentas del propio navegador |
| Legal y SEO | Páginas legales, `robots.txt` y `sitemap.xml` | Metadatos, Open Graph y Schema.org; sin páginas legales, `robots.txt` ni `sitemap.xml` |
| Recursos | Font Awesome por CDN, fotos de Unsplash por URL, vídeos propios y logo | Sin librerías externas, fotos de Unsplash por URL, logo y logos de juegos |
| Diseño | Maquetado desde el Figma de la PEC 3, con contraste ajustado en botones y textos | Interpretación libre a partir de un prompt (negro, azul eléctrico y blanco) |
| Backend | Ninguno | Ninguno: las funciones de usuario son una demo en el navegador |

### Preguntas de la comparación (borrador, reescribir con tus propias palabras)
- **Qué ha sido más rápido con IA:** montar la estructura de 7 páginas, las tablas de tarifas, los filtros, modales y el calendario, y la documentación (plan, agentes, skills).
- **Qué ha sido más difícil de controlar:** los detalles visuales finos (logos recortados, alineaciones), los datos del negocio (ciudad, horario y dirección contradictorios entre fuentes) y que no se inventen cifras.
- **Qué código se ha corregido:** el ajuste de las imágenes en las tarjetas, el centrado de títulos, el fallo de la tabla del ranking, los enlaces sin función y los `!important` del CSS (errores de la IA detectados en la revisión).
- **Qué resultado visual es más fiel a la PEC 3:** el proyecto manual, porque se maqueta directamente desde el diseño de Figma de la PEC 3. La versión con IA reinterpreta el estilo a partir de un prompt.
- **Qué se ha aprendido:** la IA acelera la estructura y el código repetitivo, pero el criterio sobre la marca, los datos reales y la calidad final sigue siendo humano; hay que revisar todo y probarlo en varios dispositivos.

## Cómo probarlo
Abre `index.html` en el navegador o súbelo a Netlify o GitHub Pages. Las cuentas de usuario usan `crypto.subtle`, que necesita `https` o `localhost`.

## Créditos
Logos de juegos de sus respectivos propietarios. Fotos de ejemplo de ELLA DON, Branden Skeli, Rodrigo Rodrigues, Alex Haney y Stem List en [Unsplash](https://unsplash.com).
