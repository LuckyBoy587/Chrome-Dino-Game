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
exports.Animator = exports.AnimationFrame = exports.Canvas = void 0;
var utils_1 = require("./utils");
var sprites_1 = require("./sprites");
var floor_1 = require("./game-objects/floor");
var Canvas = /** @class */ (function () {
    function Canvas(canvasId, backgroundImagePath) {
        this.canvas = document.getElementById(canvasId);
        this.canvas.style.border = "1px solid black";
        this.backgroundImage = new /** @class */ (function (_super) {
            __extends(class_1, _super);
            function class_1(dimension) {
                var _this = _super.call(this, new utils_1.Vector(0, 0)) || this;
                _this.dimension = dimension;
                _this.image = new Image();
                _this.image.src = backgroundImagePath;
                return _this;
            }
            return class_1;
        }(sprites_1.DrawableSprite))(this.dimension);
        this.context = this.canvas.getContext("2d");
    }
    Object.defineProperty(Canvas.prototype, "dimension", {
        get: function () {
            return new utils_1.Dimension(this.canvas.width, this.canvas.height);
        },
        enumerable: false,
        configurable: true
    });
    Canvas.prototype.clear = function () {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    };
    Canvas.prototype.drawSprite = function (sprite) {
        var img = sprite.image;
        this.context.drawImage(img, sprite.rect.x, sprite.rect.y, sprite.rect.width, sprite.rect.height);
        if (sprite instanceof floor_1.Floor) {
            this.context.drawImage(img, sprite.rect.x + sprite.rect.width, sprite.rect.y, sprite.rect.width, sprite.rect.height);
        }
    };
    return Canvas;
}());
exports.Canvas = Canvas;
var AnimationFrame = /** @class */ (function () {
    function AnimationFrame(callback, interval) {
        this.callback = callback;
        this.interval = interval;
        this.lastTime = 0;
    }
    AnimationFrame.prototype.animate = function (time) {
        if (time - this.lastTime >= this.interval) {
            this.callback();
            this.lastTime = time;
        }
    };
    return AnimationFrame;
}());
exports.AnimationFrame = AnimationFrame;
var Animator = /** @class */ (function () {
    function Animator(canvas) {
        this.canvas = canvas;
        this.lastTime = 0;
        this.gameRunning = true;
        this.animations = [];
        this.updations = [];
        this.collisions = [];
        this.pixelPerfectCollision = [];
    }
    Animator.prototype.addAnimation = function (callback, interval) {
        this.animations.push(new AnimationFrame(callback, interval));
    };
    Animator.prototype.addUpdation = function (sprite) {
        this.updations.push(sprite);
    };
    Animator.prototype.removeUpdation = function (sprite) {
        var index = this.updations.indexOf(sprite);
        if (index > -1) {
            this.updations.splice(index, 1);
        }
    };
    Animator.prototype.addCollision = function (movingSprite, collidingSprite, callback) {
        this.collisions.push({ movingSprite: movingSprite, collidingSprite: collidingSprite, callback: callback });
    };
    Animator.prototype.addPixelPerfectCollision = function (movingSprite, collidingSprite, callback) {
        this.pixelPerfectCollision.push({ movingSprite: movingSprite, collidingSprite: collidingSprite, callback: callback });
    };
    Animator.prototype.removePixelPerfectCollision = function (movingSprite, collidingSprite) {
        this.pixelPerfectCollision = this.pixelPerfectCollision.filter(function (collision) {
            return collision.movingSprite !== movingSprite || collision.collidingSprite !== collidingSprite;
        });
    };
    Animator.prototype.stopAnimation = function () {
        this.gameRunning = false;
    };
    Animator.prototype.startAnimation = function () {
        var _this = this;
        this.gameRunning = true;
        this.lastTime = 0;
        requestAnimationFrame(function (time) { return _this.animate(time); });
    };
    Animator.prototype.clearAll = function () {
        this.animations = [];
        this.updations = [];
        this.collisions = [];
        this.pixelPerfectCollision = [];
    };
    Animator.prototype.animate = function (time) {
        var _this = this;
        if (this.lastTime === 0) {
            this.lastTime = time;
        }
        else {
            this.canvas.clear();
            this.canvas.drawSprite(this.canvas.backgroundImage);
            this.animations.forEach(function (animation) {
                animation.animate(time);
            });
            this.updations.forEach(function (sprite) {
                sprite.update(time - _this.lastTime);
            });
            this.collisions.forEach(function (collision) {
                var movingSprite = collision.movingSprite, collidingSprite = collision.collidingSprite, callback = collision.callback;
                if (movingSprite.collidesWith(collidingSprite)) {
                    callback();
                }
            });
            this.pixelPerfectCollision.forEach(function (collision) {
                var movingSprite = collision.movingSprite, collidingSprite = collision.collidingSprite, callback = collision.callback;
                if (sprites_1.DrawableSprite.pixelPerfectCollision(movingSprite, collidingSprite)) {
                    callback();
                }
            });
            this.lastTime = time;
        }
        this.gameRunning && requestAnimationFrame(function (time) { return _this.animate(time); });
    };
    return Animator;
}());
exports.Animator = Animator;
