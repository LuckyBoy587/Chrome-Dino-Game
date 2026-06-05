import {MoveableStaticSprite, SpriteState} from "../sprites";
import {Dimension, GameSettings, Vector} from "../utils";

export class Floor extends MoveableStaticSprite {
    static readonly height = 80;
    static readonly image = "assets/floor.png";
    readonly dimension: Dimension;
    readonly gravity: Vector = new Vector(0, 0);
    velocity: Vector = new Vector(GameSettings.GROUND_SPEED, 0);
    state: SpriteState = SpriteState.IDLE;
    private speedMultiplier: number = 1;

    constructor(canvasDimension: Dimension, private readonly isMoving: boolean = true) {
        super(new Vector(0, canvasDimension.height - Floor.height), Floor.image);
        this.dimension = new Dimension(canvasDimension.width, Floor.height);
    }

    public setSpeedMultiplier(multiplier: number): void {
        this.speedMultiplier = Math.min(multiplier, GameSettings.MAX_SPEED_MULTIPLIER);
        this.velocity.x = GameSettings.GROUND_SPEED * this.speedMultiplier;
    }

    update(timeElapsed: number): void {
        if (this.isMoving) {
            const deltaTime = Math.min(timeElapsed, 16.67);
            this.position.add(this.velocity.multiply(deltaTime));
            if (this.position.x + this.dimension.width <= 0) {
                this.position.x = 0;
            }
        }
    }
}
