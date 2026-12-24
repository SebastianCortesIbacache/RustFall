# RustFall 1.1

Corre por una fundición en ruinas, abre los cierres de la Aguja y atraviesa el Reactor para llegar al núcleo de la Ciudadela. El recorrido completo tiene 15 tramos repartidos entre cinco zonas. Cada una se puede entrenar por separado.

## Empezar a jugar

- **Edición portátil**. Haz doble clic en `RustFall.html` y ábrelo con Chrome o Edge con WebGL 2 y aceleración gráfica. El archivo contiene gráficos, sonido y código. Funciona sin conexión.
- **Proyecto editable en Windows**. Descomprime la carpeta completa y abre `Jugar RustFall.cmd` con Node.js instalado. Mantén la consola abierta mientras juegas y pulsa `Ctrl+C` para cerrar el servidor. También puedes ejecutar `npm start` dentro de `Juego` y abrir la dirección que aparece. Usa el puerto local 4875 o el siguiente disponible hasta el 4880.
- El proyecto incluye el juego ya compilado. Abre `Juego/index.html` mediante el servidor local, ya que necesita cargar modelos y sonidos desde otras carpetas.

Elige **Jugar** para empezar en la Fundición con Wuschelkopf. Puedes mirar alrededor antes de salir. El reloj empieza al moverte, saltar, deslizarte o disparar. Toma velocidad, salta desde las flechas amarillas y dispara al primer muro. Cruza el interior de los aros para fijar tu reaparición.

## Elige un corredor

| Corredor | Salud | Velocidad base | Técnica |
| --- | ---: | ---: | --- |
| Wuschelkopf | 200 | 10,6 m/s | Resiste el fuego de las torretas. El daño de sus propios cohetes se reduce un 82 %. |
| Ospen | 95 | 14,4 m/s | Deslízate en carrera y salta antes de perder el impulso. Sus cohetes no lo propulsan. |
| Crisnow | 100 | 12,2 m/s | Hace un 45 % más de daño. Usa la mira de 2×, 3,5× y 5× para las torretas y los cierres lejanos. Vigila las explosiones cercanas. |
| NoCode | 100 | 12,5 m/s | Impúlsate disparando un cohete a tus pies al saltar. No sufres daño propio. Busca los suministros extra. |

Cada corredor lleva tres armas. Entre los cuatro cubren lanzacohetes, lanzagranadas, rotativa, escopeta, bláster y cañón de riel.

## Ruta y modo

- **Campaña**. Elige la zona de partida y llega hasta la Ciudadela. La carrera completa comienza en la Fundición.
- **Contrarreloj**. Completa tres tramos con enemigos. Una nueva marca de menos de diez minutos deja un fantasma para tu siguiente intento con el mismo personaje y zona. Puedes ocultarlo en **Opciones → Control**.
- **Práctica**. Ensaya sin enemigos y sin registrar marcas. En **Pausa → Tramos** puedes empezar en cualquiera de los tres puntos de salida de la zona. Al terminar, prueba la misma ruta a contrarreloj.

| Zona | Clave para avanzar |
| --- | --- |
| 01 · Fundición Industrial | Dispara al muro agrietado, pisa la plataforma azul y activa el puente con el núcleo rojo. |
| 02 · Aguja Cibernética | Mantente bajo los dos haces. En las torres, dispara a ambos cierres para abrir la compuerta. |
| 03 · Arena del Vacío | Puedes sincronizar los saltos con las plataformas móviles o tomar la cornisa de la izquierda. |
| 04 · Reactor de Plasma | Espera entre los pulsos. Usa el espacio central antes del siguiente cruce y pasa junto a la prensa. |
| 05 · Ciudadela Hiperveloz | Deslízate bajo el primer haz y salta el segundo. Usa las cajas como cobertura y encadena los propulsores finales. |

## Controles

| Acción | Teclado y ratón | Mando estándar |
| --- | --- | --- |
| Mover y mirar | WASD o flechas y ratón | Palancas izquierda y derecha |
| Saltar | Espacio, mantenlo para encadenar | A |
| Agacharse o deslizarse | Mantener C o Mayús | Mantener B |
| Disparar | Clic izquierdo o F | RT |
| Armas | 1, 2, 3, rueda o Q y E | LB y RB |
| Recargar | R | X |
| Mira de Crisnow | Mantener clic derecho o alternar con Z | Mantener LT |
| Cambiar aumento con la mira activa | Rueda | Y |
| Pausar y continuar | Esc o P | Start |
| Reiniciar práctica o contrarreloj | T | Reiniciar desde la pausa |
| Menús | Tab o flechas, Entrar y Esc | Cruceta, A y B |

