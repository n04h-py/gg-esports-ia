# PLAN: historial del proyecto GG eSports (versión con IA)

## Fase 0 · Punto de partida
- Investigación, wireframe y diseño visual de la PEC 3 (el enlace a Figma está en el README).
- Primer prompt de dirección creativa: marca, secciones, estilo, SEO, reservas y perfil gamer.

## Fase 1 · Estructura y repositorio
- Repositorio Git con `.gitignore` y `.gitattributes`.
- Definición de los agentes (`AGENTS.md` y `agents/`) y de los ajustes del proyecto (`skills/`).

## Fase 2 · Primera versión de la web
- 5 páginas: inicio (con juegos), comunidad, local, torneos y tarifas y reservas (con contacto).
- Un único CSS con variables y JavaScript con menú, animación de entrada, galería con modal y solicitud de reserva con resumen.
- Ciudad corregida a Granada (el prompt decía Málaga) y juegos sin etiqueta de «por confirmar», con GTA VI añadido.

## Fase 3 · Versión interactiva
- Segundo prompt: experiencia más dinámica.
- Se añaden partículas, parallax, botones magnéticos, filtros, modales, carrusel con arrastre, «Explora el setup», reserva por pasos y perfil gamer.

## Fase 4 · Identidad y contenido real
- Logo oficial en cabecera, loader y favicon, y logos de los siete juegos.
- Tarifas, contacto (WhatsApp y email), torneos semanales, retos y preguntas frecuentes tomados de la web del proyecto manual.
- Horario: martes a domingo, 12:00-14:00 y 17:00-00:00 (`js/data/horario.js`), con calendario real en las reservas.
- Fotos de ejemplo de Unsplash en todas las secciones, con créditos en el footer.

## Fase 5 · Comunidad con cuentas (demo)
- `login.html` (registro e inicio de sesión) y `perfil.html` (horas, ranking, jugadas, juegos favoritos).
- Sin backend: datos en localStorage y contraseña con PBKDF2. El ranking y las jugadas también se ven en `comunidad.html`.

## Fase 6 · Revisión y correcciones
- Logos de juegos recortados y títulos mal centrados en las tarjetas.
- Fallo en la tabla del ranking, detectado antes de entregar.
- Los enlaces sin función (Discord, redes y aviso legal) muestran el aviso «Web en desarrollo». Error de la IA corregido.
- Eliminados los `!important` del CSS. Error de la IA corregido.

## Pendiente
- SCSS (el CSS actual está listo para migrar las variables a `scss/`).
- Backend real: autenticación, horas registradas por el local, subida de vídeo, moderación y disponibilidad de reservas.
- Páginas legales, `robots.txt` y `sitemap.xml`.
