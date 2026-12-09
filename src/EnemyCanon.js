import { SCALE } from './Measures.js';
import EnemyProjectile from './CanonProjectile.js';

export default class EnemyCanon extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {

        super(scene, x, y, 'enemy_canon');

        this.scene = scene;

        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Propiedades físicas del cañón
        this.body.setAllowGravity(false);
        this.body.setImmovable(true);

        // Propiedades del disparo
        this.projectileSpeed = 450;
        this.fireRate = 2000;
        this.detectionRange = 700;

        // Temporizador de disparo
        this.canShoot = true;
    }

    update() {

        const player = this.scene.player;

        if (!player || !player.active) return;

        // Calculamos la distancia hasta el jugador
        const distance = Phaser.Math.Distance.Between(
            this.x,
            this.y,
            player.x,
            player.y
        );

        // Comprobamos si está dentro del rango
        if (distance <= this.detectionRange && this.canShoot) {
            this.shoot(player);
        }
    }

    shoot(player) {

        this.canShoot = false;

        // Calculamos el vector de dirección
        const direction = new Phaser.Math.Vector2(
            player.x - this.x,
            player.y - this.y
        );

        // Normalizamos el vector
        direction.normalize();

        // Creamos el proyectil
        const projectile = new CanonProjectile(
            this.scene,
            this.x,
            this.y,
            direction,
            this.projectileSpeed
        );

        // Lo añadimos al grupo de proyectiles
        this.scene.enemyProjectiles.add(projectile);

        // Esperamos antes de volver a disparar
        this.scene.time.delayedCall(this.fireRate, () => {
            this.canShoot = true;
        });
    }
  
}