# Portada municipal de Puno · G-10

## Medición

Red de Brave, caché inhabilitada, HTTP local sin compresión, a 1024 px. Transferencia con cabeceras: 321,3 KiB con Bootstrap y 676,0 KiB con Bulma. La tabla mide los cuerpos en KiB (1024 bytes). Se aplicó gzip nivel 9 por archivo de texto y se conservó el PNG original. Los totales se calcularon antes de redondear.

| Versión | Archivo | Origen | Sin comprimir (KiB) | Con gzip (KiB) |
| --- | --- | --- | --- | --- |
| Bootstrap | css/bootstrap.min.css | 5.3.8 | 226,7 | 30,1 |
| Bootstrap | css/proyecto.css | Proyecto | 3,6 | 1,2 |
| Bootstrap | img/icono.png | Proyecto | 0,9 | 0,9 |
| Bootstrap | index.html | Proyecto | 7,1 | 2,3 |
| Bootstrap | js/bootstrap.bundle.min.js | 5.3.8 | 78,6 | 23,2 |
| Bootstrap | js/datos.js | Proyecto | 1,8 | 0,9 |
| Bootstrap | js/inicio.js | Proyecto | 1,2 | 0,7 |
| Bootstrap | Total portada | 7 recursos | 320,0 | 59,4 |
| Bulma | css/bulma.min.css | 1.0.4 | 662,0 | 63,3 |
| Bulma | css/proyecto.css | Proyecto | 1,3 | 0,6 |
| Bulma | img/icono.png | Proyecto | 0,9 | 0,9 |
| Bulma | index.html | Proyecto | 6,6 | 2,0 |
| Bulma | js/datos.js | Proyecto | 1,8 | 0,9 |
| Bulma | js/inicio.js | Proyecto | 1,2 | 0,7 |
| Bulma | js/interfaz.js | Proyecto | 0,8 | 0,3 |
| Bulma | Total portada | 7 recursos | 674,7 | 68,8 |

## Comparación

| Criterio | Bootstrap 5.3.8 | Bulma 1.0.4 | Elección para el portal |
| --- | --- | --- | --- |
| Diseño | A 375, 768 y 1024 px entran 1, 2 y 3 tarjetas en la primera fila. | A los mismos anchos entran 1, 1 y 3. La segunda aparece desde 769 px. | Empate en móvil y escritorio. Bootstrap deja ver dos accesos a 768 px. |
| Personalización | 18 reglas propias en total. 12 definen o aplican colores, incluidos borde y foco. | 21 reglas propias en total. 12 definen o aplican colores, incluidos menú abierto, foco y fondo del diálogo. | Empate al aplicar la paleta. Bulma expresa las fracciones con nombres legibles. |
| Peso del framework | 53,3 KiB con gzip (CSS y JS). | 63,3 KiB con gzip (CSS). | Bootstrap ahorra 10,0 KiB por carga sin caché. |
| Accesibilidad | El paquete gestiona el menú y el modal. Enter abre, Tab recorre y Esc cierra el modal y devuelve el foco. Barra blanca sobre azul: 11,62 a 1. | El script actualiza aria-expanded. El diálogo nativo gestiona Esc y devuelve el foco. Enlaces del menú: 11,62 a 1 en reposo y 6,35 a 1 al pasar el puntero. | Bootstrap requiere menos código propio para teclado. |
| Compatibilidad | Brave y Firefox mostraron la misma rejilla; el buscador conservó la consulta. | Mismo resultado en Brave y Firefox. El menú sigue plegado a 992 px y se expande a 1024 px. | Empate en ambos navegadores. |

Pruebas con ventanas de 375, 768, 769, 992, 1024 y 1200 px. Cada bloque de selectores cuenta como una regla, incluso dentro de una consulta de medios.

## Recomendación

Recomiendo Bootstrap para la portada de la Municipalidad Provincial de Puno. Quien entra desde el teléfono suele buscar un requisito o revisar su expediente. En la primera visita, la hoja de estilos y el script de Bootstrap suman 53,3 KiB con gzip. La hoja completa de Bulma llega a 63,3 KiB. Ahorrar esos diez KiB favorece a quien usa datos móviles. También me conviene que Bootstrap resuelva la interacción de «Qué llevar». Pude abrir la ventana con el teclado, recorrer sus controles y volver al botón con Escape. Con Bulma tuve que conectar el diálogo y mantener actualizado el estado del menú. A cambio, pierdo la claridad de clases como is-half-tablet, que explica directamente cuánto espacio ocupará una tarjeta. Como trabajo solo y debo mantener también el buscador y la consulta de expedientes, prefiero dedicar ese tiempo a los servicios del portal.
