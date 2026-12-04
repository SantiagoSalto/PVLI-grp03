
export default class EnemyProjectile extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y, direction, speed) {
        super(scene, x, y, 'enemy_projectile');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(0.1);

        // El proyectil no debe verse afectado por la gravedad
        this.body.setAllowGravity(false);

        // Aseguramos que el cuerpo físico esté activo
        this.body.enable = true;

        // Calculamos la velocidad a partir de la dirección
        const velocity = direction.clone().normalize().scale(speed);

        this.body.setVelocity(velocity.x, velocity.y);

        // Orientación visual
        this.rotation = velocity.angle();

        console.log(
            'Proyectil creado:',
            'posición:', this.x, this.y,
            'velocidad:', this.body.velocity.x, this.body.velocity.y
        );
    }
}