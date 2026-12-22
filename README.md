# Invitación web de bautizo

Plantilla estática, adaptable a celular y lista para publicar gratis con GitHub Pages.

## Archivos
- `index.html`: estructura y apartados de la invitación.
- `styles.css`: colores, tipografía y diseño.
- `config.js`: **edita aquí los nombres, fecha, horarios, ubicaciones y WhatsApp**.
- `script.js`: cuenta regresiva, música, botones y animaciones.
- `assets/`: fotografías y música.

## Personalización
1. Abre `config.js` y reemplaza los textos de ejemplo.
2. En `eventDate`, usa `AAAA-MM-DDTHH:MM:SS`, por ejemplo `2027-03-20T12:00:00`.
3. En `whatsappNumber`, coloca el código de país y número, solo dígitos. Para México: `52` + 10 dígitos.
4. En `churchMapsUrl` y `venueMapsUrl`, pega los enlaces compartidos de Google Maps.
5. Coloca tus imágenes dentro de `assets/` con estos nombres exactos: `portada.jpg`, `foto-1.jpg`, `foto-2.jpg`, `foto-3.jpg`.
6. Coloca un MP3 que tengas derecho a usar en `assets/musica-instrumental.mp3`. La música empieza solo cuando el invitado toca el botón, por las restricciones habituales de reproducción automática en navegadores.

Si no quieres una fotografía en la portada, puedes dejar el fondo beige; para que se vea la imagen, debe existir `assets/portada.jpg`.

## Probar en tu computadora
Abre `index.html` en Chrome o Edge. Para revisar los enlaces de mapas y WhatsApp, completa primero `config.js`.

## Publicar gratis en GitHub Pages
1. Crea una cuenta o inicia sesión en https://github.com/.
2. Pulsa **New repository**.
3. Nombre sugerido: `invitacion-bautizo`.
4. Selecciona **Public** y pulsa **Create repository**.
5. En el repositorio, pulsa **Add file > Upload files**.
6. Sube todos los archivos y la carpeta `assets` (no subas solo el ZIP).
7. Pulsa **Commit changes**.
8. Entra a **Settings > Pages**.
9. En **Build and deployment**, selecciona **Deploy from a branch**.
10. En **Branch**, elige `main` y carpeta `/ (root)`. Pulsa **Save**.
11. Espera unos minutos. En esa misma sección aparecerá el enlace público, normalmente:
   `https://TU-USUARIO.github.io/invitacion-bautizo/`
12. Abre el enlace desde tu celular y compártelo por WhatsApp.

## Actualizar después
Edita `config.js` o reemplaza fotos desde **Add file > Upload files**. Confirma con **Commit changes**. GitHub Pages actualizará la página automáticamente.

## Privacidad
GitHub Pages en un repositorio público hace que la invitación sea visible para cualquiera que tenga o encuentre el enlace. No incluyas datos sensibles. Si prefieres que no aparezcan apellidos completos o información privada, usa solo los datos necesarios.
