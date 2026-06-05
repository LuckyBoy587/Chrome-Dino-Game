"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dino = void 0;
var sprites_1 = require("../sprites");
var utils_1 = require("../utils");
var Dino = /** @class */ (function (_super) {
    __extends(Dino, _super);
    function Dino(position) {
        var _this = _super.call(this, position, Dino.images) || this;
        _this.dimension = new utils_1.Dimension(50, 50);
        _this.gravity = new utils_1.Vector(0, utils_1.GameSettings.GRAVITY);
        _this.shouldJumpOnNextFrame = false;
        _this.state = sprites_1.SpriteState.FALLING;
        _this.velocity = new utils_1.Vector(0, 0);
        _this.onGround = false;
        _this.jumpCount = 0;
        _this.maxJumps = 2; // Allow double jump
        return _this;
    }
    Dino.prototype.onFloorCollision = function (floor) {
        this.position.y = floor.position.y - this.dimension.height;
        this.velocity.y = 0;
        this.state = sprites_1.SpriteState.IDLE;
        this.onGround = true;
        this.jumpCount = 0; // Reset jump count when touching ground
    };
    Dino.prototype.jump = function () {
        if (this.onGround || this.jumpCount < this.maxJumps) {
            this.velocity.y = utils_1.GameSettings.JUMP_FORCE;
            this.state = sprites_1.SpriteState.JUMPING;
            this.onGround = false;
            this.jumpCount++;
        }
    };
    Dino.prototype.update = function (timeElapsed) {
        var deltaTime = Math.min(timeElapsed, 16.67); // Cap at 60fps equivalent
        switch (this.state) {
            case sprites_1.SpriteState.JUMPING:
                this.state = sprites_1.SpriteState.FALLING;
                break;
            case sprites_1.SpriteState.FALLING:
                this.velocity.add(this.gravity.multiply(deltaTime));
                this.position.add(this.velocity.multiply(deltaTime));
                this.onGround = false;
                break;
            case sprites_1.SpriteState.IDLE:
                if (this.shouldJumpOnNextFrame) {
                    this.jump();
                    this.shouldJumpOnNextFrame = false;
                }
        }
    };
    Dino.prototype.reset = function () {
        this.position = new utils_1.Vector(100, 100);
        this.velocity = utils_1.Vector.zero();
        this.state = sprites_1.SpriteState.FALLING;
        this.onGround = false;
        this.jumpCount = 0;
        this.shouldJumpOnNextFrame = false;
    };
    Dino.images = [
        "assets/dino-left.png",
        "assets/dino-right.png",
    ];
    return Dino;
}(sprites_1.MoveableAnimatedSprite));
exports.Dino = Dino;
