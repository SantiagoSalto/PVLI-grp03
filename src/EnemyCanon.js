import {SCALE} from './Measures.js';
import EnemyProjectile from './EnemyProjectile.js'
export default class EnemyCanon extends Phaser.GameObjects.Sprite{

constructor(scene,x,y){
    super(scene,x,y);
    scene.add.existing(this);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setScale(0.1* SCALE);

    this.body.setAllowGravity(false);
    this.body.setImmovable(true);


    //Configuracón de disparo
    this.projectileSpeed = 450* SCALE;
    this.fireRate =1800;
    this.detectionRange = 700*SCALE;

    //Temporizador de disparo
    this.fireTimer = scene.time.addEvent({
        delay: this.fireRate,
        callback: this.shoot,
        callbackScope :this,
        loop: true,
        paused: true
    })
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

        // Crear proyectil
        const projectile = new EnemyProjectile(
            this.scene,
            this.x,
            this.y,
            direction,
            this.projectileSpeed
        );

        this.scene.enemyProjectiles.add(projectile);
    }

    update() {

        const player = this.scene.player;

        if (!player || !player.active) return;

        const distance = Phaser.Math.Distance.Between(
            this.x, this.y,
            player.x, player.y
        );

        // Solo dispara cuando el jugador está cerca
        this.fireTimer.paused = distance > this.detectionRange;
    }

    destroy(fromScene) {

        if (this.fireTimer) {
            this.fireTimer.remove();
        }

        super.destroy(fromScene);
    }


    
}
