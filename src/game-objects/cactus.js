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
exports.Cactus = void 0;
var sprites_1 = require("../sprites");
var utils_1 = require("../utils");
var Cactus = /** @class */ (function (_super) {
    __extends(Cactus, _super);
    function Cactus(position, imageSource) {
        var _this = _super.call(this, position, imageSource) || this;
        _this.dimension = new utils_1.Dimension(0, 0);
        _this.gravity = new utils_1.Vector(0, 0);
        _this.state = sprites_1.SpriteState.IDLE;
        _this.velocity = new utils_1.Vector(utils_1.GameSettings.GROUND_SPEED, 0);
        _this.speedMultiplier = 1;
        _this.image.onload = function () {
            _this.dimension = new utils_1.Dimension(_this.image.width, Cactus.height);
        };
        return _this;
    }
    Cactus.randomCactus = function (position) {
        var randomIndex = Math.floor(Math.random() * 4) + 1;
        return new Cactus(position, "assets/cactus".concat(randomIndex, ".png"));
    };
    Cactus.prototype.setSpeedMultiplier = function (multiplier) {
        this.speedMultiplier = Math.min(multiplier, utils_1.GameSettings.MAX_SPEED_MULTIPLIER);
        this.velocity.x = utils_1.GameSettings.GROUND_SPEED * this.speedMultiplier;
    };
    Cactus.prototype.update = function (timeElapsed) {
        var deltaTime = Math.min(timeElapsed, 16.67);
        this.position.add(this.velocity.multiply(deltaTime));
    };
    Cactus.prototype.onAwayFromScreen = function (screenDimension) {
        this.position.x = screenDimension.width + this.dimension.width + Math.random() * 200; // Add random spacing
    };
    Cactus.prototype.isOffScreen = function (screenDimension) {
        return this.position.x + this.dimension.width < 0;
    };
    Cactus.prototype.reset = function (screenDimension) {
        this.position.x = screenDimension.width + this.dimension.width;
        this.position.y = screenDimension.height - 80 - Cactus.height; // Floor height = 80
    };
    Cactus.height = 100;
    return Cactus;
}(sprites_1.MoveableStaticSprite));
exports.Cactus = Cactus;
