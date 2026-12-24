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

- Komiya tiene 65 de 276 ilustraciones.
- OKUBO tiene 21 de 31 ilustraciones.
- Croagunk / Toxicroak tiene 17 de 42 ilustraciones, incluida la aparición de Croagunk en [Galarian Slowpoke SWSH126](https://asia.pokemon-card.com/ph/card-search/detail/3021/).
- Las dos últimas listas son provisionales; pueden existir promos/regiones no indexadas.
- Cada colección usa una escena de las ilustraciones de Gabi. Komiya muestra el pantano, Okubo la jungla y Croagunk / Toxicroak la parte nocturna del pantano. En pantallas anchas también asoman dos Croagunk por los bordes.
- Tocá al Croagunk junto a la barra de progreso para pausar o reanudar el baile. Si activaste la opción de reducir movimiento en el dispositivo, empieza en pausa. Se conservan las 15 imágenes originales y el video sin audio en `assets/croagunk/`.
- Proyecto personal de fan, no afiliado a Pokémon. Los dibujos e imágenes pertenecen a sus respectivos autores. Verificá permisos si publicás los recursos de terceros.

## Catálogo de Komiya
El álbum cuenta dibujos de cartas físicas oficiales, incluidas las promociones japonesas, las jumbo y las colaboraciones. Un cambio de idioma, sello o acabado no suma otra ilustración. Se excluyen las impresiones caseras y el arte exclusivo de TCG Pocket.

Para revisar el catálogo se compararon [Poké Card Illustrators](https://pokecardillustrators.com/illustrators/tomokazu-komiya-pokemon-card-list/), [The Art of Pokémon](https://www.artofpkm.com/illustrators/tomokazu-komiya) y [las fichas por ilustrador de Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Category:Illus._by_Tomokazu_Komiya). La ampliación incorpora 16 dibujos.

- Las tres series Vending de 1998 aportan [3 dibujos de la primera](https://www.tcgheart.com/set/expansion-sheet-vending-1), [4 de la segunda](https://www.tcgheart.com/set/expansion-sheet-vending-2) y [4 de la tercera](https://www.tcgheart.com/set/expansion-sheet-vending-3). Las reediciones de Quick Starter Gift Set comparten entrada con el original.
- Se sumaron [Farfetch'd de CoroCoro](https://pokumon.com/card/farfetchd-corocoro-1998-unnumbered/), [New Year Present](https://pokumon.com/card/new-year-present-pokemon-card-fan-club-2000-unnumbered/), [Touch Generation Change! sin número](https://pokumon.com/card/touch-generation-change-new-garura-parent-child-tournament-2002-unnumbered/) y [Psyduck con Junichi Masuda](https://www.pokemon-card.com/card-search/details.php/card/32148). Touch Generation Change! tiene dos dibujos distintos, uno en cada carta.
- [Pikachu V-UNION](https://www.pokemon-card.com/card-search/details.php/card/40090/regu/all) cuenta una vez por la participación de Komiya en la ilustración conjunta.

Buscá «Vending», «Masuda» o «El grito» en el álbum. [Psyduck 286/SM-P](https://www.pokemon-card.com/card-search/details.php/card/35892) ya estaba en el catálogo. Se conservó su identificador y se corrigió la fecha según [el anuncio de la colaboración con la exposición de Munch](https://www.pokemon-card.com/info/2018/20181015_001440.html). Las promociones de arte completo se identifican con `fullArt` aunque su rareza sea `Promo`.

## Archivos
- `index.html`: estructura.
- `styles.css`: diseño, tema móvil, adornos.
- `catalogo.js`: inventario y referencias fotográficas.
- `app.js`: navegación, filtros, contadores, importación y exportación.
- `assets/croagunk/`: imágenes y animación, con nombres descriptivos.
