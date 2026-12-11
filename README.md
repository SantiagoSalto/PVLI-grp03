# PLUMAS & BELLOTAS

**Hecho por [KOSA Studio]** compuesto por: Santiago Salto Molodojen, Zhuokai Zhu, Óscar Silva Urbina y Alejandro Menéndez Fierro.

---


El juego "Plumas & Bellotas" se trata de un trabajo universitario hecho en la UCM. La principal intención que tuvimos a la hora de crear este proyecto era crear un plataformero que se inspira en los que se habían hecho anteriormente, con una combinación de sensación de presión de tiempo (o un contrarreloj para ser exactos) y varios puzzles con distintas mecánicas que se juntarían para hacer niveles donde puedes ser rápido mientras que al mismo tiempo trabajas con lo que se te da para atravesar obstáculos difíciles de atravesar sin algo de razonamiento de tu lado.

<p align="center">
  <img src="Images/GDD/InGame1.png" alt="" width="1500"/>
</p>
<p align="center">
  <img src="Images/GDD/InGame2.png" alt="" width="1500"/>
</p>
<p align="center">
  <img src="Images/GDD/InGame3.png" alt="" width="1500"/>
</p>

### REDES SOCIALES USADAS PARA EL JUEGO
https://x.com/kosa_estudios

---

# DOCUMENTO DE DISEÑO

## 1. Resumen

### 1.1 Descripción

Eres una ardilla exploradora, y te tendrás que hacer camino entre múltiples obstáculos, puzzles y enemigos antes de que se te acabe el tiempo.

### 1.2 Género

Plataformas, Niveles y puzzles.

### 1.3 Setting

En el mundo de **Yilu** loros Piratas de la isla de **Samulps** se han propuesto conquistar el resto de islas. Para ello están recolectando los **Stalos**, los símbolos de poder de cada isla. de esa manera podrán debilitarlos lo suficiente para conquistar todo el archipiélago. Para detener esta catástrofe, **Bellotas** , nuestro protagonista, embarca con la misión de recuperar la mayor cantidad de símbolos antes de que caigan en manos de los Loros y reunir suficiente poder para poder derrotarlos.

### 1.4 Cartas usadas

<p align="center">
  <img src="Images/GDD/Cartas.png" alt="" width="1500"/>
</p>

- **Fez:** niveles diseñados con plataformas. Bono extra: el juego solo se juega con el ratón. **+2p**
- **The legend of Zelda:** niveles en los que el jugador debe recolectar los puzzles (y a veces piezas de símbolos) bajo presión de tiempo para poder superarlos. **+2p**
- **Japón:** niveles diseñados con elementos asiáticos. Bono extra: el jugador tiene que recolectar los "trazos" de una palabra chino/japonés/koreano. **+3p**
- **Mundo de fantasía:** niveles diseñados con elementos de un mundo de fantasía. Bono extra: utilizar dos cartas de personajes no humanos. **+2p**
- **Loro pirata:** aparecerán loros piratas como enemigos. Bono extra: si todos los personajes del juego son no humanos, se podrá robar una carta de otro grupo y su punto. **+1p +?p**
- **Ardilla invencible:** aparecerá una ardilla como protagonista jugable del juego. Bono extra: hacer referencia a películas de Disney anteriores de 2006, utilizaremos el barco del capitán Garfio en el mundo 1. **+2p**

<p align="center">
  <img src="Images/GDD/CartaInframundo.jpg" alt="" width="150"/>
</p>

- **Inframundo:** Robada con la carta del loro pirata. Esta carta la usaremos para diseñar el último mundo del juego, y también usaremos la mecánica de "El Suelo es Lava" junto a varios obstáculos peligrosos. **+2p**

**Puntos totales: 12p + 2p**

---

## 2. Gameplay

### 2.1 Corto, Medio, Largo Plazo

**Corto:**
- Superar los elementos de plataformas.
- Superar a los enemigos, ya sea atacándolos o evitándolos.

**Medio:**
- Encontrar y recoger los coleccionables del nivel.

