export default class AudioManager {

    constructor(scene) {
        this.scene = scene;
    }

    // pone una musica; si ya esta sonando, la deja seguir
    playMusic(key, loop = true) {
        let music = this.scene.registry.get('music');   // musica que suena ahora
        if (music && music.key === key) return;

        if (music) music.destroy();   // quita la anterior
        music = this.scene.sound.add(key, { loop: loop, volume: this.getMusicVolume() });
        music.play();
        this.scene.registry.set('music', music);
    }

    // value de 0 a 100, como la barra de Ajustes
    setMusicVolume(value) {
        let music = this.scene.registry.get('music');
        if (music) music.setVolume(value / 100);
    }

    // volumen guardado en Ajustes (ajustes[1]), de 0 a 1
    getMusicVolume() {
        let settings = JSON.parse(localStorage.getItem('ajustes'));
        if (settings === null) return 0.5;              // sin ajustes guardados: 50
        return settings[1] / 100;
    }

    // efecto de sonido: suena una vez
    playSfx(key) {
        this.scene.sound.play(key, { volume: this.getSfxVolume() });
    }

    // volumen guardado en Ajustes (ajustes[0]), de 0 a 1
    getSfxVolume() {
        let settings = JSON.parse(localStorage.getItem('ajustes'));
        if (settings === null) return 0.5;              // sin ajustes guardados: 50
        return settings[0] / 100;
    }

    // clic al pulsar cualquier boton de la escena
    addButtonClicks() {
        this.scene.input.on('gameobjectdown', (pointer, gameObject) => {
            if (document.getElementById('intro')) return;
            if (gameObject.type === 'Image' || gameObject.type === 'NineSlice') this.playSfx('sfx_click');
        });
    }
}
