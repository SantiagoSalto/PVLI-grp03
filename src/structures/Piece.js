export default class Piece extends Phaser.GameObjects.Sprite {

	constructor(scene, x, y, size, stroke) {
		super(scene, x, y, stroke);                            // cada pieza es un trazo de la letra del nivel

		scene.add.existing(this);                              // agregar sprite

		this.setDisplaySize(size, size);                       // tamaño en pantalla

		scene.physics.add.existing(this, true);                // fisicas estaticas: no cae ni se empuja

		this.girarPieza();


		this.tween;
		this.on('destroy', () => {
    	if (this.tween) {
        	this.tween.stop();
		}});
	}
	girarPieza()
	{	
        this.tween = this.scene.tweens.add({
            targets: this,
            duration: 500,
            yoyo: true,
            scaleX: 0.01,
            flipX: true,
            ease: 'Linear',
			onComplete: () => 
			{
				this.tween = this.scene.tweens.add({
            		targets: this,
            		duration: 500,
            		yoyo: true,
            		scaleX: -0.01,
            		flipX: true,
            		ease: 'Linear',
					onComplete: () => 
					{	
						this.girarPieza();
					}
				});
			}
        });
	};
}