**Largo:**
- Acabar el nivel a tiempo.

### 2.2 Core Loops

2.2 Core Loops
Avanzar por el nivel, superar los obstáculos, recoger los coleccionables y terminar el nivel.

- **Victoria:** conseguir superar el nivel a tiempo y con los coleccionables necesarios.
- **Derrota:** quedarte sin vidas o no superar el nivel a tiempo. Esto hace que se tenga que reiniciar el nivel.

---

## 3. Mecánicas

### 3.1 Movimiento

El personaje se controla con el ratón. Al mover el cursor, se define la dirección en la que se desplazará el personaje. Si se hace clic izquierdo, el personaje avanza en la dirección indicada por el cursor. La velocidad depende de la distancia entre el cursor y el personaje: si está cerca, el personaje se mueve despacio, si está lejos, corre.

<p align="center">
  <img src="Images/GDD/Move1.png" alt="" width="500"/>
</p>

<p align="center">
  <img src="Images/GDD/Move2.png" alt="" width="500"/>
</p>

### 3.2 Salto

Para saltar, el sistema detecta si el cursor está colocado sobre el personaje respecto al eje y positivo. Si es así, el personaje saltará en la dirección a la que está apuntando el cursor. Al igual que con el movimiento en el suelo, alejar más el ratón del personaje hará que este salte más alto. Una vez en el aire aunque se deje de pulsar el “click” del ratón, el personaje mantendrá la dirección de movimiento por inercia. Aun así es posible modificar la dirección una vez en el aire (movimiento horizontal).

<p align="center">
  <img src="Images/GDD/Jump.png" alt="" width="500"/>
</p>

### 3.3 Ataque

Para atacar, se utiliza el clic derecho. Al pulsarlo el personaje entra en estado de ataque y se detiene, puesto que cuando se está en el estado de ataque, el jugador no puede moverse. En caso de activar el ataque mientras el jugador estaba saltando, este mantendrá la inercia y se seguirá moviendo en esa dirección. Así mismo se activará un bullet time event en este caso específico, donde se ralentizará el tiempo mientras está en modo ataque. Mientras se mantiene pulsado el clic derecho, el jugador puede apuntar en la dirección deseada, y al soltarlo, el personaje lanzará un proyectil en esa misma dirección, y dependiendo de la distancia arrastrado de la posición clickeado original, más fuerte se lanzará el proyectil.

<p align="center">
  <img src="Images/GDD/BulletTime.png" alt="" width="400"/>
</p>

El proyectil que se lanza en el ataque se mueve en forma de parábola. Este proyectil se usará para derrotar a enemigos, disparar a objetivos que activan mecanismos, o romper bloques frágiles que hay por el nivel. El ataque también puede empujar cajas irrompibles cuando impacta en ellas.

<p align="center">
  <img src="Images/GDD/AtaqueArdilla.png" alt="" width="400"/>
</p>

***Si presionas el click derecho del ratón, soltarlo lanzará un ataque en esa dirección con una fuerza proporcional a la distancia del ratón desde el punto de origen desde que se entró en el estado de ataque.***

### 3.4 Recolección de símbolos

Cuando avanzas lo suficiente por el juego, se introduce una mecánica de recolección de piezas de una letra asiática (kanji) que hay que encontrar para poder salir del nivel. Las piezas se encontrarán por caminos alternativos del nivel fácilmente visibles y en medio de algunos puzzles.

### 3.5 Enemigos

A lo largo del nivel se encontrarán enemigos que servirán como obstáculo. Estos se pueden eliminar atacándolos o simplemente se pueden esquivar para seguir avanzando. No es necesario matarlos para completar el nivel.

- **Loro movimiento vertical:** este enemigo se moverá de arriba a abajo en bucle.
- **Loro movimiento horizontal:** este enemigo se mueve de derecha a izquierda en bucle.
- **Enemigo tira-proyectiles (OPCIONAL):** es un enemigo que lanza ataques a larga distancia, como referencia de los Hermanos Martillo de Mario Bros. Se ha diseñado para meter más jugabilidad al juego si el diseño de niveles es muy repetitivo.

