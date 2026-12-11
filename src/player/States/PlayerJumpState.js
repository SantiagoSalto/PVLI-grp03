import BaseState from '../../stateMachine/BaseState.js';

export default class PlayerJumpState extends BaseState {

    enter(player) {

        // animacion de salto
        player.play('player_jump');

        // booleano para comprobar si player ha llegado al cursor
        this.reachedCursor = false;

        // velocidad horizontal fija durante todo el salto (segun la distancia al cursor al saltar)
        // this.speedX = player.getSpeed(player.mouse.getX() - player.x);

        // la altura del salto siempre es la misma (solo desde el suelo: al volver de attack en el aire no hay impulso)
        if (player.isGrounded()) {
            player.setVelocityY(-player.jumpSpeed);
            player.scene.audioManager.playSfx('sfx_jump');
        }

        // saltar hacia el lado del cursor
        this.moveTowardsCursor(player);
    }

    execute(player) {

        // si se mantiene el clic derecho ir a attack
        if (player.wantsToAttack()) {
            player.stateMachine.setState('attack');
            return;
        }

        // si toca el suelo (bajando) volver a move o idle
        // no vale velocity.y >= 0: sobre una plataforma que sube la velocidad es negativa
        if (player.isGrounded() && player.body.velocity.y > -player.jumpSpeed / 2) {
            player.scene.audioManager.playSfx('sfx_land');
            if (player.wantsToMove()) player.stateMachine.setState('move');
            else player.stateMachine.setState('idle');
            return;
        }

        // en el aire sigue al cursor aunque no se mantenga el clic (como poptropica)
        this.moveTowardsCursor(player);
    }

    moveTowardsCursor(player) {

        // si el raton se mueve vuelve a seguirlo
        if (this.reachedCursor) {
            if (player.mouse.getX() === this.reachedMouseX) return;
            this.reachedCursor = false;
        }

        let distance = player.mouse.getX() - player.x;

        // direccion hacia el cursor: 1 derecha, -1 izquierda
        let direction = 1;
        if (distance < 0) direction = -1;

        // Arreglar bug de fix cursor y player junto
        if (Math.abs(distance) <= player.stopDistance) {
            this.reachedCursor = true;
            this.reachedMouseX = player.mouse.getX();
            player.setVelocityX(0);
            return;
        }

        // mirar hacia el cursor
        player.setFlipX(direction < 0);

        // aplicar velocidad horizontal
        // player.setVelocityX(direction * this.speedX);
        player.setVelocityX(direction * player.getSpeed(distance));
    }
}
