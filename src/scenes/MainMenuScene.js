import AudioManager from '../managers/AudioManager.js';

export default class MainMenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainMenuScene' }); 
    }

    create() {
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        this.background = this.add.image(ancho/ 2, alto / 2, 'background1');
        this.background.setScale(1.3);

        new AudioManager(this).playMusic('music_menu');
        new AudioManager(this).addButtonClicks();
        var play = this.add.image(ancho/ 2, alto/ 1.25, 'play');

        var credits = this.add.image(100, 500, 'credits');
        credits.setScale(0.15);
        var ajustes = this.add.image(ancho/2 + ancho/2.5, 500, 'ajustes');

        play.setInteractive();
        play.on('pointerdown', () => {
            if (document.getElementById('intro')) return;   // el telon aun esta no reacciona
            this.scene.stop();
            this.scene.start('LevelSelector'); 
        });

        ajustes.setInteractive();
        ajustes.on('pointerdown', () =>{
            if (document.getElementById('intro')) return;
            //Clave para que se ejecuten las 2 escenas "al mismo tiempo"
            this.scene.launch('AjustesScene');
        });

        credits.setInteractive();
        credits.on('pointerdown', ()=>{
            if (document.getElementById('intro')) return;
            this.scene.stop();
            this.scene.start('CreditsScene');
        });
    }

    update(time, delta) {
        // EMPTY de momento
    }
}