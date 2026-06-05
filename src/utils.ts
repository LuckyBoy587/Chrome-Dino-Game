export class Vector {
    constructor(public x: number, public y: number) {
    }

    public static zero(): Vector {
        return new Vector(0, 0);
    }

    public add(other: Vector): void {
        this.x += other.x;
        this.y += other.y;
    }

    public multiply(scalar: number): Vector {
        return new Vector(this.x * scalar, this.y * scalar);
    }

    public copy(): Vector {
        return new Vector(this.x, this.y);
    }
}

export class Dimension {
    constructor(
        public width: number,
        public height: number
    ) {
    }
}

export class Rect {
    public x: number;
    public y: number;
    public width: number;
    public height: number;
    public position: Vector;
    public dimension: Dimension;

    constructor(position: Vector, dimension: Dimension) {
        this.x = position.x;
        this.y = position.y;
        this.width = dimension.width;
        this.height = dimension.height;
        this.position = position;
        this.dimension = dimension;
    }
}

export enum GameState {
    MENU = 'menu',
    PLAYING = 'playing',
    GAME_OVER = 'game_over',
    PAUSED = 'paused'
}

export class GameSettings {
    static readonly GROUND_SPEED = -2;
    static readonly GRAVITY = 0.001;
    static readonly JUMP_FORCE = -0.6;
    static readonly CACTUS_SPAWN_INTERVAL = 2000; // ms
    static readonly SCORE_INCREMENT = 1;
    static readonly SPEED_INCREASE_INTERVAL = 1000; // points
    static readonly MAX_SPEED_MULTIPLIER = 3;
}
