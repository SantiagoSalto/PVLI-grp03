
export default class CanonProjectile extends Phaser.Physics.Arcade.Sprite {
 constructor(scene, x, y, direction, speed) {

        super(scene, x, y, 'canon_projectile');

        this.scene = scene;

        // Añadimos el objeto a la escena y al sistema de físicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.speed = speed;

        // Evitamos que la gravedad afecte al proyectil
        this.body.setAllowGravity(false);

        // Dirección del disparo
        this.body.setVelocity(
            direction.x * this.speed,
            direction.y * this.speed
        );

        // Rotación hacia la dirección del movimiento
        this.setRotation(Math.atan2(direction.y, direction.x));

        // Destrucción al salir de los límites del mundo
        this.body.onWorldBounds = true;
        this.setCollideWorldBounds(false);
    }

    preUpdate(time, delta) {

    super.preUpdate(time, delta);

    if (!this.scene.physics.world.bounds.contains(this.x, this.y)) {
        this.destroy();
    }
}
}