<p align="center">
  <img src="Images/GDD/Enemy.png" alt="" width="500"/>
</p>

### 3.6 Tiempo límite y puntuación

 Cada uno de los niveles cuenta con un tiempo objetivo que puede superar para conseguir puntos adicionales. Cuanto más tiempo le sobre al jugador al completarlo, más puntos extra obtendrá. Por el contrario, si no consigue superar el nivel dentro del tiempo establecido, recibirá una penalización que se volverá más fuerte progresivamente cuanto más tiempo pase en el nivel. Los enemigos derrotados también darán algo de puntuación. El daño que sufre el jugador a lo largo del nivel reduce ligeramente la puntuación que se puede conseguir al final del nivel. 

Además, en cada nivel tienes estrellas que puedes conseguir superando el nivel con un requisito mínimo de puntuación. Las estrellas máximas que puedes conseguir en cada nivel son 3.


### 3.6.1 Formas de conseguir puntos en los niveles:

1. **Completando el nivel sin requisitos:** Cuando el jugador complete el nivel con éxito, siempre ganará 500 puntos con los que podrá recibir un progreso notable en conseguir la primera estrella y que después de esa estrella necesite tener los otros parámetros en cuenta para conseguir las dos siguientes.

2. **Completando el nivel a tiempo:** Si el tiempo que el jugador pasa en el nivel es menor que el objetivo establecido, conseguirá una puntuación extra según lo rápido que lo ha vencido, con un exponente de base 1,5 en el tiempo objetivo y un multiplicador x100 para que se ajuste fácilmente a los otros parámetros de puntuación del nivel.

A partir de los 3000 puntos conseguidos por tiempo ahorrado, se añade un límite suave para que no se pueda conseguir demasiada puntuación después de ese punto.

<p align="center">
  <img src="Images/GDD/Puntos tiempo.jpg" alt="" width="500"/>
</p>
a
***Fórmula de puntuación por el tiempo tardado (sólo disponible cuando el tiempo objetivo del nivel > tiempo en el nivel)***

<p align="center">
  <img src="Images/GDD/Softcap tiempo.jpg" alt="" width="500"/>
</p>
a
***La puntuación por tiempo se establecerá por este valor cuando se superen los 3000 puntos, haciendo que sea mucho más difícil conseguir más puntos a partir de ese límite***

3. **Derrotando enemigos a lo largo del nivel:** Para que los enemigos hagan algo más que solo ser obstáculos por los niveles, estos también dan algo de puntuación según los que has derrotado del nivel. Por ejemplo, si derrotas a 8 enemigos en un nivel donde habían 12, ganarás la misma puntuación en ese nivel que en uno donde derrotas a 4 de 6. También se usará un multiplicador que afectará a los puntos que el jugador obtiene de los enemigos, dependiendo del mundo en el que estés: (500 + 250 * mundo), salvo en el nivel 15, que entonces será 1500.

<p align="center">
  <img src="Images/GDD/Puntos enemigos.jpg" alt="" width="500"/>
</p>

***Fórmula de puntuación por los enemigos derrotados***

4. **Vencer enemigos con proyectiles tirados con slow motion:** Aprovechando que tenemos la mecánica de aura, hemos hecho que eliminar enemigos con ataques de slow motion (o con el modo aura activo) den al jugador un bonus pequeño de puntuación aparte del que ya gana por derrotar a los enemigos. Básicamente es la misma fórmula que con los enemigos derrotados, pero sustituye los enemigos derrotados normalmente por los derrotados solo con el modo slow motion, y también divide el multiplicador dependiente del nivel entre 10.

## 3.6.2 Cómo puedes perder puntos en el nivel:

1. **Tardando demasiado tiempo en completar el nivel:** Si el jugador recibe cualquier fuente de daño durante el nivel, se guardará si consigue completar el nivel para castigarlo ligeramente por haber recibido daño. Cada golpe que el jugador reciba le quitará 50 puntos en la puntuación final del nivel.


