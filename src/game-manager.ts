import {GameSettings, GameState, Vector} from "./utils";
import {Cactus} from "./game-objects/cactus";
import {Floor} from "./game-objects/floor";
import {Dino} from "./game-objects/dino";
import {Animator, Canvas} from "./animation-handler";

export class GameManager {
    private gameState: GameState = GameState.MENU;
    private score: number = 0;
    private highScore: number = 0;
    private speedMultiplier: number = 1;
    private lastCactusSpawn: number = 0;
    private cactuses: Cactus[] = [];
    private scoreElement: HTMLElement | null = null;
    private gameOverElement: HTMLElement | null = null;

    constructor(
        private animator: Animator,
        private dino: Dino,
        private movingFloor: Floor,
        private canvas: Canvas
    ) {
        this.loadHighScore();
        this.createUI();
        this.startGame();
    }

    public startGame(): void {
        this.gameState = GameState.PLAYING;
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
    }

    public gameOver(): void {
        this.gameState = GameState.GAME_OVER;
        this.animator.stopAnimation();

        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }

        // Show game over screen
        if (this.gameOverElement) {
            this.gameOverElement.style.display = 'block';
            const finalScoreEl = document.getElementById('finalScore');
            const highScoreEl = document.getElementById('highScoreDisplay');
            if (finalScoreEl) finalScoreEl.textContent = `Score: ${this.score}`;
            if (highScoreEl) highScoreEl.textContent = `High Score: ${this.highScore}`;
        }
    }

    public update(time: number): void {
        if (this.gameState !== GameState.PLAYING) return;

        // Update score
        this.score += GameSettings.SCORE_INCREMENT;

        // Increase speed based on score
        const newSpeedMultiplier = 1 + Math.floor(this.score / GameSettings.SPEED_INCREASE_INTERVAL) * 0.1;
        if (newSpeedMultiplier !== this.speedMultiplier) {
            this.speedMultiplier = Math.min(newSpeedMultiplier, GameSettings.MAX_SPEED_MULTIPLIER);
            this.movingFloor.setSpeedMultiplier(this.speedMultiplier);
            this.cactuses.forEach(cactus => cactus.setSpeedMultiplier(this.speedMultiplier));
        }

        // Spawn new cactuses
        if (time - this.lastCactusSpawn > GameSettings.CACTUS_SPAWN_INTERVAL) {
            this.spawnCactus();
            this.lastCactusSpawn = time;
        }

        // Remove off-screen cactuses
        this.cactuses = this.cactuses.filter(cactus => !cactus.isOffScreen(this.canvas.dimension));

        this.updateScoreDisplay();
    }

    public getGameState(): GameState {
        return this.gameState;
    }

    public getCactuses(): Cactus[] {
        return this.cactuses;
    }

    private createUI(): void {
        // Create score display
        this.scoreElement = document.createElement('div');
        this.scoreElement.id = 'score';
        this.scoreElement.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            font-family: Arial, sans-serif;
            font-size: 18px;
            color: #333;
            z-index: 100;
        `;
        document.body.appendChild(this.scoreElement);

        // Create game over screen
        this.gameOverElement = document.createElement('div');
        this.gameOverElement.id = 'gameOver';
        this.gameOverElement.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            font-family: Arial, sans-serif;
            color: #333;
            z-index: 200;
            display: none;
        `;
        this.gameOverElement.innerHTML = `
            <h2>Game Over!</h2>
            <p id="finalScore">Score: 0</p>
            <p id="highScoreDisplay">High Score: ${this.highScore}</p>
            <p>Press SPACE to restart</p>
        `;
        document.body.appendChild(this.gameOverElement);

        this.updateScoreDisplay();
    }

    private spawnCactus(): void {
        const cactus = Cactus.randomCactus(
            new Vector(
                this.canvas.dimension.width + 100,
                this.canvas.dimension.height - Floor.height - Cactus.height
            )
        );
        cactus.setSpeedMultiplier(this.speedMultiplier);
        this.cactuses.push(cactus);

        // Add to animator
        this.animator.addAnimation(() => this.canvas.drawSprite(cactus), 0);
        this.animator.addUpdation(cactus);
        this.animator.addPixelPerfectCollision(this.dino, cactus, () => this.gameOver());
    }

    private updateScoreDisplay(): void {
        if (this.scoreElement) {
            this.scoreElement.textContent = `Score: ${this.score} | High: ${this.highScore}`;
        }
    }

    private loadHighScore(): void {
        const saved = localStorage.getItem('dinoHighScore');
        this.highScore = saved ? parseInt(saved, 10) : 0;
    }

    private saveHighScore(): void {
        localStorage.setItem('dinoHighScore', this.highScore.toString());
    }
}
