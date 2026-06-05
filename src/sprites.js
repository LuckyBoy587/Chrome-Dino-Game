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
exports.CollisionSprite = exports.MoveableStaticSprite = exports.MoveableAnimatedSprite = exports.StaticDrawableSprite = exports.AnimatedDrawableSprite = exports.DrawableSprite = exports.SpriteState = exports.Sprite = void 0;
var utils_1 = require("./utils");
var Sprite = /** @class */ (function () {
    function Sprite(position) {
        this.position = position;
    }
    Object.defineProperty(Sprite.prototype, "rect", {
        get: function () {
            return new utils_1.Rect(this.position, this.dimension);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Sprite.prototype, "x", {
        get: function () {
            return this.position.x;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Sprite.prototype, "y", {
        get: function () {
            return this.position.y;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Sprite.prototype, "width", {
        get: function () {
            return this.dimension.width;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Sprite.prototype, "height", {
        get: function () {
            return this.dimension.height;
        },
        enumerable: false,
        configurable: true
    });
    Sprite.prototype.collidesWith = function (other) {
        return (this.x < other.x + other.width &&
            this.x + this.width > other.x &&
            this.y < other.y + other.height &&
            this.y + this.height > other.y);
    };
    return Sprite;
}());
exports.Sprite = Sprite;
var SpriteState;
(function (SpriteState) {
    SpriteState["IDLE"] = "idle";
    SpriteState["JUMPING"] = "jumping";
    SpriteState["FALLING"] = "falling";
})(SpriteState || (exports.SpriteState = SpriteState = {}));
var DrawableSprite = /** @class */ (function (_super) {
    __extends(DrawableSprite, _super);
    function DrawableSprite() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DrawableSprite.pixelPerfectCollision = function (spriteA, spriteB) {
        // Step 1: Find overlap area
        var overlapX = Math.max(spriteA.x, spriteB.x);
        var overlapY = Math.max(spriteA.y, spriteB.y);
        var overlapWidth = Math.min(spriteA.x + spriteA.width, spriteB.x + spriteB.width) - overlapX;
        var overlapHeight = Math.min(spriteA.y + spriteA.height, spriteB.y + spriteB.height) - overlapY;
        if (overlapWidth <= 0 || overlapHeight <= 0)
            return false; // No overlap
        // Step 2: Create temp canvases for both sprites
        var canvasA = document.createElement('canvas');
        canvasA.width = spriteA.width;
        canvasA.height = spriteA.height;
        var ctxA = canvasA.getContext('2d');
        ctxA.drawImage(spriteA.image, 0, 0, spriteA.width, spriteA.height);
        var canvasB = document.createElement('canvas');
        canvasB.width = spriteB.width;
        canvasB.height = spriteB.height;
        var ctxB = canvasB.getContext('2d');
        ctxB.drawImage(spriteB.image, 0, 0, spriteB.width, spriteB.height);
        // Step 3: Get overlapping image data from both
        var dataA = ctxA.getImageData(overlapX - spriteA.x, overlapY - spriteA.y, overlapWidth, overlapHeight).data;
        var dataB = ctxB.getImageData(overlapX - spriteB.x, overlapY - spriteB.y, overlapWidth, overlapHeight).data;
        // Step 4: Check if both alpha values > 0 at any pixel
        for (var i = 3; i < dataA.length; i += 4) {
            var alphaA = dataA[i];
            var alphaB = dataB[i];
            if (alphaA > 0 && alphaB > 0) {
                return true; // Collided!
            }
        }
        return false; // No real pixel-level collision
    };
    return DrawableSprite;
}(Sprite));
exports.DrawableSprite = DrawableSprite;
var AnimatedDrawableSprite = /** @class */ (function (_super) {
    __extends(AnimatedDrawableSprite, _super);
    function AnimatedDrawableSprite(position, imageSource) {
        var _this = _super.call(this, position) || this;
        _this.loadedImages = [];
        _this._imageIndex = 0;
        imageSource.forEach(function (src) {
            var img = new Image();
            img.src = src;
            _this.loadedImages.push(img);
        });
        return _this;
    }
    Object.defineProperty(AnimatedDrawableSprite.prototype, "image", {
        get: function () {
            return this.loadedImages[this._imageIndex];
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnimatedDrawableSprite.prototype, "imageCount", {
        get: function () {
            return this.loadedImages.length;
        },
        enumerable: false,
        configurable: true
    });
    AnimatedDrawableSprite.prototype.toggleImage = function () {
        this._imageIndex = (this._imageIndex + 1) % this.loadedImages.length;
    };
    return AnimatedDrawableSprite;
}(DrawableSprite));
exports.AnimatedDrawableSprite = AnimatedDrawableSprite;
var StaticDrawableSprite = /** @class */ (function (_super) {
    __extends(StaticDrawableSprite, _super);
    function StaticDrawableSprite(position, imageSource) {
        var _this = _super.call(this, position) || this;
        _this.image = new Image();
        _this.image.src = imageSource;
        return _this;
    }
    return StaticDrawableSprite;
}(DrawableSprite));
exports.StaticDrawableSprite = StaticDrawableSprite;
var MoveableAnimatedSprite = /** @class */ (function (_super) {
    __extends(MoveableAnimatedSprite, _super);
    function MoveableAnimatedSprite() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return MoveableAnimatedSprite;
}(AnimatedDrawableSprite));
exports.MoveableAnimatedSprite = MoveableAnimatedSprite;
var MoveableStaticSprite = /** @class */ (function (_super) {
    __extends(MoveableStaticSprite, _super);
    function MoveableStaticSprite() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return MoveableStaticSprite;
}(StaticDrawableSprite));
exports.MoveableStaticSprite = MoveableStaticSprite;
var CollisionSprite = /** @class */ (function (_super) {
    __extends(CollisionSprite, _super);
    function CollisionSprite(position, dimension) {
        var _this = _super.call(this, position) || this;
        _this.dimension = dimension;
        return _this;
    }
    Object.defineProperty(CollisionSprite.prototype, "image", {
        get: function () {
            return new Image();
        },
        enumerable: false,
        configurable: true
    });
    return CollisionSprite;
}(DrawableSprite));
exports.CollisionSprite = CollisionSprite;
