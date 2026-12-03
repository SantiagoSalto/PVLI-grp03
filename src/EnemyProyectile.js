export default class EnemyProjectile extends Phaser.Physics.Arcade.Sprite{
    constructor(scene,x,y,direction,speed){
        super(scene,x,y,'projectile');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(0.25);

        // Dirección y velocidad del proyectil
        this.body.setAllowGravity(false);
        this.setVelocity(
            direction.x * speed,
            direction.y * speed
        );
    }
    preUpdate(t, dt) {
        super.preUpdate(t, dt);

        // Destruir el proyectil si sale de los límites del mundo
        const bounds = this.scene.physics.world.bounds;

        if (
            this.x < bounds.left ||
            this.x > bounds.right ||
            this.y < bounds.top ||
            this.y > bounds.bottom
        ) {
            this.destroy();
        }
    }
}