import AudioManager from '../managers/AudioManager.js';
import TimersScoreManager from '../managers/TimersScoreManager.js';

export default class LevelSelector extends Phaser.Scene{

constructor() {
    super({ key: 'LevelSelector' }); 
}

create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        const scoreManager = new TimersScoreManager(this);
        const mejorpuntos = JSON.parse(localStorage.getItem('recordpuntos')) || scoreManager.mejorpuntos;
        const mejortiempo = JSON.parse(localStorage.getItem('recordtiempo')) || scoreManager.mejortiempo;

        new AudioManager(this).playMusic('music_menu');            // al volver de un nivel
        new AudioManager(this).addButtonClicks();
        //Mundo 1
        this.background = this.add.image(width/2, height/2, 'background4');
        this.background.setScale(1.9);

        //Logica de mundo bloqueado o desbloqueado. (Mundo 2 y 3)
        //Se debe comprobar si el primer nivel de dichos mundos estan desbloqueados
        const mundo2Desbloqueado = mejortiempo[4] > 0; // Nivel 6 (indice 5) requiere Nivel 5 (indice 4)
        const mundo3Desbloqueado = mejortiempo[9] > 0; // Nivel 11 (indice 10) requiere Nivel 10 (indice 9)

        // Copia del fondo a la derecha (volteada para que el borde encaje)
        const claveMundo2 = mundo2Desbloqueado ? 'background5' : 'asiaLocked'
        this.background2 = this.add.image(width + width/2, height/2, claveMundo2);
        this.background2.setScale(1.9);
        this.background2.setFlipX(true);

        // Tercera pantalla para el mundo Infierno (sin voltear: encaja con el borde de la volteada)
        const claveMundo3 = mundo3Desbloqueado ? 'background6' : 'hellLocked'
        this.background3 = this.add.image(width * 2 + width/2, height/2, claveMundo3);
        this.background3.setScale(1.9);

     
        // Camara scroll
        //el mapa mide 3 pantallas de ancho
        this.cameras.main.setBounds(0, 0, width * 3, height);

        this.edgeMargin = 240;       //px desde el borde donde empieza a contar
        this.edgeDelay = 300;       //ms que hay que estar en el borde antes de moverse
        this.scrollSpeed = 600;   //px por segundo
        this.edgeTime = 0;

        //con el raton fuera del juego no se mueve la camara
        this.insideGame = true;
        this.input.on('gameout', () => { this.insideGame = false; });
        this.input.on('gameover', () => { this.insideGame = true; });