**M** silencia y restaura el sonido durante la partida. En **Sonido** ajusta por separado música, efectos y ambiente, voces y radio. Si el navegador mantiene el audio bloqueado al arrancar con mando, haz clic o pulsa una tecla. Si el navegador no permite capturar el ratón, arrastra en la vista para girar.

En una pantalla táctil, mueve el pulgar izquierdo para correr y desliza el derecho para mirar. Puedes arrastrar desde el botón de disparo para seguir apuntando. Gira el dispositivo a horizontal para ver más espacio alrededor de las manos.

## Imagen, marcas y guardado

**Automática** ajusta la resolución durante la partida. Usa **Rendimiento** si la imagen pierde fluidez o **Alta** si tienes margen en la tarjeta gráfica. El campo de visión, el filtro CRT y la reducción de movimiento se ajustan en **Imagen**. La sensibilidad, el eje vertical, el fantasma y las ayudas de ruta se ajustan en **Control**.

Las opciones y los mejores tiempos se guardan mediante Pillowfort cuando está disponible o en el almacenamiento del navegador. Las marcas se separan por modo, zona de salida y corredor. El HTML portátil, el servidor local y Pillowfort pueden usar almacenes diferentes. Conserva la misma ubicación, dirección y perfil de navegador para repetir tus marcas. En navegación privada pueden perderse al cerrar la ventana.

## Trabajar en el proyecto

El juego sigue en **Three.js** y TypeScript. Para desarrollar, usa Node.js 24 y npm desde `Juego`. En una copia recién extraída, ejecuta `npm ci` una vez. En el espacio de trabajo de esta revisión las dependencias ya están instaladas en E:. No hacen falta para arrancar el servidor con el juego precompilado.

| Comando en `Juego` | Resultado |
| --- | --- |
| `npm start` | Sirve la compilación de producción. |
| `npm run build` | Reconstruye `dist/bundle.js` con esbuild. |
| `npm run dev` | Compila `dist/dev.js` y arranca el servidor de diagnóstico. Vuelve a compilar tras editar. |
| `npm run portable` | Crea `dist/portable/RustFall.html` y `LICENCIAS.txt`. |
| `npm run check` y `npm test` | Comprueban tipos, movimiento y geometría del recorrido. |
| `npm run verify` | Ejecuta las pruebas de física, servidor, carreras, combate, controles, modos y juego sin red. |
| `npm run profile` y `npm run test:startup` | Miden un recorrido en desarrollo y el arranque de producción. |

Las pruebas de navegador usan Playwright Core con un Chrome, Chromium o Edge instalado. Puedes indicar el ejecutable en la variable de entorno `CHROME`. Para acceder desde otra plataforma web se necesitan `index.html`, `ui.css`, `dist/bundle.js` y `assets` conservando sus rutas relativas.

- `src/levelData.ts` define la pista, los obstáculos, las aperturas, los enemigos y los suministros. `src/motion.ts` resuelve el movimiento y las colisiones en pasos de 1/120 s.
- `src/config.ts` define corredores, armas y temas de zona. `src/worldBuilder.ts`, `src/machinery.ts` y `src/industrialFX.ts` se ocupan del entorno.
- `src/game.ts` conecta las reglas con el combate. `src/race.ts` y `src/ghost.ts` gestionan las marcas y las repeticiones.
- `src/audio.ts`, `src/music.ts` y `src/radioComms.ts` gestionan la mezcla. `src/ui.ts`, `src/settings.ts` y `ui.css` controlan la interfaz.

Las texturas optimizadas y la mezcla de sonido ya están incluidas. Solo si cambias las fuentes, `npm run assets:images` procesa las de `assets/textures` y `assets/ui` con Sharp. `npm run assets:audio` necesita Python con NumPy, FFmpeg en el PATH y la carpeta `audio` junto a `Juego`. Las voces y la música provienen del proyecto original. Las ocho tomas de efectos y ambientes nuevas están en `audio/sound`. El proceso de mezcla utiliza grabaciones. Tras cambiar recursos vuelve a generar la edición portátil.

Consulta `PRUEBAS.md` para los resultados de esta revisión y `LICENCIAS.txt` para los avisos de Three.js y las fuentes.
