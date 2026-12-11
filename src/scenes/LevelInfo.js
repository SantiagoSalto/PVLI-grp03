import TimersScoreManager from '../managers/TimersScoreManager.js';
import AudioManager from '../managers/AudioManager.js';

export default class LevelInfo extends Phaser.Scene {

    constructor(){
        super({ key: 'LevelInfo'});
    }

    init(data) {
        this.level = data.level;   //nivel elegido en LevelSelector
    }

    create(){
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        new AudioManager(this).addButtonClicks();

        this.timescoreManager = new TimersScoreManager(this); // Manager de tiempo y puntuación para leer la puntuación, las estrellas, el tiempo tardado y el tiempo objetivo

        // Coge la mejor puntuación y tiempos del almacén local si existe. Si no, crea un vacío con la ayuda del timescoreManager vacío por defecto
        if (!localStorage.getItem('recordpuntos')) localStorage.setItem('recordpuntos', JSON.stringify(this.timescoreManager.mejorpuntos)) 
        if (!localStorage.getItem('recordtiempo')) localStorage.setItem('recordtiempo', JSON.stringify(this.timescoreManager.mejortiempo))

        //-------------RECTANGULO NEGRO OPACO FONDO------------
        let overlay = this.add.rectangle(ancho / 2, alto / 2, ancho, alto, 0x000000);
        overlay.setAlpha(0.6); // 60% de opacidad. Oscurece Main Menu
        overlay.setInteractive(); //Bloquea Clicks a botones fuera de la escena

        //---------BLOQUE AZUL MENU----------
        this.background = this.add.image(ancho/2, alto/2, 'blueSquare');
        this.background.setScale(3);

        // Nivel
        const tituloY = this.background.y - this.background.displayHeight/2 - 6;

        let bloqueTitulo = this.add.image(ancho/2, tituloY, 'blueSquare');
        bloqueTitulo.setScale(2, 0.45); //mas ancho que alto

        let titulo = this.add.text(ancho/2, tituloY, "Nivel " + this.level, {
            fontFamily: 'Arial',
            fontSize: '28px',
            color: '#ffffffff',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        });
        titulo.setOrigin(0.5);

        //---------ESTRELLAS---------
        //Hecho sin contenedores
        const estrellaX = ancho/2 -100;
        const estrellaY = alto/3.5; 

        const estiloPuntuacion = {
            fontFamily: 'Arial',
            fontSize: '15px',
            color: '#000000ff',
            fontStyle: 'bold'
        };
        
        const mejorpuntos = JSON.parse(localStorage.getItem('recordpuntos'));
        const mejortiempo = JSON.parse(localStorage.getItem('recordtiempo')); 
 
        //---Estrella 1---

        let nostar = this.add.image(estrellaX, estrellaY, 'nostar');
        nostar.setScale(1.2)

        let puntuacion = this.add.text(estrellaX,estrellaY, this.getStarScore(this.level, 1),estiloPuntuacion);
        puntuacion.setOrigin(0.5);

        if (this.checkStar(this.level, 1, mejorpuntos[this.level-1])) nostar.setTexture('star');

        //---Estrella 2---

        let nostar1 = this.add.image(estrellaX+ 100, estrellaY, 'nostar');
        nostar1.setScale(1.2)
        let puntuacion1 = this.add.text(estrellaX + 100,estrellaY, this.getStarScore(this.level, 2), estiloPuntuacion);
        puntuacion1.setOrigin(0.5);

        if (this.checkStar(this.level, 2, mejorpuntos[this.level-1])) nostar1.setTexture('star');

        //---Estrella 3---

        let nostar2 = this.add.image(estrellaX + 200, estrellaY, 'nostar');
        nostar2.setScale(1.2)
        let puntuacion2 = this.add.text(estrellaX + 200,estrellaY, this.getStarScore(this.level, 3), estiloPuntuacion);
        puntuacion2.setOrigin(0.5);

        if (this.checkStar(this.level, 3, mejorpuntos[this.level-1])) nostar2.setTexture('star');


        //-----------------TEXTOS PUNTUACION Y TIEMPO--------------
        //cogemos la poscion donde esta el bloque y le restamos la mitad de su ancho = BORDE IZQUIERDO BLOQUE AZUL
        //  + un margen
        const margenIzquierdo = this.background.x - (this.background.displayWidth/2) + 100;
        const puntuacionY = alto/2 -15;
        const tiempoY = alto/2 + 20;
        const margenX = this.background.x + this.background.displayWidth/2;


        const estiloTitulos = {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffffff',
            fontStyle: 'bold'
        };

        const estiloPuntos = {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#eaff02f1',
            fontStyle: 'bold'

        };



        // Mejor Puntuacion
        let bestScore =  this.add.text(margenIzquierdo, puntuacionY, "Mejor puntuación: ", estiloTitulos);

        // El texto dinámico empieza donde termina la etiqueta (usando su ancho 'displayWidth') más un pequeño espacio
        this.valorBestScore = this.add.text(margenIzquierdo + bestScore.displayWidth + 10, puntuacionY, mejorpuntos[this.level - 1], estiloPuntos);

        // Mejor tiempo
        let bestTime = this.add.text(margenIzquierdo, tiempoY, "Mejor tiempo: ", estiloTitulos);

        this.valorBestTime = this.add.text(margenIzquierdo + bestTime.displayWidth + 10, tiempoY, this.timeevaluate(mejortiempo[this.level-1]), estiloPuntos);

        // Tiempo objetivo
        let TimeObjective = this.add.text(margenIzquierdo - 20, tiempoY - 70, "Tiempo objetivo: ", estiloTitulos);

        this.valorTimeObjective = this.add.text(margenIzquierdo + bestTime.displayWidth + 20, tiempoY - 70, this.timeevaluate(this.objectivetime()), estiloPuntos);

        //--------------------BOTONES JUGAR Y SALIR--------------
        //Boton play

        var play = this.crearBordeConTexto(ancho/2, alto/1.5, 200, 50, 'greenSquare', "Jugar",{
            fontSize: '25px',
            stroke: '#000000ff',
            strokeThickness: 4
        });
        play.borde.setInteractive();

        play.borde.on('pointerdown', () => {
            this.scene.stop('LevelSelector'); //Paramos escena padre
            this.scene.stop(); //Paramos escena pop-up
            this.scene.start("PlayScene", { level: this.level }); //Iniciamos nivel
        });
        
        //Boton exit
        var exit = this.add.image(margenX, 120, 'exit_button');
        exit.setScale(1.5);
        exit.setInteractive();

        exit.on('pointerdown', () => {
            this.scene.stop();
            this.scene.resume('LevelSelector'); 
        });
        
    }
    timeevaluate(seconds) // El tiempo transcurrido en el nivel se pasa en el siguiente formato: {"minutos"/"segundos","milisegundos"}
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
    objectivetime()
    {
        return this.timescoreManager.objetivo[this.level - 1];
    }
    checkStar(level, star, puntos)
    {
        return puntos >= this.timescoreManager.estrellas[level-1][star-1];
    }
    getStarScore(level, star)
    {
        return this.timescoreManager.estrellas[level-1][star-1];
    }

    crearBordeConTexto(x, y, anchoCaja, altoCaja, textura, texto, estiloPersonalizado = {}) 
    {
    const borde = this.add.nineslice(x,y,textura,0,anchoCaja,altoCaja,16,16,16,16);        

    const contenido = this.add.text(x, y,texto,{
        fontFamily: 'Arial',
        fontSize: '48px',
        color: '#ffffff',
        fontStyle: 'bold'
    }).setOrigin(0.5); 
    contenido.setStyle(estiloPersonalizado);
    return { borde, contenido };
    }
};