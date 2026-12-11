export default class Piece extends Phaser.GameObjects.Sprite {

	constructor(scene, x, y, size, stroke) {
		super(scene, x, y, stroke);                            // cada pieza es un trazo de la letra del nivel

		scene.add.existing(this);                              // agregar sprite

		this.setDisplaySize(size, size);                       // tamaño en pantalla

		scene.physics.add.existing(this, true);                // fisicas estaticas: no cae ni se empuja

		this.girarPieza(); // El constructor hace que la pieza empiece a girar


		this.tween;
		this.on('destroy', () => { // Para evitar errores que interrumpan el juego, se detiene el tween tan pronto como se coja la pieza
    	if (this.tween) {
        	this.tween.stop();
		}});
	}
	girarPieza() // Giro de la pieza de símbolo
	{	
        this.tween = this.scene.tweens.add({
            targets: this,
            duration: 500, // El bucle de giro dura 1 segundo entre el primero y el segundo giro.
            yoyo: true, // Permite a la pieza "mostrar" su otra cara
            scaleX: 0.01, // Para dar simulación de que gira en una dirección, usamos la escala X
            flipX: true,
            ease: 'Linear',
			onComplete: () => 
			{
				this.tween = this.scene.tweens.add({ // Terminar el primer giro llama a otro giro para que no vuelva a la escala anterior
            		targets: this,
            		duration: 500,
            		yoyo: true,
            		scaleX: -0.01,
            		flipX: true,
            		ease: 'Linear',
					onComplete: () => 
					{	
						this.girarPieza(); // Se repite el método de nuevo para que siga un bucle constante de giro
					}
				});
			}
        });
	};
}

