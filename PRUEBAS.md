# RustFall 1.1 · Informe de pruebas

## Qué se comprobó

La ejecución de `npm run verify` terminó las comprobaciones de TypeScript, física, servidor local, partidas automatizadas, controles, guardado, recuperación gráfica y edición portátil. El navegador fue Chrome en Windows con WebGL 2. La versión de Node.js fue 24.15.0.

| Prueba | Resultado observado |
| --- | --- |
| Movimiento y mapa | 168 aterrizajes de prueba, 124 cajas y 16 puntos de control. Se probó el movimiento a 120 pasos por segundo. |
| Campaña completa | Dos recorridos por personaje, ocho victorias sin muertes. En todos se pasaron los 16 puntos, siete propulsores y cinco interruptores. |
| Contrarreloj | Las cinco zonas se completaron con cada uno de los cuatro corredores. Se probó que la marca y el fantasma persisten después de recargar. |
| Práctica | Quince salidas con Ospen, una desde cada tramo. Sin enemigos ni nuevas marcas. Se probó el paso a contrarreloj. |
| Combate | Disparo y colisión de las seis armas. Se probó el blindaje como cobertura, la destrucción del muro, los impactos en plataformas móviles y el impulso por explosión de cada corredor. |
| Reintentos | Al repetir seis ráfagas y reiniciar, el contador del renderizador volvió a 605 geometrías y 86 texturas. |
| Teclado, mando y pantalla táctil | Selección, salto, disparo, mira, cambio de arma, pausa, reinicio y desconexión del mando. Tres contactos simultáneos y cambio de orientación a 844 × 390 y 390 × 844. |
| Guardado y recuperación | Se inyectaron preferencias incorrectas, una lectura tardía, escrituras lentas y un error del almacenamiento de Pillowfort. Se simuló la pérdida y restauración de WebGL. La carrera conservó tiempo, posición, salud y punto de control. |
| Versión portátil | Se abrió desde disco con la red desactivada. Se comprobaron las imágenes, los efectos, la reproducción de las cinco pistas, la salida del mezclador, el silencio y la recuperación del sonido. |

### Tiempos de la prueba de control

Se enviaron pulsaciones de teclado y giros limitados de cámara a 60 Hz. El movimiento y el disparo comparten la misma orientación. El programa de prueba conoce la disposición del recorrido. Estos tiempos sirven para detectar regresiones, y pueden variar por los enemigos y las habilidades de NoCode.

| Corredor | Campaña | Salud al llegar |
| --- | ---: | ---: |
| Wuschelkopf | 65,72 s | 170 |
| Ospen | 50,27 s | 95 |
| Crisnow | 58,25 s | 70 |
| NoCode | 58,43 s | 100 |

### Rendimiento y límites

La referencia de rendimiento es un recorrido automatizado con la compilación de desarrollo, Chrome sin ventana y una NVIDIA GeForce GTX 1650 a 1366 × 768. Se midieron 59,2 fotogramas por segundo de media. El 95 % de los intervalos entre fotogramas fue de 16,8 ms o menos. Los tres intervalos superiores a 50 ms se concentraron al principio de la Fundición. El más largo fue de 533 ms en esa prueba de desarrollo.

En dos arranques en frío de producción, la pantalla inicial quedó lista en unos 8,8 s desde el servidor local y 9,3 s desde el archivo portátil. En los tres primeros segundos de juego se observaron picos de 100 y 367 ms respectivamente. La prueba local transfirió 18,77 MiB y la portátil no usó red. El rendimiento varía con el equipo, la caché y el navegador.

El mando, las pantallas táctiles y el puente de Pillowfort se probaron mediante emulación. Queda fuera de esta comprobación el comportamiento en teléfonos y mandos físicos, en otros navegadores y en una publicación real de Pillowfort. No se publicó el proyecto.

## Repetir las pruebas

Desde una copia limpia del proyecto, entra en `Juego`, ejecuta `npm ci` y después `npm run verify`. Para medir el rendimiento usa `npm run profile` y `npm run test:startup` por separado, con el resto de pruebas cerrado. Para verificar el HTML por separado usa `node tests/portable.mjs dist/portable/RustFall.html` una vez generado el archivo.

Los registros de prueba, los perfiles temporales del navegador y las dependencias de desarrollo se mantienen fuera del archivo editable.
