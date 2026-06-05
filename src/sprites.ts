import {Dimension, Rect, Vector} from "./utils";

export abstract class Sprite {
    abstract dimension: Dimension;

    protected constructor(public position: Vector) {
    }

    public get rect() {
        return new Rect(this.position, this.dimension);
    }

    public get x() {
        return this.position.x;
    }

    public get y() {
        return this.position.y;
    }

    public get width() {
        return this.dimension.width;
    }

    public get height() {
        return this.dimension.height;
    }

    public collidesWith(other: Sprite): boolean {
        return (
            this.x < other.x + other.width &&
            this.x + this.width > other.x &&
            this.y < other.y + other.height &&
            this.y + this.height > other.y
        );
    }
}

export enum SpriteState {
    IDLE = "idle",
    JUMPING = "jumping",
    FALLING = "falling",
}

export interface Drawable {
    image: HTMLImageElement;
}

export abstract class DrawableSprite extends Sprite {
    abstract image: HTMLImageElement;

    static pixelPerfectCollision(spriteA: DrawableSprite, spriteB: DrawableSprite): boolean {
        // Step 1: Find overlap area
        const overlapX = Math.max(spriteA.x, spriteB.x);
        const overlapY = Math.max(spriteA.y, spriteB.y);
        const overlapWidth = Math.min(spriteA.x + spriteA.width, spriteB.x + spriteB.width) - overlapX;
        const overlapHeight = Math.min(spriteA.y + spriteA.height, spriteB.y + spriteB.height) - overlapY;

        if (overlapWidth <= 0 || overlapHeight <= 0) return false; // No overlap

        // Step 2: Create temp canvases for both sprites
        const canvasA = document.createElement('canvas');
        canvasA.width = spriteA.width;
        canvasA.height = spriteA.height;
        const ctxA = canvasA.getContext('2d')!;
        ctxA.drawImage(spriteA.image, 0, 0, spriteA.width, spriteA.height);

        const canvasB = document.createElement('canvas');
        canvasB.width = spriteB.width;
        canvasB.height = spriteB.height;
        const ctxB = canvasB.getContext('2d')!;
        ctxB.drawImage(spriteB.image, 0, 0, spriteB.width, spriteB.height);

        // Step 3: Get overlapping image data from both
        const dataA = ctxA.getImageData(
            overlapX - spriteA.x,
            overlapY - spriteA.y,
            overlapWidth,
            overlapHeight
        ).data;

        const dataB = ctxB.getImageData(
            overlapX - spriteB.x,
            overlapY - spriteB.y,
            overlapWidth,
            overlapHeight
        ).data;

        // Step 4: Check if both alpha values > 0 at any pixel
        for (let i = 3; i < dataA.length; i += 4) {
            const alphaA = dataA[i];
            const alphaB = dataB[i];
            if (alphaA > 0 && alphaB > 0) {
                return true; // Collided!
            }
        }

        return false; // No real pixel-level collision
    }
}

export abstract class AnimatedDrawableSprite extends DrawableSprite {
    private loadedImages: HTMLImageElement[] = [];
    private _imageIndex = 0;

    protected constructor(position: Vector, imageSource: string[]) {
        super(position);
        imageSource.forEach(src => {
            const img = new Image();
            img.src = src;
            this.loadedImages.push(img);
        })
    }

    public get image() {
        return this.loadedImages[this._imageIndex]
    }

    public get imageCount() {
        return this.loadedImages.length;
    }

    public toggleImage() {
        this._imageIndex = (this._imageIndex + 1) % this.loadedImages.length;
    }
}

export abstract class StaticDrawableSprite extends DrawableSprite {
    public readonly image: HTMLImageElement

    protected constructor(position: Vector, imageSource: string) {
        super(position);
        this.image = new Image();
        this.image.src = imageSource;
    }
}

export interface MoveableSprite {
    state: SpriteState;
    readonly gravity: Vector
    velocity: Vector

    update(timeElapsed: number): void;
}

export abstract class MoveableAnimatedSprite extends AnimatedDrawableSprite implements MoveableSprite {
    abstract state: SpriteState;
    abstract readonly gravity: Vector
    abstract velocity: Vector

    abstract update(timeElapsed: number): void;
}

export abstract class MoveableStaticSprite extends StaticDrawableSprite implements MoveableSprite {
    abstract state: SpriteState;
    abstract readonly gravity: Vector
    abstract velocity: Vector

    abstract update(timeElapsed: number): void;
}

export class CollisionSprite extends DrawableSprite {
    constructor(position: Vector, public dimension: Dimension) {
        super(position);
    }

    get image(): HTMLImageElement {
        return new Image();
    }
}