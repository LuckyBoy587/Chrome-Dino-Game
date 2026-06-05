"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameSettings = exports.GameState = exports.Rect = exports.Dimension = exports.Vector = void 0;
var Vector = /** @class */ (function () {
    function Vector(x, y) {
        this.x = x;
        this.y = y;
    }
    Vector.zero = function () {
        return new Vector(0, 0);
    };
    Vector.prototype.add = function (other) {
        this.x += other.x;
        this.y += other.y;
    };
    Vector.prototype.multiply = function (scalar) {
        return new Vector(this.x * scalar, this.y * scalar);
    };
    Vector.prototype.copy = function () {
        return new Vector(this.x, this.y);
    };
    return Vector;
}());
exports.Vector = Vector;
var Dimension = /** @class */ (function () {
    function Dimension(width, height) {
        this.width = width;
        this.height = height;
    }
    return Dimension;
}());
exports.Dimension = Dimension;
var Rect = /** @class */ (function () {
    function Rect(position, dimension) {
        this.x = position.x;
        this.y = position.y;
        this.width = dimension.width;
        this.height = dimension.height;
        this.position = position;
        this.dimension = dimension;
    }
    return Rect;
}());
exports.Rect = Rect;
var GameState;
(function (GameState) {
    GameState["MENU"] = "menu";
    GameState["PLAYING"] = "playing";
    GameState["GAME_OVER"] = "game_over";
    GameState["PAUSED"] = "paused";
})(GameState || (exports.GameState = GameState = {}));
var GameSettings = /** @class */ (function () {
    function GameSettings() {
    }
    GameSettings.GROUND_SPEED = -2;
    GameSettings.GRAVITY = 0.001;
    GameSettings.JUMP_FORCE = -0.6;
    GameSettings.CACTUS_SPAWN_INTERVAL = 2000; // ms
    GameSettings.SCORE_INCREMENT = 1;
    GameSettings.SPEED_INCREASE_INTERVAL = 1000; // points
    GameSettings.MAX_SPEED_MULTIPLIER = 3;
    return GameSettings;
}());
exports.GameSettings = GameSettings;
