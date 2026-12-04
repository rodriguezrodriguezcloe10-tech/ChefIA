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
La interfaz permite seleccionar español, francés e inglés. El código actual contiene 60 recetas (50 iniciales y 10 añadidas); los nombres, ingredientes y pasos de las recetas se mantienen en español en esta versión.


## Funciones ampliadas (ChefIA Plus)

- Planificador semanal local para desayuno, comida y cena.
- Generación de lista semanal a partir de las recetas planificadas y unificación de ingredientes con el mismo nombre.
- Recetas internacionales: italiana, mexicana, japonesa, francesa y asiática.
- Búsqueda de recetas para aprovechar ingredientes disponibles.
- Sugerencias generales de sustitución (hay que revisar siempre alérgenos y etiquetas).
- Datos nutricionales por ración introducidos por el usuario con su fuente; la aplicación no inventa cifras.
- Coste estimado introducido por el usuario y filtro por presupuesto.
- Valoraciones locales, historial con fecha y perfil ampliado.
- Compartir recetas mediante el menú del dispositivo o copiando el texto.
- Fotografías específicas para las recetas con fuente comprobada; el resto conserva el cuenco ilustrado.

### Límites de esta versión

Los datos del planificador, perfil, valoraciones, costes, nutrición e historial se guardan en el navegador de cada dispositivo. No hay cuentas reales ni sincronización en la nube. El planificador no suma cantidades de ingredientes distintos ni calcula precios reales de supermercados. Las traducciones de la interfaz y el contenido de las recetas no están completamente traducidos; parte de las nuevas pantallas aparece en español. Las fotografías son ilustrativas y proceden de un servicio externo.

## Preferencias de intolerancias

La aplicación permite marcar huevo, leche/lactosa y gluten desde **Mi perfil**. Las recetas muestran avisos cuando sus etiquetas de alérgenos o ingredientes parecen coincidir y la ficha ofrece ideas generales para adaptarlas. Las preferencias se almacenan localmente en el navegador.

**Aviso de seguridad:** la detección depende de los datos escritos en cada receta y no garantiza que un plato sea apto. Hay que comprobar las etiquetas de productos envasados, trazas y contaminación cruzada. Las intolerancias y las alergias no son lo mismo; si existe alergia o una indicación médica, las sustituciones deben verificarse con un profesional sanitario cualificado y el fabricante.

### Fotografías específicas por receta
- Las tarjetas de recetas destacadas y las fichas muestran el diseño sencillo de un cuenco con el icono de comida, sin fotografías externas ni imágenes de referencia.


## Ilustraciones de recetas
- Las recetas con fotografía verificada muestran una imagen específica y su atribución; las demás conservan el cuenco ilustrado.
- Hay fotografías verificadas para las recetas 1–7, 10–15, 18, 21–23, 25, 26 y 29: tortilla de patatas, gazpacho, paella de verduras, croquetas de jamón, patatas bravas, salmorejo, pisto manchego, brownie, galletas de avena, tarta de queso, arroz con leche, mousse de limón, torrijas, crema de calabaza, tostada de aguacate, tortitas de plátano, yogur con fruta y granola, muffin de arándanos, sándwich vegetal y pizza margarita.
- Las recetas 8, 9, 16, 17, 19, 20, 24, 27, 28 y 30–80 aún no tienen fotografía verificada; no se les asigna una imagen genérica.
- El recetario real del código contiene 60 recetas, no 80; se ha corregido el contador visible para no anunciar recetas inexistentes.
