export default class InputManager {

    constructor(scene) {
        this.pointer = scene.input.activePointer;        // raton
        this.camera = scene.cameras.main;                // camara (para pasar el raton a coordenadas del mundo)
        this.leftDown = false;                           // clic izquierdo valido para el player
        this.rightDown = false;                          // clic derecho valido para el player

        // el clic es valido solo si empieza en esta escena y no encima de un boton
        scene.input.on('pointerdown', (pointer, currentlyOver) => {
            if (pointer.button === 0) this.leftDown = currentlyOver.length === 0;  // No hay nada interactivo debajo del cursor
            if (pointer.button === 2) this.rightDown = currentlyOver.length === 0;
        });

        this.insideGame = true;                          // false si el raton esta fuera del canvas
        this.lastX = 0;                                  // ultimo punto del raton en el mundo al salir del canvas
        this.lastY = 0;

        // al salir se guarda el ultimo punto en el mundo (asi no se mueve con la camara)
        scene.input.on('gameout', () => {
            this.insideGame = false;
            this.lastX = this.pointer.x + this.camera.scrollX;
            this.lastY = this.pointer.y + this.camera.scrollY;
        });
        scene.input.on('gameover', () => { this.insideGame = true; });
    }

    isLeftDown() {
        // ademas del clic valido, el boton tiene que seguir pulsado
        return this.leftDown && this.pointer.leftButtonDown();
    }

    isRightDown() {
        // ademas del clic valido, el boton tiene que seguir pulsado
        return this.rightDown && this.pointer.rightButtonDown();
    }

    // posicion del raton en el mundo (pantalla + desplazamiento de la camara)
    // fuera del canvas se usa el ultimo punto guardado

    // Posición X
    getX() {
        if (!this.insideGame) return this.lastX;
        return this.pointer.x + this.camera.scrollX;
    }

    // Posición Y
    getY() {
        if (!this.insideGame) return this.lastY;
        return this.pointer.y + this.camera.scrollY;
    }
}
