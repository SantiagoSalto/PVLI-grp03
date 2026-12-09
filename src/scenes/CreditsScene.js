import AudioManager from '../managers/AudioManager.js';

export default class CreditsScene extends Phaser.Scene {

constructor() {
    super({ key: 'CreditsScene' });
}

create() {
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        new AudioManager(this).addButtonClicks();

        const estilo1 = {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#3f2929ff',
            fontStyle: 'bold'
        }

        const estilo2 = {
            fontFamily: 'Arial',
            fontSize: '30px',
            color: '#ffffffff',
            fontStyle: 'bold'
        }
        //----------------BACKGROUND-----------------
        this.background = this.add.image(ancho/2, alto/2, 'background3');

        //--------------------------TÍTULO--------------------------
        let overlay = this.add.rectangle(ancho / 2, 60, ancho/2-5, alto/6-5, 0x000000);
        overlay.setAlpha(0.6); // 60% de opacidad. Oscurece Main Menu
        this.titulo = this.crearBordeConTexto(ancho / 2, 60, ancho / 2, alto / 6, 'border', 'Créditos');
        const mitadAncho = this.titulo.borde.width/2;
        this.fade = this.add.image(this.titulo.borde.x-mitadAncho, this.titulo.borde.y,'divider')
        .setOrigin(1,0.5);
        
        this.fade2 = this.add.image(this.titulo.borde.x + mitadAncho, this.titulo.borde.y, 'divider')
        .setOrigin(0,0.5)
        .setFlipX(true);

        //------------STUDIO----------
        //Bloque opaco fondo
        let overlay2 = this.add.rectangle(180, 160, ancho/3-5, alto/10-5, 0x000000);
        overlay2.setAlpha(0.6);
        this.studio = this.crearBordeConTexto(180, 160, ancho/3, alto/10, 'border2','Hecho por: KOSA Studios', {fontSize: '18px', color: '#6f3838'});

        //--------------------BLOQUES DE CREDITOS--------------
        let overlay3 = this.add.rectangle(ancho/2+30, 180, ancho/3-5, alto/8-5, 0x000000);
        overlay3.setAlpha(0.6);
        this.assets = this.crearBordeConTexto(ancho/2+30, 180, ancho/3, alto/8, 'border3', 'Assets Utilizados', estilo2);

        let sonido = this.add.image(150, alto/1.45, 'yellowSquare');
        sonido.setScale(1.5);
        sonido.scaleX = 1.5;
        sonido.scaleY = 2.5;

        let music = this.add.image(ancho/2, alto/1.45, 'yellowSquare');
        // music.setScale(1.5);
        music.scaleX = 1.5;
        music.scaleY = 2.5;

        let visuales = this.add.image(ancho-150, alto/1.45, 'yellowSquare');
        // visuales.setScale(1.5);
        visuales.scaleX = 1.5;
        visuales.scaleY = 2.5;

        const margenSonido = sonido.x - (sonido.displayWidth/2);
        const margenMusic = music.x - (music.displayWidth/2);
        const margenVisual = visuales.x - (visuales.displayWidth/2);
                         //Y                                        //margen
        const bloquesY = (alto / 1.45) - (sonido.displayHeight / 2) + 20;

        let titlesonido = this.add.text(margenSonido + 100, bloquesY, "Sonido:", estilo1)
        let titlemusic = this.add.text(margenMusic + 100, bloquesY, "Music:", estilo1)
        let titlevisuales = this.add.text(margenVisual + 100, bloquesY, "Visuales:", estilo1)

        //alineado centro horzontal (0.5) y arriba vertical (0)
        titlesonido.setOrigin(0.5, 0)
        titlemusic.setOrigin(0.5, 0)
        titlevisuales.setOrigin(0.5, 0)

        //Boton exit
        var exit = this.add.image(ancho-50, 50, 'exit');
        exit.setInteractive();

        exit.on('pointerdown', () => {
            this.scene.stop();
            this.scene.start('MainMenuScene');
        });
    }

    //Funcion auxiliar para crear facilmente bordes, con texto centrado.
    crearBordeConTexto(x, y, anchoCaja, altoCaja, textura, texto, estiloPersonalizado = {}) 
    {
    //Principio del 9-Slice Scaling (Para que los bordes de la imagen no esten distorsionados)
    const borde = this.add.nineslice(
        x,          //Posicion x
        y,          //Posicion y
        textura,    //Textura del borde
        0,          //Frame de la imagen: 0 (Imagen sin frames)
        anchoCaja,  //Ancho total a estirar
        altoCaja,   //Alto total a estirar
        32,         // Borde Izquierda
        32,         // Borde Derecha
        32,         // Borde Arriba
        32);        // Borde Abajo

    
    //Declaro el texto con un estilo por defecto
    const contenido = this.add.text(x, y,texto,{
        fontFamily: 'Arial',
        fontSize: '48px',
        color: '#ffffff',
        fontStyle: 'bold'
    }).setOrigin(0.5); //Centrado del texto

    //Como ya tengo varios estilos creados, declaro un parametro para dar la posibilidad
    //de asignar uno nuevo o cambiar algunos detalles menores del por defecto
    contenido.setStyle(estiloPersonalizado);

    return { borde, contenido };
    }
}