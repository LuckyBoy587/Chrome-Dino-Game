import {MoveableStaticSprite, SpriteState} from "../sprites";
import {Dimension, GameSettings, Vector} from "../utils";

export class Cactus extends MoveableStaticSprite {
    static readonly height = 100;
    dimension: Dimension = new Dimension(0, 0);
    readonly gravity: Vector = new Vector(0, 0);
    state: SpriteState = SpriteState.IDLE;
    velocity: Vector = new Vector(GameSettings.GROUND_SPEED, 0);
    private speedMultiplier: number = 1;

    private constructor(position: Vector, imageSource: string) {
        super(position, imageSource);
        this.image.onload = () => {
            this.dimension = new Dimension(this.image.width, Cactus.height);
        }
    }

    public static randomCactus(position: Vector): Cactus {
        const randomIndex = Math.floor(Math.random() * 4) + 1;
        return new Cactus(position, `assets/cactus${randomIndex}.png`)
    }

    public setSpeedMultiplier(multiplier: number): void {
        this.speedMultiplier = Math.min(multiplier, GameSettings.MAX_SPEED_MULTIPLIER);
        this.velocity.x = GameSettings.GROUND_SPEED * this.speedMultiplier;
    }

    update(timeElapsed: number): void {
        const deltaTime = Math.min(timeElapsed, 16.67);
        this.position.add(this.velocity.multiply(deltaTime));
    }

    public onAwayFromScreen(screenDimension: Dimension) {
        this.position.x = screenDimension.width + this.dimension.width + Math.random() * 200; // Add random spacing
    }

    public isOffScreen(screenDimension: Dimension): boolean {
        return this.position.x + this.dimension.width < 0;
    }

    public reset(screenDimension: Dimension) {
        this.position.x = screenDimension.width + this.dimension.width;
        this.position.y = screenDimension.height - 80 - Cactus.height; // Floor height = 80
    }
}