<p align="center">
  <img src="Images/GDD/PuntosPenalizar.jpg" alt="" width="500"/>
</p>

***Fórmula de puntuación por los enemigos derrotados***

2. **Sufriendo daño por el nivel:** Si recibes cualquier fuente de daño durante el nivel, se guardará si consigues completar el nivel para castigarte ligeramente por haber recibido daño. Por ahora, nuestro plan es que te quite una cantidad plana de puntuación por cada vida que pierda el jugador.

<p align="center">
  <img src="Images/GDD/NivelGanado.png" alt="" width="500"/>
</p>

***La ventana que aparece cuando se completa el nivel.***


Se observa la pantalla de victoria del nivel. Se muestran las estrellas obtenidas por haber superado su puntuación mínima, en caso de no haber superado dicha puntuación, tendrán todavía dicho hueco vacío. Le siguen líneas de información relacionadas con la suma de puntos totales y su desglose, con todos los parámetros de puntuación que la dan o la quitan. 

Se observan 2 botones para poder salir de esta pantalla: 
El botón de continuar que lleva al selector de niveles y el botón de reiniciar en caso que se quiera jugar el nivel de nuevo.

Finalmente se muestran 3 paneles más de información, uno verde, mostrando el tiempo tardado al superar el nivel, uno azul que mostrará si es que se consigue una nueva puntuación y uno dorado que indicará si es que se ha conseguido un nuevo record de tiempo. Estos 2 últimos se mostrarán siempre que se consiga una mejora en dichos campos.


### 3.7 Niveles
## 3.7.1 Mundo 1
Los 5 primeros niveles del juego, que constituyen el mundo 1, se van a utilizar para introducir al jugador a las mecánicas del juego.
<p align="center">
  <img src="Images/GDD/Nivel1Tiled.png" alt="" width="500"/>
</p>

- **Nivel 1** 
Introducirá al jugador al movimiento del personaje.  
<p align="center">
  <img src="Images/GDD/Nivel2Tiled.png" alt="" width="500"/>
</p>

- **Nivel 2**
Introducirá el ataque de la ardilla añadiendo unos bloques frágiles que bloquean el camino y al final unas dianas a las que hay que disparar para invocar una plataforma que lleve al final del nivel.
<p align="center">
  <img src="Images/GDD/Nivel3Tiled.png" alt="" width="500"/>
</p>

- **Nivel 3**
Enseñará al jugador los enemigos y varias camas de pinchos que pueden hacer daño a la ardilla.
<p align="center">
  <img src="Images/GDD/Nivel4Tiled.png" alt="" width="500"/>
</p>

- **Nivel 4**
Introduce brevemente las cajas irrompibles que se pueden empujar con el jugador y su proyectil de ataque.
<p align="center">
  <img src="Images/GDD/Nivel5Tiled.png" alt="" width="500"/>
</p>

- **Nivel 5**
Introduce la mecánica de símbolos que hay que recoger para poder salir del nivel actual.


- El sexto nivel en adelante irá introduciendo progresivamente los objetos y mecánicas para los puzzles que hay que completar para seguir adelante en el juego.

## 3.7.2 Mundo 2
A partir de este mundo se añade una mayor amplitud en los niveles para que el jugador explore. También se busca aumentar gradualmente la dificultad de los niveles añadiendo una mayor cantidad de amenazas.

- **Nivel 6**

<p align="center">
  <img src="Images/GDD/Nivel6Tiled.png" alt="" width="500"/>
</p>

- **Nivel 7**

<p align="center">
  <img src="Images/GDD/Nivel7Tiled.png" alt="" width="500"/>
</p>

- **Nivel 8**

<p align="center">
  <img src="Images/GDD/Nivel8Tiled.png" alt="" width="500"/>
</p>

- **Nivel 9**

<p align="center">
  <img src="Images/GDD/Nivel9Tiled.png" alt="" width="500"/>
</p>

- **Nivel 10**

<p align="center">
  <img src="Images/GDD/Nivel10Tiled.png" alt="" width="500"/>
</p>


