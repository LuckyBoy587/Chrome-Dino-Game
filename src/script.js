"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var utils_1 = require("./utils");
var sprites_1 = require("./sprites");
var floor_1 = require("./game-objects/floor");
var dino_1 = require("./game-objects/dino");
var animation_handler_1 = require("./animation-handler");
var game_manager_1 = require("./game-manager");
var canvas = new animation_handler_1.Canvas("gameCanvas", "assets/bg.png");
var movingFloor = new floor_1.Floor(canvas.dimension);
var collisionFloor = new floor_1.Floor(canvas.dimension, false); // Static floor for collision
var dino = new dino_1.Dino(new utils_1.Vector(100, 100));
var animator = new animation_handler_1.Animator(canvas);
var gameManager;
document.addEventListener("DOMContentLoaded", function () {
    // Initialize game manager
    gameManager = new game_manager_1.GameManager(animator, dino, movingFloor, canvas);
    // Setup basic animations that always run
    animator.addAnimation(function () { return canvas.drawSprite(dino); }, 0);
    animator.addAnimation(function () { return canvas.drawSprite(movingFloor); }, 0);
    animator.addAnimation(function () { return dino.toggleImage(); }, 150); // Slower animation for better visibility
    // Setup basic updates and collisions
    animator.addUpdation(dino);
    animator.addUpdation(movingFloor);
    animator.addCollision(dino, collisionFloor, function () { return dino.onFloorCollision(collisionFloor); });
    // Add game manager update to animation loop
    animator.addAnimation(function (time) { return gameManager.update(time); }, 0);
    // Start the animation loop
    requestAnimationFrame(function (time) { return animator.animate(time); });
    // Show start message
    showStartMessage();
});
function showStartMessage() {
    var startMessage = document.createElement('div');
    startMessage.id = 'startMessage';
    startMessage.style.cssText = "\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n        text-align: center;\n        font-family: Arial, sans-serif;\n        color: #333;\n        z-index: 150;\n        background: rgba(255, 255, 255, 0.9);\n        padding: 20px;\n        border-radius: 10px;\n        box-shadow: 0 4px 8px rgba(0,0,0,0.1);\n    ";
    startMessage.innerHTML = "\n        <h1>Chrome Dino Game</h1>\n        <p>Press SPACE to jump</p>\n        <p>Double jump available!</p>\n        <p><strong>Press SPACE to start</strong></p>\n    ";
    document.body.appendChild(startMessage);
}
function hideStartMessage() {
    var startMessage = document.getElementById('startMessage');
    if (startMessage) {
        startMessage.remove();
    }
}
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault(); // Prevent page scroll
        var gameState = gameManager.getGameState();
        if (gameState === utils_1.GameState.MENU) {
            hideStartMessage();
            gameManager.startGame();
            animator.startAnimation();
        }
        else if (gameState === utils_1.GameState.GAME_OVER) {
            // Restart the game
            animator.clearAll();
            // Re-setup basic animations
            animator.addAnimation(function () { return canvas.drawSprite(dino); }, 0);
            animator.addAnimation(function () { return canvas.drawSprite(movingFloor); }, 0);
            animator.addAnimation(function () { return dino.toggleImage(); }, 150);
            animator.addAnimation(function (time) { return gameManager.update(time); }, 0);
            // Re-setup basic updates and collisions
            animator.addUpdation(dino);
            animator.addUpdation(movingFloor);
            animator.addCollision(dino, collisionFloor, function () { return dino.onFloorCollision(collisionFloor); });
            gameManager.startGame();
            animator.startAnimation();
        }
        else if (gameState === utils_1.GameState.PLAYING) {
            // Handle jump
            if (dino.state === sprites_1.SpriteState.IDLE || dino.state === sprites_1.SpriteState.FALLING) {
                dino.jump();
            }
        }
    }
    // Add pause functionality
    if (event.code === "KeyP") {
        var gameState = gameManager.getGameState();
        if (gameState === utils_1.GameState.PLAYING) {
            animator.stopAnimation();
            // Could add pause state to GameManager
        }
    }
});
