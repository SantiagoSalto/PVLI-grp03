# Arquitectura de Plumas & Bellotas

## 1. Introducción

Plumas & Belltoas es un juego de plataformas y puzles para navegador. Está hecho con JavaScript y Phaser 3. La página web carga el juego y sus recursos, y Phaser se encarga de mostrarlo y gestionar las escenas y las físicas.

Los niveles se preparan con mapas de Tiled. Los ajustes y las mejores puntuaciones se guardan en el navegador usando `localStorage`; el proyecto no usa un servidor para guardar el progreso.

## 2. Diagrama de arquitectura

```mermaid
flowchart TD
    Browser[ navegador ] --> HTML[index.html + estilo.css + script.js]
    HTML --> Canvas[contenedor #game]
    Canvas --> Boot[src/game.js · configuración Phaser]
    Boot --> Phaser[Phaser 3 · Arcade Physics]
    Boot --> Preload[PreloadScene]
    Preload --> Menu[MainMenuScene]
    Menu --> Selector[LevelSelector]
    Menu --> Settings[AjustesScene]
    Menu --> Credits[CreditsScene]
    Selector --> Info[LevelInfo]
    Info --> Play[PlayScene · mapa Tiled]
    Play --> Player[Player + máquina de estados]
    Play --> Entities[Enemigos, plataformas, cajas y estructuras]
    Play --> Managers[InputManager · ArrowCursor\nAudioManager · TimersScoreManager]
    Play -. pausa / superposición .-> Pause[PauseScene]
    Play -. portal alcanzado .-> Win[WinScene]
    Play -. vidas agotadas .-> Lose[LoseScene]
    Pause --> Play
    Pause --> Selector
    Win --> Selector
    Win --> Play
    Lose --> Play
    Lose --> Selector
    Assets[assets/ · imágenes, audio, mapas y tilesets] --> Preload
    Browser <--> Storage[(localStorage\najustes y récords)]
    Settings <--> Storage
    Play <--> Storage
    Selector <--> Storage
    Win <--> Storage
```

## 3. Organización de los archivos

| Ruta | Qué contiene |
| --- | --- |
| `index.html`, `estilo.css`, `script.js` | La página que rodea al juego: presentación, pestañas y zona donde aparece Phaser. |
| `src/game.js` | Inicia Phaser y le indica el tamaño del juego, las físicas y las escenas que puede usar. |
| `src/scenes/` | Las pantallas, como el menú, el selector de niveles, la partida y los resultados. |
| `src/player/` | La ardilla, sus proyectiles y los estados de reposo, movimiento, salto y ataque. |
| `src/stateMachine/` | Código para cambiar entre los estados de la ardilla. |
| `src/managers/` | Código de control del ratón, cursor, sonido, tiempo y puntuación. |
| `src/structures/` | Objetos del nivel, como cajas, pinchos, lava, piezas y dianas. |
| `src/Enemy.js`, `src/Platform.js` | Código de los enemigos y las plataformas. |
| `src/Measures.js` | Tamaño de pantalla y conversiones de medidas de Tiled a píxeles. |
| `assets/` | Imágenes, sonidos, mapas y otros recursos del juego. |
| `lib/phaser.js` | La versión de Phaser que carga la página. |

## 4. Cómo está organizado el juego

### Inicio y carga

En `index.html` se carga Phaser desde `lib/phaser.js` y después se inicia `src/game.js`. Allí se crea el juego con un tamaño de 1024 × 576 píxeles. También se activa Arcade Physics, que se usa para las colisiones.

La primera escena es `PreloadScene`. Esta carga las imágenes y sonidos y prepara algunas animaciones. Cuando termina, abre `MainMenuScene`.

### Escenas

El juego está dividido en escenas. Cada una se ocupa de una pantalla o parte del juego:

- `MainMenuScene` muestra el menú principal y permite ir al selector, a los ajustes o a los créditos.
- `LevelSelector` muestra los niveles y sus récords.
- `LevelInfo` enseña información del nivel elegido y después inicia la partida.
- `PlayScene` crea el nivel, el jugador, los objetos, las colisiones, el tiempo y la interfaz.
- `PauseScene` aparece al pausar la partida. Desde ahí se puede continuar, repetir el nivel o volver al selector.
- `WinScene` aparece al completar el nivel y guarda los récords conseguidos.
- `LoseScene` aparece al perder todas las vidas y permite repetir o volver al selector.
- `AjustesScene` y `CreditsScene` muestran los ajustes y los créditos. `GameOverScene` también está registrada en Phaser.

