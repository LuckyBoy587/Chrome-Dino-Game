import {Dimension, Vector} from "./utils";
import {DrawableSprite, MoveableSprite} from "./sprites";
import {Floor} from "./game-objects/floor";

export class Canvas {
    public canvas: HTMLCanvasElement;
    public context: CanvasRenderingContext2D;
    public backgroundImage: DrawableSprite;

    constructor(canvasId: string, backgroundImagePath: string) {
        this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
        this.canvas.style.border = "1px solid black";
        this.backgroundImage = new class extends DrawableSprite {
            image: HTMLImageElement;

            constructor(public dimension: Dimension) {
                super(new Vector(0, 0));
                this.image = new Image();
                this.image.src = backgroundImagePath
            }
        }(this.dimension)
        this.context = this.canvas.getContext("2d") as CanvasRenderingContext2D;
    }

    public get dimension() {
        return new Dimension(this.canvas.width, this.canvas.height);
    }

    public clear() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    public drawSprite(sprite: DrawableSprite) {
        const img = sprite.image;
        this.context.drawImage(img, sprite.rect.x, sprite.rect.y, sprite.rect.width, sprite.rect.height);

        if (sprite instanceof Floor) {
            this.context.drawImage(img, sprite.rect.x + sprite.rect.width, sprite.rect.y, sprite.rect.width, sprite.rect.height);
        }
    }
}

export class AnimationFrame {
    lastTime = 0;

    constructor(public callback: (time: number) => void, public interval: number) {
    }

    public animate(time: number) {
        if (time - this.lastTime >= this.interval) {
            this.callback(time);
            this.lastTime = time;
        }
    }
}

export class Animator {
    lastTime = 0;
    private gameRunning = true;
    private animations: AnimationFrame[] = [];
    private updations: MoveableSprite[] = [];
    private collisions: { movingSprite: DrawableSprite, collidingSprite: DrawableSprite, callback: () => void }[] = [];
    private pixelPerfectCollision: {
        movingSprite: DrawableSprite,
        collidingSprite: DrawableSprite,
        callback: () => void
    }[] = [];

    constructor(private canvas: Canvas) {
    }

    public addAnimation(callback: (time: number) => void, interval: number) {
        this.animations.push(new AnimationFrame(callback, interval));
    }

    public addUpdation(sprite: MoveableSprite) {
        this.updations.push(sprite);
    }

    public removeUpdation(sprite: MoveableSprite) {
        const index = this.updations.indexOf(sprite);
        if (index > -1) {
            this.updations.splice(index, 1);
        }
    }

    public addCollision(movingSprite: DrawableSprite, collidingSprite: DrawableSprite, callback: () => void) {
        this.collisions.push({movingSprite, collidingSprite, callback});
    }

    public addPixelPerfectCollision(movingSprite: DrawableSprite, collidingSprite: DrawableSprite, callback: () => void) {
        this.pixelPerfectCollision.push({movingSprite, collidingSprite, callback});
    }

    public removePixelPerfectCollision(movingSprite: DrawableSprite, collidingSprite: DrawableSprite) {
        this.pixelPerfectCollision = this.pixelPerfectCollision.filter(collision =>
            collision.movingSprite !== movingSprite || collision.collidingSprite !== collidingSprite
        );
    }

    public stopAnimation() {
        this.gameRunning = false;
    }

    public startAnimation() {
        this.gameRunning = true;
        this.lastTime = 0;
        requestAnimationFrame((time) => this.animate(time));
    }

    public clearAll() {
        this.animations = [];
        this.updations = [];
        this.collisions = [];
        this.pixelPerfectCollision = [];
    }

    public animate(time: number) {
        if (this.lastTime === 0) {
            this.lastTime = time;
        } else {
            this.canvas.clear();
            this.canvas.drawSprite(this.canvas.backgroundImage);
            this.animations.forEach(animation => {
                animation.animate(time);
            })
            this.updations.forEach(sprite => {
                sprite.update(time - this.lastTime);
            });
            this.collisions.forEach((collision) => {
                const {movingSprite, collidingSprite, callback} = collision;
                if (movingSprite.collidesWith(collidingSprite)) {
                    callback();
                }
            })
            this.pixelPerfectCollision.forEach((collision) => {
                const {movingSprite, collidingSprite, callback} = collision;
                if (DrawableSprite.pixelPerfectCollision(movingSprite, collidingSprite)) {
                    callback();
                }
            })
            this.lastTime = time;
        }
        this.gameRunning && requestAnimationFrame((time) => this.animate(time));
    }
}