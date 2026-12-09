import TimersScoreManager from '../managers/TimersScoreManager.js';
import AudioManager from '../managers/AudioManager.js';

export default class WinScene extends Phaser.Scene{

constructor() {
    super({ key: 'WinScene' }); 
}

    create(){
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        this.timescoreManager = new TimersScoreManager(this); // Manager de tiempo y puntuación, necesarios para evaluar la puntuación conseguida en el nivel.
        new AudioManager(this).playMusic('music_win', false);  // una vez, sin bucle
        new AudioManager(this).addButtonClicks();

        this.audio = new AudioManager(this); // Manager de audio añadido.

        //Creamos manualmente rectangulo negro que ocupe toda la pantalla
        let overlay = this.add.rectangle(ancho / 2, alto / 2, ancho, alto, 0x000000);
        overlay.setAlpha(0.6); // 60% de opacidad. Oscurece Main Menu
        overlay.setInteractive(); //Bloquea Clicks a botones fuera de la escena

        this.background = this.add.image(ancho/2, alto/2, 'blueSquare');
        this.background.setScale(3);
        
        const playscene = this.scene.get('PlayScene'); // Cogemos PlayScene para pillar las variables de tiempo, enemigos derrotados y de qué forma se han derrotado

        // Ventana de tiempo transcurrido en el nivel, arriba de la ventana de nivel ganado.
        var TimeWindow = this.add.image(ancho/2, alto/10, 'greenSquare');
        TimeWindow.setScale(3.5, 0.5);
        var TimeText = this.add.text(ancho/2, alto/10, "Tiempo tardado: " + this.timeevaluate(playscene.leveltimer) + " segundos", {
            fontFamily: 'Arial',
            fontSize: '20px',
            fontStyle: 'bold',
            color: 'rgb(255, 255, 255)',
            stroke: '#000000ff',
            strokeThickness: 3
        });
        TimeText.setOrigin(0.5);


        //Boton continuar ->level selector
        var resume = this.add.image(ancho/2, alto/2 + 70, 'bluebutton');
        resume.setScale(0.5);
        resume.setInteractive();

        //texto
        var resetTexto = this.add.text(ancho/2, alto/2 + 70, 'CONTINUE', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#000000ff',
            fontStyle: 'bold'
        });
        resetTexto.setOrigin(0.5);

        resume.on('pointerdown', () => {
            this.scene.stop('PlayScene');
            this.scene.stop();
            this.scene.start('LevelSelector'); 
        });

        //boton reset nivel 
        var reset = this.add.image(ancho/2, alto/2 + 130, 'bluebutton');
        reset.setScale(0.5);
        reset.setInteractive();

        // Posición de las estrellas en la ventana de nivel ganado.
        const estrellaX = ancho/2 -100;
        const estrellaY = alto/3.8; 

        const estiloPuntuacion = {
            fontFamily: 'Arial',
            fontSize: '15px',
            color: '#000000ff',
            fontStyle: 'bold'
        };


