import AudioManager from '../managers/AudioManager.js';

export default class PauseScene extends Phaser.Scene {

    constructor(){
        super({ key: 'PauseScene'});
    }


    create(){
        const ancho = this.cameras.main.width;
        const alto = this.cameras.main.height;

        this.audioManager = new AudioManager(this);
        this.audioManager.addButtonClicks();

        //Creamos manualmente rectangulo negro que ocupe toda la pantalla
        let overlay = this.add.rectangle(ancho / 2, alto / 2, ancho, alto, 0x000000);
        overlay.setAlpha(0.6); // 60% de opacidad. Oscurece Main Menu
        overlay.setInteractive(); //Bloquea Clicks a botones fuera de la escena

        // TITULO Y BLOQUE VERDE 
        this.background = this.add.image(ancho/2, alto/2, 'greenSquare');
        this.background.setScale(3);

        const tituloY = this.background.y - this.background.displayHeight/2 - 6;

        let bloqueTitulo = this.add.image(ancho/2, tituloY, 'greenSquare');
        bloqueTitulo.setScale(2, 0.45); //mas ancho que alto

        let titulo = this.add.text(ancho/2, tituloY, "Pausa", {
            fontFamily: 'Arial',
            fontSize: '28px',
            color: '#ffffffff',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        });
        titulo.setOrigin(0.5);

        //-----------------------------------------------------
        //                      REGULADORES 
        //                  Copiado tal cual como en AjustesScene
        //-------------------------------------------------------
        this.ajustes = new Array(50, 50, 50);
        if (!localStorage.getItem('ajustes')) localStorage.setItem('ajustes', JSON.stringify(this.ajustes));

        this.ajustes = JSON.parse(localStorage.getItem('ajustes'));
        this.sfx = this.ajustes[0];
        this.musica = this.ajustes[1];
        this.sens = this.ajustes[2];
        //-----------TEXTOS--------------
        const estiloTitulos = {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#000000ff',
            fontStyle: 'bold'
        };
        const margenIzquierdo = this.background.x - (this.background.displayWidth/2)+30;
        const sfxY = this.background.y - 145;
        const musicY = this.background.y - 100;
        const sensY = this.background.y - 55;

        let sfxTexto = this.add.text(margenIzquierdo, sfxY, "SFX:", estiloTitulos);
        let musicaTexto = this.add.text(margenIzquierdo, musicY, "MUSICA:", estiloTitulos);
        let sensTexto = this.add.text(margenIzquierdo, sensY, "SENS:", estiloTitulos);

        //----------------BARRAS-----------
        var bar1 = this.add.image(margenIzquierdo+175 , sfxY, 'barra');
        bar1.setScale(0.30)
        var bar2 = this.add.image(margenIzquierdo + 175, musicY, 'barra');
        bar2.setScale(0.30)
        var bar3 = this.add.image(margenIzquierdo + 175, sensY, 'barra');
        bar3.setScale(0.30)


        //------------VALORES---------------
        let sfxValor = this.add.text(margenIzquierdo+ 300, sfxY, this.ajustes[0], estiloTitulos);
        let musicaValor = this.add.text(margenIzquierdo+300, musicY, this.ajustes[1], estiloTitulos);
        let sensValor = this.add.text(margenIzquierdo+300, sensY, this.ajustes[2], estiloTitulos);

        //------------BOLITAS INTERACTIVAS PARA CADA BARRA------------
        const minX = bar1.x - (bar1.displayWidth / 2);
        const maxX = bar1.x + (bar1.displayWidth / 2);
        const anchoBarra = bar1.displayWidth;

        const posicionInicial1 = minX + (anchoBarra * (this.ajustes[0] / 100));
        const posicionInicial2 = minX + (anchoBarra * (this.ajustes[1] / 100));
        const posicionInicial3 = minX + (anchoBarra * (Phaser.Math.RoundTo(this.ajustes[2] - 1, -2)) / 4);

        // Círculo 1 (SFX) - Color Rosa Oscuro (0xd946ef)
        let bolita1 = this.add.circle(posicionInicial1, sfxY, 10, 0xEDF71E).setInteractive({ useHandCursor: true });
        this.input.setDraggable(bolita1);
        bolita1.setData({ minX: minX, maxX: maxX, anchoBarra: anchoBarra, textoValor: sfxValor });

        // Círculo 2 (MUSICA)
        let bolita2 = this.add.circle(posicionInicial2, musicY, 10, 0xEDF71E).setInteractive({ useHandCursor: true });
        this.input.setDraggable(bolita2);
        bolita2.setData({ minX: minX, maxX: maxX, anchoBarra: anchoBarra, textoValor: musicaValor });

        // Círculo 3 (SENS)
        let bolita3 = this.add.circle(posicionInicial3, sensY, 10, 0xEDF71E).setInteractive({ useHandCursor: true });
        this.input.setDraggable(bolita3);
        bolita3.setData({ minX: minX, maxX: maxX, anchoBarra: anchoBarra, textoValor: sensValor });


        //------------LOGICA ARRASTRE--------------
         this.input.on('drag', (pointer, gameObject, dragX) => {
            // Recuperamos los datos específicos que guardamos en la bolita que se está moviendo
            const limites = gameObject.getData('minX');
            const maximo = gameObject.getData('maxX');
            const totalAncho = gameObject.getData('anchoBarra');
            const texto = gameObject.getData('textoValor');


            // Restringimos el movimiento horizontal para que no se salga de la barra
            if (dragX < limites) dragX = limites;
            if (dragX > maximo) dragX = maximo;

            // Movemos la bolita en X, la Y se queda fija
            gameObject.x = dragX;

            // Calculamos el porcentaje recorrido y lo convertimos a un valor de 0 a 100
            const distancia = dragX - limites;
            const porcentaje = distancia / totalAncho;
            var valorFinal;
            if (gameObject != bolita3) valorFinal = Math.round(porcentaje * 100);
            else valorFinal = Phaser.Math.RoundTo(porcentaje * 4 + 1, -2);

            // Actualizamos el texto correspondiente en tiempo real, transformando el valor numerico en texto
            texto.setText(valorFinal.toString());

            this.ajustes[0] = this.sfx = (bolita1 === gameObject) ? valorFinal : this.sfx; // Sonido
            this.ajustes[1] = this.musica = (bolita2 === gameObject) ? valorFinal : this.musica; // Música
            if (bolita2 === gameObject) this.audioManager.setMusicVolume(valorFinal);   // se oye el cambio al arrastrar
            this.ajustes[2] = this.sens = (bolita3 === gameObject) ? valorFinal : this.sens; // Sensibilidad del ratón (al saltar)
            localStorage.setItem('ajustes', JSON.stringify(this.ajustes)); // Guarda todos los ajustes para que se conserven entre
                                                                           // escenas y ejecuciones del programa
        });

        //--------------------------------------------
        //              BOTONES DE PAUSA
        //--------------------------------------------
  
        //Boton resume nivel
        var resume = this.add.image(ancho/2, alto/2+10, 'button');
        resume.setScale(0.40);
        resume.setInteractive();

        //texto
        var resetTexto = this.add.text(ancho/2, alto/2+10, 'RESUME', {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#000000ff',
            fontStyle: 'bold'
        });
        resetTexto.setOrigin(0.5);

        resume.on('pointerdown', () => {
            this.scene.stop();
            this.scene.resume('PlayScene'); 
        });

        //boton reset nivel 
        var reset = this.add.image(ancho/2, alto/2+75, 'button');
        reset.setScale(0.40);
        reset.setInteractive();


        //texto
        var resetTexto = this.add.text(ancho/2, alto/2+75, 'RESET', {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#000000ff',
            fontStyle: 'bold'
        });
        resetTexto.setOrigin(0.5);

        reset.on('pointerdown', () => {
            this.scene.stop();
            this.scene.start('PlayScene'); 
        });

        //boton level selector:
         var reset = this.add.image(ancho/2, alto/2 +140, 'button');
        reset.setScale(0.40);
        reset.setInteractive();


        //texto
        var resetTexto = this.add.text(ancho/2, alto/2 +140, 'Exit the Level', {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#000000ff',
            fontStyle: 'bold'
        });
        resetTexto.setOrigin(0.5);

        reset.on('pointerdown', () => {
            this.scene.stop('PlayScene');
            this.scene.stop();
            this.scene.start('LevelSelector'); 
        });
    }
};