## 3.7.3 Mundo 3
Este mundo aumenta en dificultad al añadir elementos que castigan con la muerte instantánea del jugador. También se introduce la mecánica de “El Suelo es Lava”, por lo que el jugador tiene que ser rápido o terminará siendo tragado por la lava, teniendo que empezar de nuevo el nivel.

- **Nivel 11**

<p align="center">
  <img src="Images/GDD/Nivel11Tiled.png" alt="" width="500"/>
</p>

- **Nivel 12**

<p align="center">
  <img src="Images/GDD/Nivel12Tiled.png" alt="" width="500"/>
</p>

- **Nivel 13**

<p align="center">
  <img src="Images/GDD/Nivel13Tiled.png" alt="" width="500"/>
</p>

- **Nivel 14**

<p align="center">
  <img src="Images/GDD/Nivel14Tiled.png" alt="" width="500"/>
</p>

- **Nivel 15**

<p align="center">
  <img src="Images/GDD/Nivel15Tiled.png" alt="" width="500"/>
</p>

- En el último nivel la lava solo empieza a subir cuando se recogen todas las piezas del símbolo, pero esta sube mucho más rápido que del habitual: El jugador deberá subir rápidamente hacia el portal para ganar el nivel y por lo tanto terminarse el juego.

Estos serán los objetos/obstáculos que se introducirán durante el tutorial y más adelante en el juego:

- **Plataformas que se mueven:** son como cualquier plataforma por la que la ardilla puede caminar, con la diferencia de que se moverán de una dirección a la siguiente lentamente. Podemos hacer que se muevan horizontalmente, verticalmente y hasta diagonalmente según la necesidad en el nivel.

- **Cajas frágiles e irrompibles:** el jugador las puede mover empujando desde un lado o usando el proyectil de ataque del personaje. Las cajas tendrán tamaños distintos. También habrá cajas frágiles de color azul aclarado que no pueden empujarse y se romperán tras tocar un ataque del jugador.

<p align="center">
  <img src="Images/GDD/EmpujeCaja.png" alt="" width="500"/>
</p>

***La ardilla empujando una caja irrompible moviéndose hacia la derecha. También puedes mover la caja ligeramente con el ataque del jugador si es indestructible. Esto destruirá el proyectil cuando toque la caja, sin embargo.***

- **Pinchos/bloques dañinos:** tocarlos daña al jugador y le quita una vida.

- **Pinchos más letales:** son más grandes, llamativos y quitan toda la vida. Están para darle más vida al ambiente, como alternativa a los huecos sin fondo, y también para dar más juego a los peligros que se le puedan presentar al jugador.

<p align="center">
  <img src="Images/GDD/Obstacle.png" alt="" width="500"/>
</p>

### 3.8 Controles

Solo se usarán el clic izquierdo y derecho del ratón, en combinación con el movimiento del ratón, que será apoyado/indicado con la aparición de un icono de cursor en la pantalla.

**Click izquierdo:** nada más hacer clic izquierdo se entra en estado de movimiento, donde podemos ver 2 tipos de comportamiento:

- **Un click:** la ardilla se mueve a la posición del cursor. Detectará si tiene que correr o saltar dependiendo de la posición del cursor respecto a la ardilla.
- **Mantener pulsado:** se detecta el input de movimiento de forma constante, y por lo tanto la ardilla seguirá continua e inmediatamente la dirección y posición del cursor a medida que el jugador va arrastrando el ratón.

<p align="center">
  <img src="Images/GDD/Controles2.png" alt="" width="600"/>
</p>

***Foto explicativa movimiento con click izquierdo***

**Click derecho:** se entra en el estado de ataque, donde la ardilla podrá lanzar proyectiles. Si está en tierra, se quedará quieta; si está en el aire, conservará la inercia del movimiento hasta quedarse sin ella. Podemos ver 2 tipos de comportamiento:

