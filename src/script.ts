import {GameState, Vector} from "./utils";
import {SpriteState} from "./sprites";
import {Floor} from "./game-objects/floor";
import {Dino} from "./game-objects/dino";
import {Animator, Canvas} from "./animation-handler";
import {GameManager} from "./game-manager";

const canvas = new Canvas("gameCanvas", "assets/bg.png");
const movingFloor = new Floor(canvas.dimension);
const collisionFloor = new Floor(canvas.dimension, false); // Static floor for collision
const dino = new Dino(new Vector(100, 100));
const animator = new Animator(canvas);

let gameManager: GameManager;

document.addEventListener("DOMContentLoaded", () => {
    // Initialize game manager
    gameManager = new GameManager(animator, dino, movingFloor, canvas);

    // Setup basic animations that always run
    animator.addAnimation((time) => canvas.drawSprite(dino), 0);
    animator.addAnimation((time) => canvas.drawSprite(movingFloor), 0);
    animator.addAnimation((time) => dino.toggleImage(), 150); // Slower animation for better visibility

    // Setup basic updates and collisions
    animator.addUpdation(dino);
    animator.addUpdation(movingFloor);
    animator.addCollision(dino, collisionFloor, () => dino.onFloorCollision(collisionFloor));

    // Add game manager update to animation loop
    animator.addAnimation((time) => gameManager.update(time), 0);

    // Start the animation loop
    requestAnimationFrame((time) => animator.animate(time));

    // Show start message
    showStartMessage();
});

function showStartMessage() {
    const startMessage = document.createElement('div');
    startMessage.id = 'startMessage';
    startMessage.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        font-family: Arial, sans-serif;
        color: #333;
        z-index: 150;
        background: rgba(255, 255, 255, 0.9);
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    `;
    startMessage.innerHTML = `
        <h1>Chrome Dino Game</h1>
        <p>Press SPACE to jump</p>
        <p>Double jump available!</p>
        <p><strong>Press SPACE to start</strong></p>
    `;
    document.body.appendChild(startMessage);
}

function hideStartMessage() {
    const startMessage = document.getElementById('startMessage');
    if (startMessage) {
        startMessage.remove();
    }
}

document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
        event.preventDefault(); // Prevent page scroll

        const gameState = gameManager.getGameState();

        if (gameState === GameState.MENU) {
            hideStartMessage();
            gameManager.startGame();
            animator.startAnimation();
        } else if (gameState === GameState.GAME_OVER) {
            // Restart the game
            animator.clearAll();

            // Re-setup basic animations
            animator.addAnimation((time) => canvas.drawSprite(dino), 0);
            animator.addAnimation((time) => canvas.drawSprite(movingFloor), 0);
            animator.addAnimation((time) => dino.toggleImage(), 150);
            animator.addAnimation((time) => gameManager.update(time), 0);

            // Re-setup basic updates and collisions
            animator.addUpdation(dino);
            animator.addUpdation(movingFloor);
            animator.addCollision(dino, collisionFloor, () => dino.onFloorCollision(collisionFloor));

            gameManager.startGame();
            animator.startAnimation();
        } else if (gameState === GameState.PLAYING) {
            // Handle jump
            if (dino.state === SpriteState.IDLE || dino.state === SpriteState.FALLING) {
                dino.jump();
            }
        }
    }

    // Add pause functionality
    if (event.code === "KeyP") {
        const gameState = gameManager.getGameState();
        if (gameState === GameState.PLAYING) {
            animator.stopAnimation();
            // Could add pause state to GameManager
        }
    }
});