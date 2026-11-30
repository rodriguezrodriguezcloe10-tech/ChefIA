# ChefIA
Aplicación web educativa de recetas. Abrir `index.html` en un navegador o publicar la carpeta en GitHub Pages.

## Incluye
- 50 recetas en siete categorías, con ingredientes, pasos, tiempo, dificultad y raciones.
- Búsqueda por nombre e ingredientes y filtros.
- Favoritos, valoraciones, historial y lista de la compra guardados en el navegador (localStorage).
- Ajuste de raciones, modo cocina paso a paso y consejos.
- Avisos orientativos de alérgenos y conservación.
- Modo claro/oscuro.
- Asistente local de búsqueda por ingredientes (no es un modelo generativo real).

## Limitaciones importantes
Esta primera versión es estática y no incluye autenticación real, sincronización entre dispositivos, publicación multiusuario, notificaciones push ni conexión a un modelo de IA. El perfil y los datos se guardan solo en el navegador actual. El selector de inglés es una demostración; el contenido de recetas aún está en español. Las imágenes de platos son ilustraciones con emoji, no fotografías.

Para convertir esas funciones en servicios reales:
- Autenticación y sincronización: Firebase Authentication + Firestore o Supabase Auth + Database.
- Generación de recetas y chat real: backend/función segura que llame a una API de IA. Nunca incluir claves secretas en `index.html` ni subirlas a GitHub.
- Notificaciones push: service worker + servicio de notificaciones.
- Moderación de recetas propuestas por usuarios y reglas de seguridad en base de datos.

## Publicar en GitHub Pages
1. Crea un repositorio público llamado `chefia`.
2. Sube `index.html` y `README.md` a la raíz de la rama `main`.
3. En Settings > Pages, elige Deploy from a branch, rama `main`, carpeta `/ (root)`, y guarda.
4. Espera a que GitHub Pages publique y abre la URL que aparece en esa pantalla.

No introduzcas datos personales sensibles. La información nutricional y los avisos de alérgenos deben revisarse antes de utilizar la app como fuente de seguridad alimentaria.