- **Mantener pulsado:** aparecerá una predicción de trayectoria y fuerza del proyectil, que el jugador podrá ir ajustando mediante el movimiento del ratón. Una vez soltado el botón, se efectuará el disparo.
- **Un click:** al estar diseñado de forma que se haga un pre-aim a la hora de efectuar un ataque, en este caso, aunque no se pueda efectuar el primer paso de forma eficaz, se seguirá lanzando un proyectil, pero saldrá con una trayectoria totalmente errónea.

<p align="center">
  <img src="Images/GDD/Controles1.png" alt="" width="600"/>
</p>

***Foto explicativa ataque con click derecho***


---

## 4. Diseño

### 4.1 Puzles

**Diana:**
Se presenta un camino sin salida, donde habrá una serie de dianas, moviéndose en constante movimiento hacia arriba y hacia abajo. La ardilla tendrá que acertar en todas, con su proyectil para poder accionar una plataforma, que le permitirá seguir con el nivel.
Habrá un instante donde con el pre-aim de la ardilla podrás acertar a todas las dianas a la vez, con un solo disparo. Aquí se presenta la dualidad de ser paciente y tirar todas de una, o ser ágil con el disparo y acertar disparando singularmente a cada una de ellas.

<p align="center">
  <img src="Images/GDD/Puzzle1.png" alt="" width="1000"/>
</p>

**Entorno interactuable:**
Se presenta de nuevo un camino, aparentemente sin salida. Mediante el uso del lenguaje visual, se presentará a la ardilla una pista de elementos de entorno con los que puede interactuar con su disparo para abrirse camino, tendrán que ser disparados una o varias veces dependiendo del elemento.

<p align="center">
  <img src="Images/GDD/Puzzle2.png" alt="" width="1000"/>
</p>

**Progreso In game:**

<table>
  <tr>
    <td align="center">
      <img src="Images/GDD/AtaqueArdilla.png" alt="" width="400"/>
    </td>
    <td align="center">
      <img src="Images/GDD/InGame4.png" alt="" width="400"/>
    </td>
  </tr>
</table>

### 4.2 Mundos

- **Mundo Fantasía:** Tutorial/Introducción al juego
- **Mundo Asiático:** Aumento en dificultad y uso de piezas de símbolos
- **Mundo Infierno:** Obstáculos mortales (Pinchos mortales y lava)

---

## 5. Interfaz

### 5.1 Menús

Los menús del juego son: el menú principal, el menú de selección de niveles, el menú de pausa durante un nivel, los ajustes fuera de un nivel y los créditos.


#### **Pantalla de menú principal:**

<p align="center">
  <img src="Images/GDD/MainMenu.png" alt="" width="500"/>
</p>

**Vista In Game:**

<p align="center">
  <img src="Images/README/MenuPrincipal.png" alt="" width="500"/>
</p>


#### **Pantalla de ajustes** (una ventana emergente que se superpone a la pantalla de menú principal)

<p align="center">
  <img src="Images/GDD/Ajustes.png" alt="" width="500"/>
</p>

**Vista In Game:**

<p align="center">
  <img src="Images/README/Ajustes.png" alt="" width="500"/>
</p>

**Notas extra:** cuanta mayor sensibilidad en los ajustes (entre los valores 1 y 5), menos distancia/altura del cursor se necesitará para hacer que la ardilla corra/salte respectivamente. Cada barra de los ajustes, a la izquierda del deslizador, tendrá su mitad de color verde mientras que el resto se verá de negro. También se observa un botón de contorno rojo que tal y como señala su título, servirá para poder resetear todo el progreso del juego, borrando todas las puntuaciones conseguidas en todos los niveles. Se empieza de nuevo en el nivel uno, con el resto de niveles todavía por desbloquear.


#### **Pantalla de créditos**

<p align="center">
  <img src="Images/GDD/Creditos.png" alt="" width="500"/>
</p>

**Vista In Game:**

<p align="center">
  <img src="Images/GDD/CreditosInGame.png" alt="" width="500"/>
</p>

Tendrá 1 línea de texto dedicada a nombrar el estudio. Aunque principalmente se centrará en dar crédito a todos los assets utilizados (ya sean nuestros o utilizados), siendo estos divididos en las secciones de Sonido, Música y Visuales/Arte.


