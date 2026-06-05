import {MoveableAnimatedSprite, SpriteState} from "../sprites";
import {Dimension, GameSettings, Vector} from "../utils";
import {Floor} from "./floor";

export class Dino extends MoveableAnimatedSprite {
    static readonly images = [
        "assets/dino-left.png",
        "assets/dino-right.png",
    ]
    readonly dimension = new Dimension(50, 50);
    readonly gravity: Vector = new Vector(0, GameSettings.GRAVITY);
    public shouldJumpOnNextFrame = false;
    state: SpriteState = SpriteState.FALLING;
    velocity: Vector = new Vector(0, 0);
    private onGround = false;
    private jumpCount = 0;
    private maxJumps = 2; // Allow double jump

    constructor(position: Vector) {
        super(position, Dino.images);
    }

    public onFloorCollision(floor: Floor) {
        this.position.y = floor.position.y - this.dimension.height;
        this.velocity.y = 0;
        this.state = SpriteState.IDLE;
        this.onGround = true;
        this.jumpCount = 0; // Reset jump count when touching ground
    }

    public jump() {
        if (this.onGround || this.jumpCount < this.maxJumps) {
            this.velocity.y = GameSettings.JUMP_FORCE;
            this.state = SpriteState.JUMPING;
            this.onGround = false;
            this.jumpCount++;
        }
    }

    public update(timeElapsed: number) {
        const deltaTime = Math.min(timeElapsed, 16.67); // Cap at 60fps equivalent

        switch (this.state) {
            case SpriteState.JUMPING:
                this.state = SpriteState.FALLING;
                break;
            case SpriteState.FALLING:
                this.velocity.add(this.gravity.multiply(deltaTime));
                this.position.add(this.velocity.multiply(deltaTime));
                this.onGround = false;
                break;
            case SpriteState.IDLE:
                if (this.shouldJumpOnNextFrame) {
                    this.jump();
                    this.shouldJumpOnNextFrame = false;
                }
        }
    }

    public reset() {
        this.position = new Vector(100, 100);
        this.velocity = Vector.zero();
        this.state = SpriteState.FALLING;
        this.onGround = false;
        this.jumpCount = 0;
        this.shouldJumpOnNextFrame = false;
    }
}