Cuando la ardilla llega al portal, `PlayScene` se pausa y aparece la pantalla de victoria. Si se queda sin vidas, se pausa y aparece la pantalla de derrota. En los niveles con piezas de símbolo, primero hay que recogerlas para poder terminar.

### Jugador y controles

`Player` es la clase de la ardilla y usa las físicas de Phaser. Tiene una máquina de estados que decide si está quieta, se mueve, salta o ataca. En cada actualización, el jugador ejecuta el estado en el que se encuentra.

`InputManager` lee el ratón y convierte su posición a coordenadas del nivel, incluso cuando la cámara se mueve. `ArrowCursor` muestra la dirección del cursor. Al atacar se crea un `Projectile`; su velocidad y la gravedad hacen que siga una trayectoria curva.

### Niveles, objetos y colisiones

`PlayScene` carga el mapa correspondiente al nivel (`level1`, `level2`, etc.). Los mapas tienen capas como `Ground`, `Characters`, `Structures` y `Platforms`. Los objetos que se colocan en Tiled se crean en el juego como jugador, enemigos, plataformas, cajas y otros elementos.

La escena configura las colisiones entre esos objetos. Por ejemplo, los proyectiles pueden romper bloques, activar dianas o derrotar enemigos. Al acertar a las dianas de un grupo pueden aparecer plataformas ocultas. Las piezas recogidas completan el símbolo del portal. Los pinchos y la lava hacen daño al jugador.

### Tiempo, puntos y sonido

`TimersScoreManager` guarda los tiempos objetivo, los puntos necesarios para las estrellas y otros valores de los 15 niveles. Durante la partida se cuentan el tiempo, los enemigos derrotados y el daño recibido. Al ganar, `WinScene` calcula y muestra el resultado y guarda los récords. El selector y la información del nivel los leen para mostrar el progreso.

`AudioManager` se ocupa de la música y los efectos de sonido. Los ajustes de volumen y sensibilidad se guardan desde las escenas de ajustes y pausa. Los datos se guardan en `localStorage` con las claves `ajustes`, `recordpuntos` y `recordtiempo`.

## 5. Recorrido de una partida

1. Se abre la página y `src/game.js` inicia Phaser.
2. `PreloadScene` carga los recursos y abre el menú.
3. Desde el menú se elige un nivel en `LevelSelector`.
4. `LevelInfo` muestra los datos del nivel y abre `PlayScene`.
5. `PlayScene` carga el mapa y crea los objetos y las colisiones.
6. El jugador mueve a la ardilla con el ratón, recoge las piezas y llega al portal.
7. El juego muestra la victoria o la derrota según el resultado.

Durante el nivel, `PlayScene` actualiza al jugador, el cursor y los objetos. Phaser comprueba las colisiones. Si se pausa la partida, se muestra `PauseScene` y se puede continuar después.

## 6. Algunas decisiones del proyecto

- El juego funciona en el navegador y guarda los datos en ese navegador.
- Se usan escenas de Phaser para separar las distintas pantallas.
- Los mapas de Tiled permiten colocar objetos y preparar niveles sin escribir cada posición en JavaScript.
- Las físicas y colisiones se hacen con Arcade Physics.
- `GameOverScene` está registrada, aunque la pantalla que se usa al perder es `LoseScene`.
- Los récords no se comparten entre navegadores porque se guardan en `localStorage`.

## 7. Archivos principales

- Inicio y carga: `index.html`, `src/game.js`, `src/scenes/PreloadScene.js`.
- Escenas: `src/scenes/`.
- Jugador: `src/player/Player.js`, `src/player/Projectile.js`, `src/player/States/`.
- Estados: `src/stateMachine/`.
- Enemigos, plataformas y objetos: `src/Enemy.js`, `src/Platform.js`, `src/structures/`.
- Control, sonido y puntuación: `src/managers/`.
- Medidas del juego: `src/Measures.js`.