#### **Pantalla de pausa en un nivel**

<p align="center">
  <img src="Images/GDD/MenuPausa.png" alt="" width="500"/>
</p>

**Vista In Game:**

<p align="center">
  <img src="Images/GDD/MenuPausaInGame.png" alt="" width="500"/>
</p>

Se presenta una ventana emergente en medio de la pantalla. Cuando sale, hace que la escena del nivel quede de fondo, con una tonalidad algo opaca. Tenemos los botones:

1. Reanudar la partida.
2. Reiniciar el Nivel.
3. Controladores, como en el menú de ajustes:
   - Sonido
   - SFX
   - Sensibilidad
4. Salir del Nivel: que te llevará al Selector de Niveles.

### 5.2 Niveles

<p align="center">
  <img src="Images/GDD/Seleccion.png" alt="" width="500"/>
</p>

**Vista In Game:**
<p align="center">
  <img src="Images/README/NivelSelector.png" alt="" width="500"/>
</p>

A la hora de seleccionar el nivel a jugar, como el mapa de niveles es más grande que la propia cámara, haremos que si acercas el ratón al extremo de la pantalla, la cámara se mueva hacia ese lado pasados unos pocos instantes si no alejando la pantalla de ese extremo.

<p align="center">
  <img src="Images/README/DatosNivel.png" alt="" width="500"/>
</p>

Cuando el jugador pulse a un icono del nivel (es decir, un círculo que muestra las estrellas que ha conseguido el jugador si ya ha jugado el nivel, pero el cual estará vacío si no lo ha superado aún) se mostrará una ventana que indicará las estrellas conseguidas en el nivel, cómo se consiguen (requisito de puntos en el nivel para obtenerlas), la mejor puntuación en el nivel, y el mejor tiempo en el nivel, aprovechando la mecánica contrarreloj del juego y también para aportar algo de rejugabilidad al juego.

Los niveles deberán vencerse secuencialmente del primero al último y no se puede pasar al siguiente mundo hasta que ganes todos los niveles del mundo anterior. Los mundos inaccesibles se verán con un poco menos de opacidad de la normal, y los niveles bloqueados (es decir, los que no tienen su nivel anterior vencido) mostrarán un candado.

### 5.3 UI

La UI del juego durante el gameplay principal del juego es:

<p align="center">
  <img src="Images/GDD/Gameplay.png" alt="" width="500"/>
</p>

La pantalla del juego se verá completa, y se apreciarán en la esquina superior izquierda las vidas (corazones) de la ardilla, el progreso en la colección de las piezas del símbolo del nivel (si existe, que en caso de que no simplemente no estará presente en la interfaz), en la esquina superior derecha estará el botón de pausa, y en la esquina inferior izquierda se verá un recordatorio para los controles del juego (posiblemente se puedan quitar en los ajustes del juego).

---

## 6. Experiencia de juego

El nivel se presenta con una presión contrarreloj para acabarlo, donde para avanzar tendrás que realizar los movimientos adecuados con la ardilla, accionados por el movimiento del ratón, para superar el diseño plataformero del nivel, ya sea corriendo, saltando o esquivando a los enemigos que te vayas encontrando, con la posibilidad de eliminarlos mediante el modo ataque.

A medida que vas progresando en el nivel, te encontrarás con los distintos trozos de kanji a recoger para poder terminarlo. Para llegar a ellos tendrás que encontrar el camino correcto, ya sea mediante plataformas o la resolución de puzzles en los que interviene la mecánica de ataque como método de solución.

Finalmente, tras superar el nivel, se te dará un resultado en forma de puntuación que depende de factores como el tiempo tardado en completarlo y los enemigos derrotados. En función de cuántos puntos se hayan conseguido, el jugador podrá ser recompensado con estrellas en el nivel, con un máximo de 3. Cada una de las estrellas tiene un mínimo de puntuación a superar, siendo la 1.ª la más baja y la 3.ª la más alta.

---

## 7. Estética y Contenido