        //texto
        var resetTexto = this.add.text(ancho/2, alto/2 + 130, 'RESET', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#000000ff',
            fontStyle: 'bold'
        });
        resetTexto.setOrigin(0.5);

        reset.on('pointerdown', () => {
            this.scene.stop();
            this.scene.start('PlayScene'); 
        });


        // Puntos totales conseguidos en el nivel
        var puntos = 0;
        // Siempre ganas 500 puntos cuando acabas el nivel (la penalización reduce esta puntuación, sin embargo)
        var completedpoints = 500;


        // Puntos conseguidos por la puntuación.
        var timepoints = 0;

        // En caso de tardar demasiado, usa un multiplicador que baja para quitar los puntos de los demás parámetros positivos.
        var timepenpoints = 1;

        // Puntos conseguidos por derrotar enemigos
        var enemiespoints = 0;
        // Lo mismo pero para los que se han derrotado con slowmotion
        var enemiesaurapoints = 0;

        // Puntos que se quitarían cuando el jugador sufre daño.
        var playerdamagedpoints = 0;


        var top = alto/2-90;

        // Para evitar huecos entre fuentes de puntos, se usa una variable para que los otros parámetros se escriban debajo del último texto escrito.
        var textposition = alto/2-50;

        // Evaluación de puntos conseguidos por tiempo y texto (o penalización de tiempo)
        if (playscene.objectivetime() > playscene.leveltimer) // Si se ha terminado el nivel antes de que se supere el objetivo.
        {
            timepoints = ((playscene.objectivetime()**1.5/playscene.leveltimer)) * 100; // Fórmula de puntos por tiempo ahorrado.
            if (timepoints >= 3000) // Softcap para prevenir que se consigan demasiados puntos si vas lo suficientemente rápido.
            {
                timepoints = 3000 + (timepoints-3000)**0.6;
            }
            puntos += timepoints; // Puntos totales += puntos conseguidos por tiempo
            var timepointstext = this.add.text(ancho/2,textposition, "Tiempo tardado: +" + Math.floor(timepoints) + "pts", {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: 'rgb(26, 129, 0)',
                fontStyle: 'bold'
            });
            textposition += 20;
        }
        else if (playscene.objectivetime() < playscene.leveltimer) // Penalización de tiempo (no ocurre si el tiempo en nivel = tiempo objetivo, pero no es fácil que pase)
        {
            timepenpoints = (playscene.objectivetime()/playscene.leveltimer)**2; // Fórmula de penalización por tiempo tardado
            completedpoints *= timepenpoints; // Reduce la puntuación de nivel completado con la penalización como se ha explicado previamente en la introducción de la variable
            var timepointstext = this.add.text(ancho/2,textposition, "Tiempo tardado: x" + Phaser.Math.FloorTo(timepenpoints, -3, 10) + "pts", {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: 'rgb(177, 0, 0)',
                fontStyle: 'bold'
            });
            textposition += 20;
        }
        timepointstext.setOrigin(0.5);

        // Evaluación de puntos conseguidos por vencer enemigos (si se ha derrotado al menos a 1)
        if (playscene.enemiesinlevel != 0)
        {
            // Fórmula de puntuación por enemigos derrotados * penalización de tiempo si existe (si no, es 1, por lo que no cambia)
            enemiespoints = Math.floor(((playscene.enemiesdefeated/playscene.enemiesinlevel)*this.timescoreManager.enemyscoremultiplier[playscene.level - 1]) * timepenpoints);
            // Derrotar a enemigos en slow motion da un 10% más de puntuación por cada uno eliminado de esta manera.
            enemiesaurapoints = Math.floor(((playscene.enemiesdefeataura/playscene.enemiesinlevel)*(this.timescoreManager.enemyscoremultiplier[playscene.level - 1]/10)) * timepenpoints);
        }

        // Texto de puntuación por enemigos derrotados/enemigos en el nivel
        if (enemiespoints != 0)
        {
            var enemypointstext = this.add.text(ancho/2,textposition, "Enemigos derrotados: +" + enemiespoints + "pts", {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: 'rgb(26, 129, 0)',
                fontStyle: 'bold'
            });
            enemypointstext.setOrigin(0.5);
            textposition += 20;

            puntos += enemiespoints; // Puntos totales += puntos por enemigos derrotados
        }
        // Texto de puntuación por enemigos derrotados con aura/enemigos derrotados en total
        if (enemiesaurapoints != 0)
        {
            var enemyaurapointstext = this.add.text(ancho/2,textposition, "Aura acumulada: +" + enemiesaurapoints + "pts", {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: 'rgb(26, 129, 0)',
                fontStyle: 'bold'
            });
            enemyaurapointstext.setOrigin(0.5);
            textposition += 20;

            puntos += enemiesaurapoints; // Puntos totales += puntos por enemigos derrotados con aura
        }
        // Evaluación de puntuación por daño recibido (si el jugador ha sido golpeado al menos 1 vez en el nivel)
        if (playscene.playerhit != 0)
        {
            playerdamagedpoints = playscene.playerhit * 50; // Cada vida perdida quita 50 puntos totales
            var playerdamagetext = this.add.text(ancho/2,textposition, "Daño recibido: -" + playerdamagedpoints + "pts", {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: 'rgb(177, 0, 0)',
                fontStyle: 'bold'
            });
            playerdamagetext.setOrigin(0.5);
            textposition += 20;

            puntos -= playerdamagedpoints; // Puntos totales -= puntos quitados por vida perdida
        }

        puntos += completedpoints; // Puntos totales += puntos por nivel completado

        // Usamos una variable distinta porque es la suma total de las otras puntuaciones y se supone que debe estar debajo de las estrellas
        // Texto por puntos totales conseguidos en el nivel
        var puntostext = this.add.text(ancho/2,top, "Puntos totales: " + Math.floor(puntos), {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: 'rgb(255, 255, 255)',
            fontStyle: 'bold'
        });
        var levelcompletedpointstext = this.add.text(ancho/2,top+20, "Nivel completado: +" + Math.floor(completedpoints) + "pts", {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: 'rgb(26, 129, 0)',
            fontStyle: 'bold'
        });
        levelcompletedpointstext.setOrigin(0.5);
        puntostext.setOrigin(0.5);

        // Estrella vacía para cuando no se consigue la estrella (cuando se consigue, permanece temporalmente detrás de la estrella amarilla
        // que aparece, mostrando que se ha conseguido esa estrella)
        let s = this.add.image(estrellaX, estrellaY, 'nostar');
        s.setScale(1.2);
        
        let s1 = this.add.image(estrellaX + 100, estrellaY, 'nostar');
        s1.setScale(1.2);

        let s2 = this.add.image(estrellaX + 200, estrellaY, 'nostar');
        s2.setScale(1.2);

        // Comprueba la primera estrella del nivel (si se puede conseguir o no.)
        if (this.checkStar(playscene.level, 1, puntos)) {
            let nostar = this.add.image(estrellaX, estrellaY, 'star');
            nostar.setScale(0);
            this.tweens.add({ // Animación de aparición de estrella si se ha conseguido en el nivel
                targets: nostar, 
                scale: 1.2,
                duration: 400,
                ease: 'Power2',
                onStart:()=>{this.audio.playSfx('sfx_shine1');}
            });
        }
        // Muestra un texto encima de la estrella con la puntuación necesaria según de la que se trata y del nivel completado.
        let puntuacion = this.add.text(estrellaX,estrellaY, this.getStarScore(playscene.level, 1),estiloPuntuacion);
        puntuacion.setOrigin(0.5);

        // Comprueba la segunda estrella del nivel (si se puede conseguir o no.)
        if (this.checkStar(playscene.level, 2, puntos)) {
            let nostar1 = this.add.image(estrellaX + 100, estrellaY, 'star');
            nostar1.setScale(0);
            this.tweens.add({ // Animación de aparición de estrella si se ha conseguido en el nivel
                targets:nostar1,
                scale: 1.2,
                duration: 400, 
                delay:500,
                ease: 'Power2',
                onStart:()=>{this.audio.playSfx('sfx_shine2');}
            });
        }

        // Muestra un texto encima de la estrella con la puntuación necesaria según de la que se trata y del nivel completado.
        let puntuacion1 = this.add.text(estrellaX + 100,estrellaY, this.getStarScore(playscene.level, 2), estiloPuntuacion);
        puntuacion1.setOrigin(0.5);

        // Comprueba la tercera estrella del nivel (si se puede conseguir o no.)
        if (this.checkStar(playscene.level, 3, puntos)) {
            let nostar2 = this.add.image(estrellaX + 200, estrellaY, 'star');
            nostar2.setScale(0);
            this.tweens.add({ // Animación de aparición de estrella si se ha conseguido en el nivel
                targets:nostar2,
                scale:1.2,
                duration: 400, 
                delay:800,
                ease: 'Power2',
                onStart:()=>{this.audio.playSfx('sfx_shine3');}
            });
        }

        // Muestra un texto encima de la estrella con la puntuación necesaria según de la que se trata y del nivel completado.
        let puntuacion2 = this.add.text(estrellaX + 200,estrellaY, this.getStarScore(playscene.level, 3), estiloPuntuacion);
        puntuacion2.setOrigin(0.5);

        this.checkRecords(puntos, playscene.leveltimer, playscene.level, ancho, alto); // Comprueba los récords previos para el nivel jugado, teniendo en
                                                                                       // cuenta los puntos conseguidos y el tiempo tardado. Ancho y alto se
                                                                                       // usan para crear las ventanas dentro del propio método.
    }
    // Devuelve true si la puntuación conseguida supera la del objetivo de la estrella.
    checkStar(level, star, puntos)
    {
        return puntos >= this.timescoreManager.estrellas[level-1][star-1]; // [level-1][star-1] porque es una array y el primer indice siempre es 0
    }
    // Devuelve la puntuación necesaria para obtener la estrella.
    getStarScore(level, star)
    {
        return this.timescoreManager.estrellas[level-1][star-1]; // [level-1][star-1] porque es una array y el primer indice siempre es 0
    }
    // Comprueba si se han superado los récords de tiempo y puntuación, y se guardan y se crean las ventanas respectivas si es ese el caso.
    checkRecords(nuevaPuntuacion, nuevoTiempo, level, ancho, alto)
    {
        if (localStorage.getItem('recordpuntos')) // ¿Existe un récord de puntos en el almacén local?
        { 
            const mejorpuntos = JSON.parse(localStorage.getItem('recordpuntos')); // Coge el registro del récord de puntos si existe en una variable const
            if (nuevaPuntuacion > mejorpuntos[level-1])
            {
                mejorpuntos[level-1] = Math.floor(nuevaPuntuacion); // Actualiza el índice de mejorpuntos para el nivel ganado.
                localStorage.setItem('recordpuntos', JSON.stringify(mejorpuntos)); // Actualiza el almacén local con el nuevo resultado guardado en la variable recogida anteriormente
                this.createNewScoreWindow(nuevaPuntuacion, ancho, alto); // Ventana de nuevo récord de puntuación
            }
        }   
        else // Si no existe, simplemente se guarda desde el propio timerscoremanager (ya que tiene un récord vacío por defecto) y se añade al almacén local
        {
            this.timescoreManager.mejorpuntos[level-1] = Math.floor(nuevaPuntuacion); // Cambia el timescoremanager vacío para guardar en el índice del nivel actual la puntuación conseguida
            localStorage.setItem('recordpuntos', JSON.stringify(this.timescoreManager.mejorpuntos))
            this.createNewScoreWindow(nuevaPuntuacion, ancho, alto); // Ventana de nuevo récord de puntuación
        }

        if (localStorage.getItem('recordtiempo')) // ¿Existe un récord de tiempos en el almacén local?
        {
            const mejortiempo = JSON.parse(localStorage.getItem('recordtiempo')); // Coge el registro del récord de tiempos si existe en una variable const
            if (nuevoTiempo < mejortiempo[level-1] || mejortiempo[level-1] == 0) // Un nivel con tiempo 0 indica que el nivel no se ha completado, por lo que siempre se guardará el tiempo
                                                                                 // de este nivel en el almacén local si eso sale en el tiempo.
            {
                mejortiempo[level-1] = nuevoTiempo; // Actualiza el índice de mejortiempo para el nivel ganado.
                localStorage.setItem('recordtiempo', JSON.stringify(mejortiempo)); // Actualiza el almacén local con el nuevo resultado guardado en la variable recogida anteriormente
                this.createNewTimeWindow(nuevoTiempo, ancho, alto); // Ventana de nuevo récord de tiempo
            }
        }
        else // Si no existe, simplemente se guarda desde el propio timerscoremanager (ya que tiene un récord vacío por defecto) y se añade al almacén local
        {
            this.timescoreManager.mejortiempo[level-1] = nuevoTiempo; // Cambia el timescoremanager vacío para guardar en el índice del nivel actual el tiempo tardado
            localStorage.setItem('recordtiempo', JSON.stringify(this.timescoreManager.mejortiempo)) // Actualiza el almacén local con el timescoreManager vacío
            this.createNewTimeWindow(nuevoTiempo, ancho, alto); // Ventana de nuevo récord de tiempo
        }
    }
    // Crea una ventana que indica que se ha superado la mejor puntuación previa (creo un método para que no esté en medio del método checkRecords)
    createNewScoreWindow(completedpoints, ancho, alto)
    {
        var newscoreWindow = this.add.image(ancho/2, alto/1.15, 'blueSquare');
        newscoreWindow.setScale(3.5, 0.3);
        var newScoreText = this.add.text(ancho/2, alto/1.15, "¡Nuevo récord de puntuación: " + Math.floor(completedpoints) + " pts!", {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: 'rgb(0, 0, 0)',
            fontStyle: 'bold'
        });
        newScoreText.setOrigin(0.5);
    }
    // Crea una ventana que indica que se ha superado el mejor tiempo previo (creo un método para que no esté en medio del método checkRecords)
    createNewTimeWindow(time, ancho, alto)
    {
        var newTimeWindow = this.add.image(ancho/2, alto/1.06, 'yellowSquare'); // Color amarillo en vez de azul para darle un poco de variedad a las dos ventanas.
        newTimeWindow.setScale(3.5, 0.3);
        var newTimeText = this.add.text(ancho/2, alto/1.06, "¡Nuevo récord de tiempo: " + this.timeevaluate(time) + " segundos!", {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: 'rgb(0, 0, 0)',
            fontStyle: 'bold'
        });
        newTimeText.setOrigin(0.5);
    }
    timeevaluate(seconds) // El tiempo transcurrido en el nivel se pasa en el siguiente formato: {"minutos"/"segundos","milisegundos"}.
                          // Usado para mostrar el tiempo tardado en la ventana de tiempo tardado arriba y en el récord de tiempo si se ha
                          // superado el récord previo.
    {
        var str1 = Math.floor(seconds/60); // Minutos
        var str2 = Math.floor(seconds%60); // Segundos
        var str3 = Math.floor((seconds*1000)%1000); // Milisegundos

        if (str1 < 10) str1 = "0" + str1; // Añadimos ceros detrás de cada número si estos tienen solo una cifra (o menos de tres en el caso de los milisegundos)
        if (str2 < 10) str2 = "0" + str2;
        if (str3 < 100) str3 = "0" + str3;
        else if (str3 < 10) str3 = "00" + str3;

        return str1 + ":" + str2 + "," + str3;
    }
};

