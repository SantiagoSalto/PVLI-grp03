export default class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' }); 
    }

    preload() {
        //Fondos de Pantalla
        this.load.image('background1', './assets/Mapa/space.png');
        this.load.image('background2', './assets/Mapa/village.png');
        this.load.image('background3', './assets/Mapa/boreal.png');
        this.load.image('background4', './assets/Mapa/islandfirst.png');
        this.load.image('background5', './assets/Mapa/asia.jpg');
        this.load.image('background6', './assets/Mapa/hell.png');
        this.load.image('asiaLocked', './assets/Mapa/asiaLocked.jpg');
        this.load.image('hellLocked', './assets/Mapa/hellLocked.png');

        //Fondos de mundo
        this.load.image('asia', './assets/Mapa/Asia.png');
        this.load.image('hell', './assets/Mapa/hell2.jpg');

        //Logo equipo: 
        this.load.image('logo', './assets/Menu/logodef.png');
        //Logo github: 
        this.load.image('github', './assets/Menu/github.png');
        //Fondo efecto slow
        this.load.image('fondo', './assets/Mapa/borde.png');
        this.load.image('fondo2', './assets/Mapa/borde2.png');
        
        //Provisionales
        this.load.image('play', './assets/Menu/playProvisional.png');
        this.load.image('lose', './assets/Menu/lose.png');
        //Jugador
        this.load.image('squirrel', './assets/Personajes/squirrel.png');
        //Enemigo
        //this.load.image('enemy', './assets/Personajes/parrot.png');
        //Plataforma
        this.load.image('platform1', './assets/Suelos/hierba-1.png');

        //Mascarilla AURA
        // this.load.image('aura','./assets/Personajes/auraaa.png');
        // this.load.image('invmask','./assets/Personajes/auraaa.png');
        this.load.image('aura','./assets/Personajes/auraaa.png');
        this.load.image('invmask','./assets/Personajes/invmask.png');
        this.load.image('invmask2','./assets/Personajes/invmask2.png');
        this.load.image('invmask3','./assets/Personajes/invmask3.png');
        //Animacion Aura
        this.load.spritesheet('slowaura', './assets/Personajes/natureaura.png',{
            frameWidth: 256,
            frameHeight: 256
        });

        this.load.spritesheet('slowaura2', './assets/Personajes/arcaneaura.png',{
            frameWidth: 256,
            frameHeight: 256
        });

        //


        //OBJETOS INTERACTUABLES
        //Caja
        this.load.image('box', './assets/Objetos/Box.png');
        //Pincho
        this.load.image('trap', './assets/Objetos/trap.png');
        this.load.image('trap_Letal', './assets/Objetos/trap_Letal.png');
        //Meta
        this.load.image('portal', './assets/Objetos/portal.png');
        //Flecha del cursor
        this.load.image('arrow', './assets/Objetos/arrow.png');
        this.load.image('arrowblank', './assets/Objetos/arrowblank.png');
        //Diana
        this.load.image('target', './assets/Objetos/target.png');
        //Pared Destructible
        this.load.image('box_destructible', './assets/Objetos/box_destructible.png');

        //Trazos de las letras
        this.load.image('person1', './assets/Objetos/Simbolos/person1.png');
        this.load.image('person2', './assets/Objetos/Simbolos/person2.png');
        this.load.image('earth1', './assets/Objetos/Simbolos/earth1.png');
        this.load.image('earth2', './assets/Objetos/Simbolos/earth2.png');
        this.load.image('earth3', './assets/Objetos/Simbolos/earth3.png');
        this.load.image('wood1', './assets/Objetos/Simbolos/wood1.png');
        this.load.image('wood2', './assets/Objetos/Simbolos/wood2.png');
        this.load.image('wood3', './assets/Objetos/Simbolos/wood3.png');
        this.load.image('wood4', './assets/Objetos/Simbolos/wood4.png');
        this.load.image('water1', './assets/Objetos/Simbolos/water1.png');
        this.load.image('water2', './assets/Objetos/Simbolos/water2.png');
        this.load.image('water3', './assets/Objetos/Simbolos/water3.png');
        this.load.image('water4', './assets/Objetos/Simbolos/water4.png');
        this.load.image('fire1', './assets/Objetos/Simbolos/fire1.png');
        this.load.image('fire2', './assets/Objetos/Simbolos/fire2.png');
        this.load.image('fire3', './assets/Objetos/Simbolos/fire3.png');
        this.load.image('fire4', './assets/Objetos/Simbolos/fire4.png');
        this.load.image('metal1', './assets/Objetos/Simbolos/metal1.png');
        this.load.image('metal2', './assets/Objetos/Simbolos/metal2.png');
        this.load.image('metal3', './assets/Objetos/Simbolos/metal3.png');
        this.load.image('metal4', './assets/Objetos/Simbolos/metal4.png');
        this.load.image('metal5', './assets/Objetos/Simbolos/metal5.png');
        this.load.image('metal6', './assets/Objetos/Simbolos/metal6.png');
        this.load.image('metal7', './assets/Objetos/Simbolos/metal7.png');
        this.load.image('metal8', './assets/Objetos/Simbolos/metal8.png');
        this.load.image('trident1', './assets/Objetos/Simbolos/trident1.png');
        this.load.image('trident2', './assets/Objetos/Simbolos/trident2.png');
        this.load.image('trident3', './assets/Objetos/Simbolos/trident3.png');
        this.load.image('trident4', './assets/Objetos/Simbolos/trident4.png');
        this.load.image('cross1', './assets/Objetos/Simbolos/cross1.png');
        this.load.image('cross2', './assets/Objetos/Simbolos/cross2.png');
        this.load.image('cross3', './assets/Objetos/Simbolos/cross3.png');
        this.load.image('leviathan1', './assets/Objetos/Simbolos/leviathan1.png');
        this.load.image('leviathan2', './assets/Objetos/Simbolos/leviathan2.png');
        this.load.image('leviathan3', './assets/Objetos/Simbolos/leviathan3.png');
        this.load.image('leviathan4', './assets/Objetos/Simbolos/leviathan4.png');
        this.load.image('pentagram1', './assets/Objetos/Simbolos/pentagram1.png');
        this.load.image('pentagram2', './assets/Objetos/Simbolos/pentagram2.png');
        this.load.image('pentagram3', './assets/Objetos/Simbolos/pentagram3.png');
        this.load.image('pentagram4', './assets/Objetos/Simbolos/pentagram4.png');
        this.load.image('pentagram5', './assets/Objetos/Simbolos/pentagram5.png');
        this.load.image('pentacle1', './assets/Objetos/Simbolos/pentacle1.png');
        this.load.image('pentacle2', './assets/Objetos/Simbolos/pentacle2.png');
        this.load.image('pentacle3', './assets/Objetos/Simbolos/pentacle3.png');
        this.load.image('pentacle4', './assets/Objetos/Simbolos/pentacle4.png');
        this.load.image('pentacle5', './assets/Objetos/Simbolos/pentacle5.png');
        this.load.image('pentacle6', './assets/Objetos/Simbolos/pentacle6.png');
        //Tiled
        this.load.image('tilesGrass1', './assets/Tiled/Pipoya RPG Tileset 32x32/Pipoya RPG Tileset 32x32/[A]_type1/[A]Grass1_pipo.png');
        this.load.tilemapTiledJSON('level1', './assets/Niveles_Tiled/nivel1.json');
        this.load.image('tilesDirt1', './assets/Tiled/Pipoya RPG Tileset 32x32/Pipoya RPG Tileset 32x32/[A]_type1/[A]Dirt2_pipo.png');
        this.load.tilemapTiledJSON('level2', './assets/Niveles_Tiled/nivel2.json');
        this.load.tilemapTiledJSON('level3', './assets/Niveles_Tiled/nivel3.json');
        this.load.tilemapTiledJSON('level4', './assets/Niveles_Tiled/nivel4.json');
        this.load.tilemapTiledJSON('level5', './assets/Niveles_Tiled/nivel5.json');
        this.load.tilemapTiledJSON('level6', './assets/Niveles_Tiled/nivel6.json');
        this.load.tilemapTiledJSON('level7', './assets/Niveles_Tiled/nivel7.json');
        this.load.tilemapTiledJSON('level8', './assets/Niveles_Tiled/nivel8.json');
        this.load.tilemapTiledJSON('level9', './assets/Niveles_Tiled/nivel9.json');
        this.load.tilemapTiledJSON('level10', './assets/Niveles_Tiled/nivel10.json');
        this.load.tilemapTiledJSON('level11', './assets/Niveles_Tiled/nivel11.json');
        this.load.tilemapTiledJSON('level12', './assets/Niveles_Tiled/nivel12.json');
        this.load.tilemapTiledJSON('level13', './assets/Niveles_Tiled/nivel13.json');
        this.load.tilemapTiledJSON('level14', './assets/Niveles_Tiled/nivel14.json');
        this.load.tilemapTiledJSON('level15', './assets/Niveles_Tiled/nivel15.json');
        this.load.image('tileGround', './assets/Tiled/tilesetGround.png');
        this.load.image('tileGround4', './assets/Tiled/TileSetInfierno.png');
        this.load.image('tileGround1', './assets/Tiled/TileSetJapon.png');

        //Iconos
        this.load.image('ajustes', './assets/Menu/gear.png');
        this.load.image('greenSquare', './assets/Menu/ajustesSquare.png');
        this.load.image('exit', './assets/Menu/exitLeft.png');
        this.load.image('exit_button', './assets/Menu/x_button.png');
        this.load.image('credits', './assets/Menu/credits.png');
        this.load.image('button', './assets/Menu/button.png');
        this.load.image('iconLevel', './assets/Menu/iconLevel.png');
        this.load.image('iconLevelBlocked', './assets/Menu/iconLevelBlocked.png')
        this.load.image('pausa', './assets/Menu/pause.png');
        this.load.image('life', './assets/Menu/Heart.png');
        this.load.image('lock', './assets/Menu/lock2.png');

        //Info PreNivel
        this.load.image('blueSquare', './assets/Menu/levelSquare.png');
        this.load.image('star', './assets/Menu/star.png');
        this.load.image('nostar', './assets/Menu/star_outline.png');
        //Win scene
        this.load.image('bluebutton', './assets/Menu/button3.png')
        this.load.image('win', './assets/Menu/win.png');

        //Lose Scene
        this.load.image('redSquare', './assets/Menu/loseSquare.png');
        this.load.image('redbutton', './assets/Menu/button2.png')
        this.load.image('death', './assets/Menu/deathimage.png')

        //Ajustes barras
        this.load.image('barra', './assets/Menu/barra.png');
        this.load.image('pinkBar', './assets/Menu/settingsbar.png');
        this.load.image('blueBar', './assets/Menu/settingsbar2.png')
        //Credits
        this.load.image('border', './assets/Menu/border.png');
        this.load.image('border2', './assets/Menu/border2.png');
        this.load.image('border3', './assets/Menu/border3.png');
        this.load.image('border4', './assets/Menu/border4.png');
        this.load.image('border5', './assets/Menu/border5.png');
        this.load.image('border6', './assets/Menu/border6.png');

        this.load.image('divider', './assets/Menu/divider.png');


        this.load.image('yellowSquare', './assets/Menu/creditsSquare.png')
        this.load.image('projectile', './assets/Personajes/projectile.png')

        //Musica
        this.load.audio('music_menu', './assets/Musicas_Sonidos/music_menu.mp3');
        this.load.audio('music_tutorial', './assets/Musicas_Sonidos/music_tutorial.mp3');
        this.load.audio('music_asia', './assets/Musicas_Sonidos/music_asia.mp3');
        this.load.audio('music_hell', './assets/Musicas_Sonidos/music_hell.mp3');
        this.load.audio('music_win', './assets/Musicas_Sonidos/music_win.mp3');
        this.load.audio('music_lose', './assets/Musicas_Sonidos/music_lose.mp3');

        //Efectos de sonido
        this.load.audio('sfx_jump', './assets/Musicas_Sonidos/sfx_jump.mp3');
        this.load.audio('sfx_land', './assets/Musicas_Sonidos/sfx_land.mp3');
        this.load.audio('sfx_throw', './assets/Musicas_Sonidos/sfx_throw.mp3');
        this.load.audio('sfx_hurt', './assets/Musicas_Sonidos/sfx_hurt.mp3');
        this.load.audio('sfx_hit', './assets/Musicas_Sonidos/sfx_hit.mp3');
        this.load.audio('sfx_break', './assets/Musicas_Sonidos/sfx_break.mp3');
        this.load.audio('sfx_target', './assets/Musicas_Sonidos/sfx_target.mp3');
        this.load.audio('sfx_enemy_die', './assets/Musicas_Sonidos/sfx_enemy_die.mp3');
        this.load.audio('sfx_piece', './assets/Musicas_Sonidos/sfx_piece.mp3');
        this.load.audio('sfx_portal_open', './assets/Musicas_Sonidos/sfx_portal_open.mp3');
        this.load.audio('sfx_click', './assets/Musicas_Sonidos/sfx_click.mp3');
        this.load.audio('sfx_shine1', './assets/Musicas_Sonidos/sfx_shine1.mp3');
        this.load.audio('sfx_shine2', './assets/Musicas_Sonidos/sfx_shine2.mp3');
        this.load.audio('sfx_shine3', './assets/Musicas_Sonidos/sfx_shine3.mp3');




        this.load.spritesheet('player','./assets/Personajes/player2.png',{frameWidth:64,frameHeight:64} )
        // this.load.spritesheet('player','./assets/Personajes/Placeholder.png',{frameWidth:147,frameHeight:245} )
        this.load.spritesheet('enemy','./assets/Personajes/ParrotAssets_1.png',{frameWidth:1024,frameHeight:1024} )
    }

    create() {
        // Animaciones
        this.anims.create({
            key: 'player_idle',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
            frameRate: 4,
            repeat: -1
        });
        this.anims.create({
            key: 'player_walk',
            frames: this.anims.generateFrameNumbers('player', { start: 11*3+1, end: 11*3+7 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'player_run',
            frames: this.anims.generateFrameNumbers('player', { start: 11*5+1, end: 11*5+7 }),
            frameRate: 12,
            repeat: -1
        });
        this.anims.create({
            key: 'player_jump',
            frames: this.anims.generateFrameNumbers('player', { start:11*8+3, end: 11*8 +8 }),
            // frames: this.anims.generateFrameNumbers('player', { start:11*7+3, end: 11*7+7 }),
            frameRate: 8,
            repeat: 0                                           // una sola vez, se queda en el ultimo frame
        });

        console.log('¿Existe la textura enemy?', this.textures.exists('enemy'));

        this.anims.create({
        key: 'enemy_fly',
        frames: this.anims.generateFrameNumbers('enemy', {
            start: 0,
            end: 4
        }),
        frameRate: 8,
        repeat: -1
         });

        console.log('¿Existe enemy_fly?', this.anims.exists('enemy_fly'));


        this.scene.stop();
        this.scene.start('MainMenuScene'); 
        
    }
}