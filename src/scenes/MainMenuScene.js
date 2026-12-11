import AudioManager from '../managers/AudioManager.js';

export default class MainMenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainMenuScene' }); 
    }

    create() {
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        this.background = this.add.image(ancho/ 2, alto / 2, 'background3');
        this.background.setScale(1.3);

        new AudioManager(this).playMusic('music_menu');
        new AudioManager(this).addButtonClicks();
        //CREACION ELEMENTOS
        this.title = this.crearBordeConTexto(ancho/2, 100, 600, 100, 'yellowSquare', 'PLUMAS & BELLOTAS', {
            fontFamily: 'Carvist',
            fontStyle: 'bold',
            color: '#ffffffff',
            stroke: '#000000ff',
            strokeThickness: 4
        });

        //Formato Imagen
        // var play = this.add.image(ancho/ 2, alto/ 1.25, 'play');
        // var credits = this.add.image(100, 500, 'credits');

        var play = this.crearBordeConTexto(ancho/2, alto/1.25, 300, 100, 'greenSquare', "Jugar",{
            fontSize: '45px',
            stroke: '#000000ff',
            strokeThickness: 4
        });

        var credits = this.crearBordeConTexto(110, 500, 180, 70, 'greenSquare', 'Créditos', {
            fontSize: '25px',
            stroke: '#000000ff',
            strokeThickness: 4
        });
        // credits.setScale(0.15);

        var bordeAjustes = this.crearBordeConTexto(ancho/2 + ancho/2.5, 500, 90,90, 'greenSquare' );
        var ajustes = this.add.image(ancho/2 + ancho/2.5, 500, 'ajustes');


        //EVENTOS INTERACTIVOS
        play.borde.setInteractive();
        ajustes.setInteractive();
        credits.borde.setInteractive();
        //EFECTO HOVER

        //Cuando el botón toca el ratón
        play.borde.on('pointerover', () => {
            this.tweens.killTweensOf([play.borde, play.contenido])
            this.tweens.add({
                targets: [play.borde, play.contenido],
                scale: 1.15, // Crece un 8%
                duration: 100,
                ease: 'Power1'
            });
        });

        // Cuando se aleja del botón
        play.borde.on('pointerout', () => {
            this.tweens.killTweensOf([play.borde, play.contenido])
            this.tweens.add({
                targets: [play.borde, play.contenido],
                scale: 1, // Vuelve a su tamaño normal
                duration: 100,
                ease: 'Power1'
            });
        })

        //Cuando el botón toca el ratón
        ajustes.on('pointerover', () => {
            this.tweens.killTweensOf([ajustes, bordeAjustes.borde])
            this.tweens.add({
                targets: [ajustes, bordeAjustes.borde],
                scale: 1.15, // Crece un 8%
                duration: 100,
                ease: 'Power1'
            });
        });

        // Cuando se aleja del botón
        ajustes.on('pointerout', () => {
            this.tweens.killTweensOf([ajustes, bordeAjustes.borde])
            this.tweens.add({
                targets: [ajustes, bordeAjustes.borde],
                scale: 1, // Vuelve a su tamaño normal
                duration: 100,
                ease: 'Power1'
            });
        })

        //Cuando el botón toca el ratón
        credits.borde.on('pointerover', () => {
            this.tweens.killTweensOf([credits.borde, credits.contenido])
            this.tweens.add({
                targets: [credits.borde, credits.contenido],
                scale: 1.15, // Crece un 8%
                duration: 100,
                ease: 'Power1'
            });
        });

        // Cuando se aleja del botón
        credits.borde.on('pointerout', () => {
            this.tweens.killTweensOf([credits.borde, credits.contenido])
            this.tweens.add({
                targets: [credits.borde, credits.contenido],
                scale: 1, // Vuelve a su tamaño normal
                duration: 100,
                ease: 'Power1'
            });
        })


        //TRANSICION ESCENAS
        play.borde.on('pointerdown', () => {
            if (document.getElementById('intro')) return;   // el telon aun esta no reacciona
            this.scene.stop();
            this.scene.start('LevelSelector'); 
        });

        ajustes.on('pointerdown', () =>{
            if (document.getElementById('intro')) return;
            //Clave para que se ejecuten las 2 escenas "al mismo tiempo"
            this.scene.launch('AjustesScene');
        });

        credits.borde.on('pointerdown', ()=>{
            if (document.getElementById('intro')) return;
            this.scene.stop();
            this.scene.start('CreditsScene');
        });
    }

    update(time, delta) {
        // EMPTY de momento
    }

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
        16,         // Borde Izquierda
        16,         // Borde Derecha
        16,         // Borde Arriba
        16);        // Borde Abajo

    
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