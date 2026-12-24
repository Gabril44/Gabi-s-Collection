# Gabi's Collection

Álbum de Gabi: Tomokazu Komiya, OKUBO y Croagunk / Toxicroak. Una sola carta por dibujo.

## En tu PC
Extraé el contenido del ZIP en `C:\Users\ASUS\Documents\proyectos varios\Gabis Collection`.
Abrí `index.html` con el navegador. No requiere instalar nada; las fotos de las cartas se cargan de fuentes externas, por lo que requieren internet.

## GitHub Pages
Subí a la raíz de tu repositorio los archivos `index.html`, `styles.css`, `app.js`, `catalogo.js`, la carpeta `assets/` y este README.
En Settings → Pages, seleccioná Deploy from a branch → main → /(root).
El sitio funciona también desde un repositorio de proyecto, porque usa rutas relativas.

## Actualizar el inventario
Entrá a `catalogo.js` y buscá la carta por su nombre o su ID. Cambiá `"owned": false` a `"owned": true`.
Para actualizar permanentemente, hacé commit y push al repositorio. Los botones de la web guardan el estado en localStorage del navegador; no escriben directamente en GitHub.
Si la carta está marcada localmente en forma diferente del valor del catálogo, el estado local tiene prioridad. Para restablecer al nuevo estado del repositorio, exportá antes tu respaldo y usá Mi progreso → Volver al inventario del repositorio.
Los respaldos anteriores son compatibles, y la carta compartida de Croagunk/Komiya se sincroniza entre los dos álbumes gracias a su ID.
Los conteos de abajo corresponden al inventario del proyecto. El navegador puede mostrar cambios locales.

- Komiya tiene 65 de 260 ilustraciones.
- OKUBO tiene 21 de 31 ilustraciones.
- Croagunk / Toxicroak tiene 17 de 42 ilustraciones, incluida la aparición de Croagunk en [Galarian Slowpoke SWSH126](https://asia.pokemon-card.com/ph/card-search/detail/3021/).
- Las dos últimas listas son provisionales; pueden existir promos/regiones no indexadas.
- Cada colección usa una escena de las ilustraciones de Gabi. Komiya muestra el pantano, Okubo la jungla y Croagunk / Toxicroak la parte nocturna del pantano. En pantallas anchas también asoman dos Croagunk por los bordes.
- Tocá al Croagunk junto a la barra de progreso para pausar o reanudar el baile. Si activaste la opción de reducir movimiento en el dispositivo, empieza en pausa. Se conservan las 15 imágenes originales y el video sin audio en `assets/croagunk/`.
- Proyecto personal de fan, no afiliado a Pokémon. Los dibujos e imágenes pertenecen a sus respectivos autores. Verificá permisos si publicás los recursos de terceros.

## Archivos
- `index.html`: estructura.
- `styles.css`: diseño, tema móvil, adornos.
- `catalogo.js`: inventario y referencias fotográficas.
- `app.js`: navegación, filtros, contadores, importación y exportación.
- `assets/croagunk/`: imágenes y animación, con nombres descriptivos.
