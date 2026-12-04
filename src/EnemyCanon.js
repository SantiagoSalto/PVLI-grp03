import { SCALE } from './Measures.js';
import EnemyProjectile from './EnemyProjectile.js';

export default class EnemyCanon extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {
        super(scene, x, y, 'enemy_canon');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(0.1 * SCALE);

        this.body.setAllowGravity(false);
        this.body.setImmovable(true);

        // Configuración del disparo
        this.projectileSpeed = 450 * SCALE;
        this.fireRate = 3000;
        this.detectionRange = 700 * SCALE;

        // Temporizador
        this.fireTimer = scene.time.addEvent({
            delay: this.fireRate,
            callback: this.shoot,
            callbackScope: this,
            loop: true,
            paused: false
        });
    }

    shoot() {

        const player = this.scene.player;

        if (!player || !player.active) return;

        // Comprobar distancia al jugador
        const distance = Phaser.Math.Distance.Between(
            this.x, this.y,
            player.x, player.y
        );

        if (distance > this.detectionRange) return;

        // Calcular dirección hacia el jugador
        const direction = new Phaser.Math.Vector2(
            player.x - this.x,
            player.y - this.y
        ).normalize();

        // Girar el cañón hacia el jugador
        this.rotation = direction.angle();

        // Crear proyectil
        const projectile = new EnemyProjectile(
            this.scene,
            this.x,
            this.y,
            direction,
            this.projectileSpeed
        );

        // Añadirlo al grupo de proyectiles enemigos
        this.scene.enemyProjectiles.add(projectile);
    }

    destroy(fromScene) {

        if (this.fireTimer) {
            this.fireTimer.remove();
        }

        super.destroy(fromScene);
    }
}