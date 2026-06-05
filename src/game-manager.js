"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameManager = void 0;
var utils_1 = require("./utils");
var cactus_1 = require("./game-objects/cactus");
var floor_1 = require("./game-objects/floor");
var GameManager = /** @class */ (function () {
    function GameManager(animator, dino, movingFloor, canvas) {
        this.animator = animator;
        this.dino = dino;
        this.movingFloor = movingFloor;
        this.canvas = canvas;
        this.gameState = utils_1.GameState.MENU;
        this.score = 0;
        this.highScore = 0;
        this.speedMultiplier = 1;
        this.lastCactusSpawn = 0;
        this.cactuses = [];
        this.scoreElement = null;
        this.gameOverElement = null;
        this.loadHighScore();
        this.createUI();
    }
    GameManager.prototype.startGame = function () {
        this.gameState = utils_1.GameState.PLAYING;
        this.score = 0;
        this.speedMultiplier = 1;
        this.cactuses = [];
        this.lastCactusSpawn = 0;
        // Reset game objects
        this.dino.reset();
        // Hide game over screen
        if (this.gameOverElement) {
            this.gameOverElement.style.display = 'none';
        }
        this.updateScoreDisplay();
    };
    GameManager.prototype.gameOver = function () {
        this.gameState = utils_1.GameState.GAME_OVER;
        this.animator.stopAnimation();
        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
        // Show game over screen
        if (this.gameOverElement) {
            this.gameOverElement.style.display = 'block';
            var finalScoreEl = document.getElementById('finalScore');
            var highScoreEl = document.getElementById('highScoreDisplay');
            if (finalScoreEl)
                finalScoreEl.textContent = "Score: ".concat(this.score);
            if (highScoreEl)
                highScoreEl.textContent = "High Score: ".concat(this.highScore);
        }
    };
    GameManager.prototype.update = function (time) {
        var _this = this;
        if (this.gameState !== utils_1.GameState.PLAYING)
            return;
        // Update score
        this.score += utils_1.GameSettings.SCORE_INCREMENT;
        // Increase speed based on score
        var newSpeedMultiplier = 1 + Math.floor(this.score / utils_1.GameSettings.SPEED_INCREASE_INTERVAL) * 0.1;
        if (newSpeedMultiplier !== this.speedMultiplier) {
            this.speedMultiplier = Math.min(newSpeedMultiplier, utils_1.GameSettings.MAX_SPEED_MULTIPLIER);
            this.movingFloor.setSpeedMultiplier(this.speedMultiplier);
            this.cactuses.forEach(function (cactus) { return cactus.setSpeedMultiplier(_this.speedMultiplier); });
        }
        // Spawn new cactuses
        if (time - this.lastCactusSpawn > utils_1.GameSettings.CACTUS_SPAWN_INTERVAL) {
            this.spawnCactus();
            this.lastCactusSpawn = time;
        }
        // Remove off-screen cactuses
        this.cactuses = this.cactuses.filter(function (cactus) { return !cactus.isOffScreen(_this.canvas.dimension); });
        this.updateScoreDisplay();
    };
    GameManager.prototype.getGameState = function () {
        return this.gameState;
    };
    GameManager.prototype.getCactuses = function () {
        return this.cactuses;
    };
    GameManager.prototype.createUI = function () {
        // Create score display
        this.scoreElement = document.createElement('div');
        this.scoreElement.id = 'score';
        this.scoreElement.style.cssText = "\n            position: absolute;\n            top: 20px;\n            right: 20px;\n            font-family: Arial, sans-serif;\n            font-size: 18px;\n            color: #333;\n            z-index: 100;\n        ";
        document.body.appendChild(this.scoreElement);
        // Create game over screen
        this.gameOverElement = document.createElement('div');
        this.gameOverElement.id = 'gameOver';
        this.gameOverElement.style.cssText = "\n            position: absolute;\n            top: 50%;\n            left: 50%;\n            transform: translate(-50%, -50%);\n            text-align: center;\n            font-family: Arial, sans-serif;\n            color: #333;\n            z-index: 200;\n            display: none;\n        ";
        this.gameOverElement.innerHTML = "\n            <h2>Game Over!</h2>\n            <p id=\"finalScore\">Score: 0</p>\n            <p id=\"highScoreDisplay\">High Score: ".concat(this.highScore, "</p>\n            <p>Press SPACE to restart</p>\n        ");
        document.body.appendChild(this.gameOverElement);
        this.updateScoreDisplay();
    };
    GameManager.prototype.spawnCactus = function () {
        var _this = this;
        var cactus = cactus_1.Cactus.randomCactus(new utils_1.Vector(this.canvas.dimension.width + 100, this.canvas.dimension.height - floor_1.Floor.height - cactus_1.Cactus.height));
        cactus.setSpeedMultiplier(this.speedMultiplier);
        this.cactuses.push(cactus);
        // Add to animator
        this.animator.addAnimation(function () { return _this.canvas.drawSprite(cactus); }, 0);
        this.animator.addUpdation(cactus);
        this.animator.addPixelPerfectCollision(this.dino, cactus, function () { return _this.gameOver(); });
    };
    GameManager.prototype.updateScoreDisplay = function () {
        if (this.scoreElement) {
            this.scoreElement.textContent = "Score: ".concat(this.score, " | High: ").concat(this.highScore);
        }
    };
    GameManager.prototype.loadHighScore = function () {
        var saved = localStorage.getItem('dinoHighScore');
        this.highScore = saved ? parseInt(saved, 10) : 0;
    };
    GameManager.prototype.saveHighScore = function () {
        localStorage.setItem('dinoHighScore', this.highScore.toString());
    };
    return GameManager;
}());
exports.GameManager = GameManager;
