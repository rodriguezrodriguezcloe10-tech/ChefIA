# ChefIA — Cada plato cuenta una historia

Aplicación web de recetas y organización de cocina, publicada con GitHub Pages.

## Archivos
- `index.html`: aplicación.
- `manifest.webmanifest`: metadatos de instalación PWA.
- `sw.js`: caché básica para volver a abrir la aplicación sin conexión tras la primera visita.
- `icon.svg`: icono de ChefIA.

## Publicación
El repositorio debe usar **Settings → Pages → Deploy from a branch → main → /(root)**.
La web del proyecto es:
https://rodriguezrodriguezcloe10-tech.github.io/ChefIA/

## Importante: límites de esta versión
- La información del perfil y las preferencias que la aplicación guarde en el navegador son locales; no existe sincronización entre dispositivos ni cuentas reales.
- El asistente disponible funciona con el recetario incorporado y no equivale a un modelo generativo conectado a internet.
- Las recetas y sus cantidades son orientativas. Comprueba ingredientes, tiempos, temperaturas y alérgenos antes de cocinar.
- Los avisos de alérgenos no garantizan que un plato sea seguro para una persona alérgica; revisa siempre las etiquetas y posibles trazas.
- Las imágenes externas pueden requerir conexión.
- El temporizador solo puede avisar de forma fiable mientras la página está abierta; no hay notificaciones push.

## Privacidad y seguridad
No se necesitan claves API para la versión estática. No publiques contraseñas ni claves privadas en el repositorio. Para añadir cuentas reales, sincronización o generación mediante IA haría falta un backend seguro; nunca debe incluirse una clave secreta en el código público del navegador.

## Actualizar
Sube los archivos a la raíz del repositorio y confirma los cambios en la rama `main`. GitHub Pages publicará la nueva versión automáticamente cuando termine el despliegue.


## Idiomas y recetario ampliado
La interfaz permite seleccionar español, francés e inglés. El recetario incluye 70 recetas; los nombres, ingredientes y pasos de las recetas se mantienen en español en esta versión.
