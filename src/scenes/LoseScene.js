import AudioManager from '../managers/AudioManager.js';

export default class LoseScene extends Phaser.Scene{

constructor() {
    super({ key: 'LoseScene' }); 
}

    create(){
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        new AudioManager(this).playMusic('music_lose', false);   // una vez, sin bucle
        new AudioManager(this).addButtonClicks();

        //Creamos manualmente rectangulo negro que ocupe toda la pantalla
        let overlay = this.add.rectangle(ancho / 2, alto / 2, ancho, alto, 0x000000);
        overlay.setAlpha(0.6); // 60% de opacidad. Oscurece Main Menu
        overlay.setInteractive(); //Bloquea Clicks a botones fuera de la escena
        

        //Bloque Rojo Menu
        this.background = this.add.image(ancho/2, alto/2, 'redSquare');
        this.background.setScale(3);
        
        // Titulo Game Over
        const tituloY = this.background.y - this.background.displayHeight/2 - 6;

        let bloqueTitulo = this.add.image(ancho/2, tituloY, 'redSquare');
        bloqueTitulo.setScale(2, 0.45); //mas ancho que alto

        let titulo = this.add.text(ancho/2, tituloY, "Game Over", {
            fontFamily: 'Arial',
            fontSize: '28px',
            color: '#ffffffff',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        });
        titulo.setOrigin(0.5);

        //Png ardilla muerta
        this.death = this.add.image(ancho/2, alto/2-100, 'death');
        this.death.setScale(0.25);

        //boton retry nivel 
        var retry = this.add.image(ancho/2, alto/2+20, 'redbutton');
        retry.setScale(0.5);
        retry.setInteractive();


        //texto
        var resetTexto = this.add.text(ancho/2, alto/2+20, 'TRY AGAIN', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#000000ff',
            fontStyle: 'bold',
            stroke: '#ffffffff',
            strokeThickness: 4
        });
        resetTexto.setOrigin(0.5);

        retry.on('pointerdown', () => {
            this.scene.stop();
            this.scene.start('PlayScene'); 
        });

        //Boton exit ->level selector
        var exit = this.add.image(ancho/2, alto/2+120, 'redbutton');
        exit.setScale(0.5);
        exit.setInteractive();

        //texto
        var exitTexto = this.add.text(ancho/2, alto/2+120, 'EXIT', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#000000ff',
            fontStyle: 'bold',
            stroke: '#ffffffff',
            strokeThickness: 4
        });
        exitTexto.setOrigin(0.5);

        exit.on('pointerdown', () => {
            this.scene.stop('PlayScene');
            this.scene.stop();
            this.scene.start('LevelSelector'); 
        });

       
    }
};
