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
exports.Floor = void 0;
var sprites_1 = require("../sprites");
var utils_1 = require("../utils");
var Floor = /** @class */ (function (_super) {
    __extends(Floor, _super);
    function Floor(canvasDimension, isMoving) {
        if (isMoving === void 0) { isMoving = true; }
        var _this = _super.call(this, new utils_1.Vector(0, canvasDimension.height - Floor.height), Floor.image) || this;
        _this.isMoving = isMoving;
        _this.gravity = new utils_1.Vector(0, 0);
        _this.velocity = new utils_1.Vector(utils_1.GameSettings.GROUND_SPEED, 0);
        _this.state = sprites_1.SpriteState.IDLE;
        _this.speedMultiplier = 1;
        _this.dimension = new utils_1.Dimension(canvasDimension.width, Floor.height);
        return _this;
    }
    Floor.prototype.setSpeedMultiplier = function (multiplier) {
        this.speedMultiplier = Math.min(multiplier, utils_1.GameSettings.MAX_SPEED_MULTIPLIER);
        this.velocity.x = utils_1.GameSettings.GROUND_SPEED * this.speedMultiplier;
    };
    Floor.prototype.update = function (timeElapsed) {
        if (this.isMoving) {
            var deltaTime = Math.min(timeElapsed, 16.67);
            this.position.add(this.velocity.multiply(deltaTime));
            if (this.position.x + this.dimension.width <= 0) {
                this.position.x = 0;
            }
        }
    };
    Floor.height = 80;
    Floor.image = "assets/floor.png";
    return Floor;
}(sprites_1.MoveableStaticSprite));
exports.Floor = Floor;