Buscamos simplicidad de formas, como en Mario Bros. Pero una paleta de color más suave como en la siguiente portada de Rayman, y evitar colores muy saturados.

<table>
  <tr>
    <td align="center">
      <img src="Images/GDD/Mario.png" alt="" width="400"/>
    </td>
    <td align="center">
      <img src="Images/GDD/RayMan.png" alt="" width="400"/>
    </td>
  </tr>
</table>

---

## 8. Coding

### 8.1 State Pattern

Implementaremos una máquina de estados para gestionar los estados de la ardilla. Esta se compondrá de los siguientes estados:

<p align="center">
  <img src="Images/GDD/StateMachine.png" alt="" width="500"/>
</p>

*El valor 0 indica false, mientras que el valor 1 indica true.*

### 8.2 Component Pattern

Aplicaremos el patrón de componentes para los elementos del juego que comparten comportamiento. Por ejemplo, los enemigos comparten el mismo tipo de movimiento (vertical u horizontal, variando únicamente el eje), colisionan con la ardilla, mueren al recibir el impacto de su proyectil, etc. Encapsular estos comportamientos en componentes evita duplicar código y facilita añadir nuevos enemigos.

---

## 9. Referencias

- **PopTropica:** en el movimiento con el ratón.
- **Raft Wars:** para el ataque del jugador.
- **Cut the Rope 2:** diseño de UI de selección de niveles.

---

# Assets del juego

Por el momento, todos los assets que hemos usado por el momento son algo simples y provisionales porque nos hemos centrado más en hacer el juego jugable. Intentaremos organizarnos para
ir trabajando en el arte y lo que nos queda del proyecto. Lo que tenemos pensado para el futuro es que se vieran un poco como Super Mario Bros, pero también con algo de detalle como en Rayman Legends. Por ahora, sin embargo, hemos optado por coger assets que encajaban más con Super Mario Bros, pero sin demasiados detalles y como ya he dicho antes, con una buena parte de simplicidad.

## Fuentes de los assets

- Fuentes para la UI del menú principal, ajustes, pausa, puntuación y créditos: Kenney.nl. Licencia Libre.

https://kenney.nl/assets/ui-pack

https://kenney.nl/assets/game-icons

https://kenney.nl/assets/fantasy-ui-borders

- Fuentes para la superficie de los niveles: PIPOYA FREE RPG TILESET 32x32 Pixel

https://pipoya.itch.io/pipoya-rpg-tileset-32x32

- Ardilla (jugador): Vexels.com: Licencia Propietaria

- Bellota (proyectil de ataque): Pngtree.com: Licencia Propietaria

- Loro (enemigo): Vecteezy.com: Licencia Propietaria

- Botón de juego: Pinterest.com: Licencia Libre

- Portal de la meta: itch.io: Licencia Libre

- Pinchos normales: Vecteezy.com : Licencia Propietaria

- Flecha de cursor: Flaticon.es: Licencia Propietaria

- Diana flotante: Pngtree.com: Licencia Propietaria

- Plataforma flotante de hierba: Pixabay: Licencia Libre

- Escenario del nivel/créditos: itch.io : Licencia Libre

- Escenario de selección de nivel: Pinterest.com: Licencia Libre

- Corazón de vidas: Clipartpng.com: Licencia Propietaria

- Caja de madera: Opengameart.org: Licencia Libre

- Fondo Mundo 1: Canva.com: Licencia Libre

- Fondo Mundo 2: Pixabay.com. Licencia de contenido de Pixabay
  https://pixabay.com/illustrations/mountain-cloud-fog-chinese-style-7618940/
  
- Fondo Mundo 3: Arte hecho por AlexAntropov86, Pixabay.com. Licencia de contenido de Pixabay
 https://pixabay.com/es/illustrations/lava-magma-islas-venus-paisaje-3492940/

- Efecto Aura Personaje: Aura VFX assets por Dolkyns. itch.io. Licencia CCBY
https://dolkyns.itch.io/aura-pack-animated-2d-vfx

-Assetes Musica y Sonido: Pixabay Sound, FreeSound.org
