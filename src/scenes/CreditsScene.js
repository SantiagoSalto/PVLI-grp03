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

        const estilo3 = {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: 'rgb(87, 208, 106)',
            fontStyle: 'bold',
             stroke: 'hsl(0, 0%, 0%)',

            // color: 'rgb(235, 235, 235)',
            // fontStyle: 'bold',
            // stroke: 'hsl(140, 73%, 49%)',
            strokeThickness: 2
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
        this.titulo = this.crearBordeConTexto(ancho / 2, 60, ancho / 2-10, alto / 6-10, 'yellowSquare', 'Créditos', {
            fontStyle: 'bold',
            stroke: '#000000ff',
            strokeThickness: 4
        });
   
        //--------------------BLOQUES FONDO CREDITOS--------------
        const mitadXfondo = ancho/2-10;
        const mitadYfondo = alto/1.69-10;
        const anchofondo = ancho-50;
        const altofondo = alto/1.3;
        let overlay4 = this.add.rectangle(mitadXfondo, mitadYfondo, anchofondo-10, altofondo-10, 0x000000);
        overlay4.setAlpha(0.6);
        this.fondo = this.crearBordeConTexto(mitadXfondo, mitadYfondo, anchofondo, altofondo, 'border');
        

        //------------STUDIO----------
        const bordeIzq = mitadXfondo - (anchofondo / 2) + 35;
        const bordeArriba = mitadYfondo - (altofondo / 2) + 30;
        const bordeAbajo = mitadYfondo + (altofondo / 2) - 30;

        let estudio = this.add.text(mitadXfondo-170, bordeArriba+10, 'Hecho por: KOSA Studios', {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#ffd166',
            fontStyle: 'bold'
        }).setOrigin(0, 0.5);
        
        let imgEstudio = this.add.image(estudio.x + estudio.width + 45, estudio.y, 'logo')
            .setOrigin(0.5, 0.5)
            .setScale(0.10); 
        
        // this.tweens.add({
        //     targets: imgEstudio,
        //     angle: 360,
        //     duration: 4000,
        //     repeat: -1,
        //     ease: 'Linear'
        // });

        this.fadeEstudio1 = this.add.image(estudio.x - 15, estudio.y, 'divider')
            .setOrigin(1, 0.5)
            .setTint(0xffd166);

        this.fadeEstudio2 = this.add.image(imgEstudio.x + imgEstudio.displayWidth - 15, estudio.y, 'divider')
            .setOrigin(0, 0.5)
            .setFlipX(true)
            .setTint(0xffd166);

        //------------ASSETS UTILIZADOS----------
        let tituloAssets = this.add.text(mitadXfondo, bordeArriba + 55, 'Assets Utilizados', estilo2)
            .setOrigin(0.5, 0.5);
        
        const mitadAncho = (tituloAssets.width / 2+10);

        this.fadeAssets1 = this.add.image(tituloAssets.x-mitadAncho, tituloAssets.y,'divider')
        .setOrigin(1,0.5);
        
        this.fadeAssets2 = this.add.image(tituloAssets.x + mitadAncho, tituloAssets.y, 'divider')
        .setOrigin(0,0.5)
        .setFlipX(true);

        //------------SONIDO----------
        this.sonido = this.crearBordeConTexto(150, alto/1.60, 200, 270, 'border6','Sonido ', estilo3);
        this.sonido.contenido.setOrigin(0.5, 0).setY(this.sonido.borde.y - (this.sonido.borde.height / 2) + 20);
        // this.sonido.borde.setTint(0x57d06a);

        this.fadeSonido1 = this.add.image(this.sonido.contenido.x - 40, this.sonido.contenido.y+10, 'divider')
            .setOrigin(1, 0.5)
            .setScale(0.35 ,0.42)
            .setTint(0x57d06a);

        this.fadeSonido2 = this.add.image(this.sonido.contenido.x + this.sonido.contenido.width-25, this.sonido.contenido.y+10, 'divider')
            .setOrigin(0, 0.5)
            .setScale(0.35, 0.42)
            .setFlipX(true)
            .setTint(0x57d06a);

        this.textoSonido = this.add.text(
        this.sonido.borde.x,
        this.sonido.contenido.y + 45,
            [
                'Freesound.org',
                'Pixabay Sound',
            ],
            estilo3
        ).setOrigin(0.5, 0);

        //------------MUSICA----------
        this.musica = this.crearBordeConTexto(ancho/2, alto/1.60, 200, 270, 'border6','Musica', estilo3);
        this.musica.contenido.setOrigin(0.5, 0).setY(this.musica.borde.y - (this.musica.borde.height / 2) + 20);
        // this.musica.borde.setTint(0x57d06a);

        this.fadeMusica1 = this.add.image(this.musica.contenido.x - 40, this.musica.contenido.y+10, 'divider')
            .setOrigin(1, 0.5)
            .setScale(0.35 ,0.42)
            .setTint(0x57d06a);

        this.fadeMusica2 = this.add.image(this.musica.contenido.x + this.musica.contenido.width-25, this.musica.contenido.y+10, 'divider')
            .setOrigin(0, 0.5)
            .setScale(0.35 ,0.42)
            .setFlipX(true)
            .setTint(0x57d06a);

        this.textoMusica = this.add.text(
        this.musica.borde.x,
        this.musica.contenido.y + 45,
            [
                'Freesound.org',
                'Youtube.com',
            ],
            estilo3
        ).setOrigin(0.5, 0);

        //------------VISUALES----------
        this.visuales = this.crearBordeConTexto(ancho-175, alto/1.60, 200, 270, 'border6','Visuales', estilo3);
        // this.visuales.borde.setTint(0x57d06a);
        this.visuales.contenido.setOrigin(0.5, 0).setY(this.visuales.borde.y - (this.visuales.borde.height / 2) + 20);
        
        this.fadeVisuales1 = this.add.image(this.visuales.contenido.x - 40, this.visuales.contenido.y+10, 'divider')
            .setOrigin(1, 0.5)
            .setScale(0.35 ,0.42)
            .setTint(0x57d06a);

        this.fadeVisuales2 = this.add.image(this.visuales.contenido.x + this.visuales.contenido.width-35, this.visuales.contenido.y+10, 'divider')
            .setOrigin(0, 0.5)
            .setScale(0.35 ,0.42)
            .setFlipX(true)
            .setTint(0x57d06a);

        this.textoVisuales = this.add.text(
        this.visuales.borde.x,
        this.visuales.contenido.y + 45,
            [
                'Itch.io',
                'Kenney.nl',
                'Pixabay.com',
                'Propios'
            ],
            estilo3
        ).setOrigin(0.5, 0);

        //------------MAS DETALLES----------
        let detalles = this.add.text(mitadXfondo - 20, bordeAbajo, 'Más detalles en GitHub', {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#a92789',
            fontStyle: 'bold',
            stroke: 'rgb(255, 255, 255)',
            strokeThickness: 4
        }).setOrigin(0.5, 0.5);

        // Icono de GitHub 
        let imgGithub = this.add.image(detalles.x + (detalles.width / 2) + 50, detalles.y, 'github')
            .setOrigin(0.5, 0.5)
            .setScale(0.05);

        this.fadeDetalles1 = this.add.image(detalles.x - detalles.width/2-20, detalles.y, 'divider')
            .setOrigin(1, 0.5)
            .setTint(0xa92789);

        this.fadeDetalles2 = this.add.image(imgGithub.x + imgGithub.displayWidth , detalles.y, 'divider')
            .setOrigin(0, 0.5)
            .setFlipX(true)
            .setTint(0xa92789);


        //-----------BOTON EXIT------------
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