        //INPUT MOVIMIENTO CON RUEDA DEL RATON
        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) =>{
            if(this.scene.isActive('LevelInfo')) return;

            //deltaY > 0 (rueda abajo, movimiento a la derecha, +1)
            //deltaY < 0 (rueda arriba, movimiento a la izquierda, -1)
            const speed = 0.5;
            this.cameras.main.scrollX += deltaY * speed;
        });

        //Variable almacena scrollX de cameea
        this.lastScrollX = this.cameras.main.scrollX;
        //flecha movimiento derecha
        this.buttonRight = this.add.image(width-40, height/2, 'arrow');
        this.buttonRight.setScrollFactor(0);
        this.buttonRight.setScale(0.12);
        this.buttonRight.setDepth(1);
        this.buttonRight.setInteractive();


        //flecha movimiento izquierda
        this.buttonLeft = this.add.image(0+50, height/2, 'arrowblank');
        this.buttonLeft.setScrollFactor(0);
        this.buttonLeft.setScale(0.12);
        this.buttonLeft.setInteractive();
        this.buttonLeft.setDepth(1);
        this.buttonLeft.setFlipX(true);
  

        // Posiciones de los niveles en el mapa
        const levelPositions = [
            // Mundo Tutorial
            { x: 270, y: 400 },
            { x: 410, y: 250 },
            { x: 550, y: 390 },
            { x: 690, y: 180 },
            { x: 830, y: 310 },
            // Mundo Asia
            { x: width + 260, y: 170 },
            { x: width + 400, y: 330 },
            { x: width + 545, y: 140 },
            { x: width + 690, y: 300 },
            { x: width + 810, y: 180 },
            // Mundo Infierno
            { x: width * 2 + 270, y: 250 },
            { x: width * 2 + 400, y: 420 },
            { x: width * 2 + 540, y: 290 },
            { x: width * 2 + 680, y: 440 },
            { x: width * 2 + 830, y: 230 }
        ];

        // Camino de puntitos que une los niveles
        this.drawPath(levelPositions);

        // Botones de los niveles
        levelPositions.forEach((pos, i) => {
            // El nivel 1 siempre esta desbloqueado; los demas cuando se supera el anterior
            const desbloqueado = i == 0 || mejortiempo[i - 1] > 0;

            const claveIcono = desbloqueado ? 'iconLevel' : 'iconLevelBlocked';
            const iconLevel = this.add.image(pos.x, pos.y, claveIcono);
            iconLevel.setScale(0.5);
            if (desbloqueado) {
                iconLevel.setInteractive();
                iconLevel.on('pointerdown', () => {
                    this.scene.launch('LevelInfo', { level: i + 1 });
                });
            }
            // else {
            //     iconLevel.setTint(0x555555);   // gris oscuro: bloqueado
            // }

            // Numero del nivel encima del boton (no es interactivo, asi el click llega al boton)
            const numero = this.add.text(pos.x, pos.y, i + 1, {
                fontFamily: 'Arial',
                fontSize: '28px',
                color: '#ffffff',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            });
            numero.setOrigin(0.5);
            if (!desbloqueado) {
                numero.setAlpha(0.5);
                const candado = this.add.image(pos.x, pos.y, 'lock'); 
                candado.setScale(0.1);
            }

            // 3 estrellas debajo del boton
            for (let star = 0; star < 3; star++) {
                const conseguida = mejorpuntos[i] >= scoreManager.estrellas[i][star];
                const estrella = this.add.image(pos.x + (star - 1) * 24, pos.y + 45, conseguida ? 'star' : 'nostar');
                estrella.setScale(0.35);
            }
        });

        //Boton retorno
        var exit = this.add.image(width-50, 50, 'exit');
        exit.setScrollFactor(0); //se queda fijo en pantalla aunque se mueva la camara
        exit.setInteractive();

        exit.on('pointerdown', () => {
            this.scene.stop();
            this.scene.start('MainMenuScene');
        });
    }

    // Dibuja un camino curvo de puntitos
    drawPath(points) {
        const path = new Phaser.Curves.Spline(points);

        const dotSpacing = 18;    //px entre puntito y puntito
        const dots = path.getSpacedPoints(Math.floor(path.getLength() / dotSpacing));

        const graphics = this.add.graphics();
        graphics.fillStyle(0xffffff, 0.9);

        for (const dot of dots) {
            graphics.fillCircle(dot.x, dot.y, 4);
        }
    }

    update(time, delta) {
        //si esta abierta la ventana de info del nivel, no se mueve la camara
        if (this.scene.isActive('LevelInfo')) {
            this.edgeTime = 0;
            return;
        }

        const pointer = this.input.activePointer;
        const cam = this.cameras.main;
        const width = this.cameras.main.width;

        //-1 izquierda, 1 derecha, 0 nada
        let direction = 0;
        if (!this.insideGame) {
            direction = 0;
        }
        else if (pointer.x < this.edgeMargin) {
            direction = -1;
        }
        else if (pointer.x > width - this.edgeMargin) {
            direction = 1;
        }

        if (direction != 0) {
            this.edgeTime += delta;
            //solo se mueve si lleva un rato en el borde
            if (this.edgeTime > this.edgeDelay) {
                //setBounds ya impide que se salga del mapa
                this.cameras.main.scrollX += direction * this.scrollSpeed * delta / 1000;
            }
        }
        else {
            this.edgeTime = 0;
        }
        //Feedback visual flechas
        const maxScrollX = width * 2; //Limite derecho, *2 ya que aunque sean 3, ya se ve una de ellas
        //Conteine la resta deñ dato de la camaraX actual con la ultima vez que fue capturada
        const deltaScroll = cam.scrollX - this.lastScrollX;

        //cam.scroll x nunca valdra menos de 0 ni tampoco mas que maxScroll
        //no cogemos directamente esos limites de comprobación porque trabajamos con numeros decimales sucios
        //creamos un rango de aceptamiento, que tiene una unidad de margen en ambos
        //lados
        const LeftLimit = cam.scrollX <= 1;
        const RightLimit = cam.scrollX >= maxScrollX - 1;

        if (LeftLimit)this.buttonLeft.setTexture('arrowblank');
        else this.buttonLeft.setTexture('arrow');

        if(RightLimit) this.buttonRight.setTexture('arrowblank');
        else this.buttonRight.setTexture('arrow');
        
        //deltaScroll es menor que la ultima vez que se movio, eso significa que se mueve a la derecha
        if (deltaScroll < -0.1 && !LeftLimit) this.buttonLeft.setScale(0.14);
        else this.buttonLeft.setScale(0.12);
        
        // //deltaScroll es mas mayor que la ultima vez que se movio, eso significa que se mueve a la derecha
        if (deltaScroll > 0.1 && !RightLimit) this.buttonRight.setScale(0.14);
        else this.buttonRight.setScale(0.12);

        this.lastScrollX = cam.scrollX;
    }

};