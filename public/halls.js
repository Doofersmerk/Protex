(() => {
  // node_modules/three/build/three.core.js
  var REVISION = "180";
  var FrontSide = 0;
  var BackSide = 1;
  var DoubleSide = 2;
  var NormalBlending = 1;
  var AdditiveBlending = 2;
  var AddEquation = 100;
  var SrcAlphaFactor = 204;
  var OneMinusSrcAlphaFactor = 205;
  var NeverDepth = 0;
  var AlwaysDepth = 1;
  var LessDepth = 2;
  var LessEqualDepth = 3;
  var EqualDepth = 4;
  var GreaterEqualDepth = 5;
  var GreaterDepth = 6;
  var NotEqualDepth = 7;
  var MultiplyOperation = 0;
  var UVMapping = 300;
  var RepeatWrapping = 1e3;
  var ClampToEdgeWrapping = 1001;
  var MirroredRepeatWrapping = 1002;
  var NearestFilter = 1003;
  var LinearFilter = 1006;
  var LinearMipmapLinearFilter = 1008;
  var UnsignedByteType = 1009;
  var FloatType = 1015;
  var RGBAFormat = 1023;
  var RedFormat = 1028;
  var InterpolateDiscrete = 2300;
  var InterpolateLinear = 2301;
  var InterpolateSmooth = 2302;
  var ZeroCurvatureEnding = 2400;
  var ZeroSlopeEnding = 2401;
  var WrapAroundEnding = 2402;
  var NoColorSpace = "";
  var SRGBColorSpace = "srgb";
  var LinearSRGBColorSpace = "srgb-linear";
  var LinearTransfer = "linear";
  var SRGBTransfer = "srgb";
  var KeepStencilOp = 7680;
  var AlwaysStencilFunc = 519;
  var StaticDrawUsage = 35044;
  var DynamicDrawUsage = 35048;
  var WebGLCoordinateSystem = 2e3;
  var WebGPUCoordinateSystem = 2001;
  var EventDispatcher = class {
    /**
     * Adds the given event listener to the given event type.
     *
     * @param {string} type - The type of event to listen to.
     * @param {Function} listener - The function that gets called when the event is fired.
     */
    addEventListener(type, listener) {
      if (this._listeners === void 0) this._listeners = {};
      const listeners = this._listeners;
      if (listeners[type] === void 0) {
        listeners[type] = [];
      }
      if (listeners[type].indexOf(listener) === -1) {
        listeners[type].push(listener);
      }
    }
    /**
     * Returns `true` if the given event listener has been added to the given event type.
     *
     * @param {string} type - The type of event.
     * @param {Function} listener - The listener to check.
     * @return {boolean} Whether the given event listener has been added to the given event type.
     */
    hasEventListener(type, listener) {
      const listeners = this._listeners;
      if (listeners === void 0) return false;
      return listeners[type] !== void 0 && listeners[type].indexOf(listener) !== -1;
    }
    /**
     * Removes the given event listener from the given event type.
     *
     * @param {string} type - The type of event.
     * @param {Function} listener - The listener to remove.
     */
    removeEventListener(type, listener) {
      const listeners = this._listeners;
      if (listeners === void 0) return;
      const listenerArray = listeners[type];
      if (listenerArray !== void 0) {
        const index = listenerArray.indexOf(listener);
        if (index !== -1) {
          listenerArray.splice(index, 1);
        }
      }
    }
    /**
     * Dispatches an event object.
     *
     * @param {Object} event - The event that gets fired.
     */
    dispatchEvent(event) {
      const listeners = this._listeners;
      if (listeners === void 0) return;
      const listenerArray = listeners[event.type];
      if (listenerArray !== void 0) {
        event.target = this;
        const array = listenerArray.slice(0);
        for (let i = 0, l = array.length; i < l; i++) {
          array[i].call(this, event);
        }
        event.target = null;
      }
    }
  };
  var _lut = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
  var DEG2RAD = Math.PI / 180;
  var RAD2DEG = 180 / Math.PI;
  function generateUUID() {
    const d0 = Math.random() * 4294967295 | 0;
    const d1 = Math.random() * 4294967295 | 0;
    const d2 = Math.random() * 4294967295 | 0;
    const d3 = Math.random() * 4294967295 | 0;
    const uuid = _lut[d0 & 255] + _lut[d0 >> 8 & 255] + _lut[d0 >> 16 & 255] + _lut[d0 >> 24 & 255] + "-" + _lut[d1 & 255] + _lut[d1 >> 8 & 255] + "-" + _lut[d1 >> 16 & 15 | 64] + _lut[d1 >> 24 & 255] + "-" + _lut[d2 & 63 | 128] + _lut[d2 >> 8 & 255] + "-" + _lut[d2 >> 16 & 255] + _lut[d2 >> 24 & 255] + _lut[d3 & 255] + _lut[d3 >> 8 & 255] + _lut[d3 >> 16 & 255] + _lut[d3 >> 24 & 255];
    return uuid.toLowerCase();
  }
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }
  function euclideanModulo(n2, m2) {
    return (n2 % m2 + m2) % m2;
  }
  function lerp(x, y, t) {
    return (1 - t) * x + t * y;
  }
  function denormalize(value, array) {
    switch (array.constructor) {
      case Float32Array:
        return value;
      case Uint32Array:
        return value / 4294967295;
      case Uint16Array:
        return value / 65535;
      case Uint8Array:
        return value / 255;
      case Int32Array:
        return Math.max(value / 2147483647, -1);
      case Int16Array:
        return Math.max(value / 32767, -1);
      case Int8Array:
        return Math.max(value / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function normalize(value, array) {
    switch (array.constructor) {
      case Float32Array:
        return value;
      case Uint32Array:
        return Math.round(value * 4294967295);
      case Uint16Array:
        return Math.round(value * 65535);
      case Uint8Array:
        return Math.round(value * 255);
      case Int32Array:
        return Math.round(value * 2147483647);
      case Int16Array:
        return Math.round(value * 32767);
      case Int8Array:
        return Math.round(value * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var Vector2 = class _Vector2 {
    /**
     * Constructs a new 2D vector.
     *
     * @param {number} [x=0] - The x value of this vector.
     * @param {number} [y=0] - The y value of this vector.
     */
    constructor(x = 0, y = 0) {
      _Vector2.prototype.isVector2 = true;
      this.x = x;
      this.y = y;
    }
    /**
     * Alias for {@link Vector2#x}.
     *
     * @type {number}
     */
    get width() {
      return this.x;
    }
    set width(value) {
      this.x = value;
    }
    /**
     * Alias for {@link Vector2#y}.
     *
     * @type {number}
     */
    get height() {
      return this.y;
    }
    set height(value) {
      this.y = value;
    }
    /**
     * Sets the vector components.
     *
     * @param {number} x - The value of the x component.
     * @param {number} y - The value of the y component.
     * @return {Vector2} A reference to this vector.
     */
    set(x, y) {
      this.x = x;
      this.y = y;
      return this;
    }
    /**
     * Sets the vector components to the same value.
     *
     * @param {number} scalar - The value to set for all vector components.
     * @return {Vector2} A reference to this vector.
     */
    setScalar(scalar) {
      this.x = scalar;
      this.y = scalar;
      return this;
    }
    /**
     * Sets the vector's x component to the given value
     *
     * @param {number} x - The value to set.
     * @return {Vector2} A reference to this vector.
     */
    setX(x) {
      this.x = x;
      return this;
    }
    /**
     * Sets the vector's y component to the given value
     *
     * @param {number} y - The value to set.
     * @return {Vector2} A reference to this vector.
     */
    setY(y) {
      this.y = y;
      return this;
    }
    /**
     * Allows to set a vector component with an index.
     *
     * @param {number} index - The component index. `0` equals to x, `1` equals to y.
     * @param {number} value - The value to set.
     * @return {Vector2} A reference to this vector.
     */
    setComponent(index, value) {
      switch (index) {
        case 0:
          this.x = value;
          break;
        case 1:
          this.y = value;
          break;
        default:
          throw new Error("index is out of range: " + index);
      }
      return this;
    }
    /**
     * Returns the value of the vector component which matches the given index.
     *
     * @param {number} index - The component index. `0` equals to x, `1` equals to y.
     * @return {number} A vector component value.
     */
    getComponent(index) {
      switch (index) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + index);
      }
    }
    /**
     * Returns a new vector with copied values from this instance.
     *
     * @return {Vector2} A clone of this instance.
     */
    clone() {
      return new this.constructor(this.x, this.y);
    }
    /**
     * Copies the values of the given vector to this instance.
     *
     * @param {Vector2} v - The vector to copy.
     * @return {Vector2} A reference to this vector.
     */
    copy(v) {
      this.x = v.x;
      this.y = v.y;
      return this;
    }
    /**
     * Adds the given vector to this instance.
     *
     * @param {Vector2} v - The vector to add.
     * @return {Vector2} A reference to this vector.
     */
    add(v) {
      this.x += v.x;
      this.y += v.y;
      return this;
    }
    /**
     * Adds the given scalar value to all components of this instance.
     *
     * @param {number} s - The scalar to add.
     * @return {Vector2} A reference to this vector.
     */
    addScalar(s) {
      this.x += s;
      this.y += s;
      return this;
    }
    /**
     * Adds the given vectors and stores the result in this instance.
     *
     * @param {Vector2} a - The first vector.
     * @param {Vector2} b - The second vector.
     * @return {Vector2} A reference to this vector.
     */
    addVectors(a, b) {
      this.x = a.x + b.x;
      this.y = a.y + b.y;
      return this;
    }
    /**
     * Adds the given vector scaled by the given factor to this instance.
     *
     * @param {Vector2} v - The vector.
     * @param {number} s - The factor that scales `v`.
     * @return {Vector2} A reference to this vector.
     */
    addScaledVector(v, s) {
      this.x += v.x * s;
      this.y += v.y * s;
      return this;
    }
    /**
     * Subtracts the given vector from this instance.
     *
     * @param {Vector2} v - The vector to subtract.
     * @return {Vector2} A reference to this vector.
     */
    sub(v) {
      this.x -= v.x;
      this.y -= v.y;
      return this;
    }
    /**
     * Subtracts the given scalar value from all components of this instance.
     *
     * @param {number} s - The scalar to subtract.
     * @return {Vector2} A reference to this vector.
     */
    subScalar(s) {
      this.x -= s;
      this.y -= s;
      return this;
    }
    /**
     * Subtracts the given vectors and stores the result in this instance.
     *
     * @param {Vector2} a - The first vector.
     * @param {Vector2} b - The second vector.
     * @return {Vector2} A reference to this vector.
     */
    subVectors(a, b) {
      this.x = a.x - b.x;
      this.y = a.y - b.y;
      return this;
    }
    /**
     * Multiplies the given vector with this instance.
     *
     * @param {Vector2} v - The vector to multiply.
     * @return {Vector2} A reference to this vector.
     */
    multiply(v) {
      this.x *= v.x;
      this.y *= v.y;
      return this;
    }
    /**
     * Multiplies the given scalar value with all components of this instance.
     *
     * @param {number} scalar - The scalar to multiply.
     * @return {Vector2} A reference to this vector.
     */
    multiplyScalar(scalar) {
      this.x *= scalar;
      this.y *= scalar;
      return this;
    }
    /**
     * Divides this instance by the given vector.
     *
     * @param {Vector2} v - The vector to divide.
     * @return {Vector2} A reference to this vector.
     */
    divide(v) {
      this.x /= v.x;
      this.y /= v.y;
      return this;
    }
    /**
     * Divides this vector by the given scalar.
     *
     * @param {number} scalar - The scalar to divide.
     * @return {Vector2} A reference to this vector.
     */
    divideScalar(scalar) {
      return this.multiplyScalar(1 / scalar);
    }
    /**
     * Multiplies this vector (with an implicit 1 as the 3rd component) by
     * the given 3x3 matrix.
     *
     * @param {Matrix3} m - The matrix to apply.
     * @return {Vector2} A reference to this vector.
     */
    applyMatrix3(m2) {
      const x = this.x, y = this.y;
      const e = m2.elements;
      this.x = e[0] * x + e[3] * y + e[6];
      this.y = e[1] * x + e[4] * y + e[7];
      return this;
    }
    /**
     * If this vector's x or y value is greater than the given vector's x or y
     * value, replace that value with the corresponding min value.
     *
     * @param {Vector2} v - The vector.
     * @return {Vector2} A reference to this vector.
     */
    min(v) {
      this.x = Math.min(this.x, v.x);
      this.y = Math.min(this.y, v.y);
      return this;
    }
    /**
     * If this vector's x or y value is less than the given vector's x or y
     * value, replace that value with the corresponding max value.
     *
     * @param {Vector2} v - The vector.
     * @return {Vector2} A reference to this vector.
     */
    max(v) {
      this.x = Math.max(this.x, v.x);
      this.y = Math.max(this.y, v.y);
      return this;
    }
    /**
     * If this vector's x or y value is greater than the max vector's x or y
     * value, it is replaced by the corresponding value.
     * If this vector's x or y value is less than the min vector's x or y value,
     * it is replaced by the corresponding value.
     *
     * @param {Vector2} min - The minimum x and y values.
     * @param {Vector2} max - The maximum x and y values in the desired range.
     * @return {Vector2} A reference to this vector.
     */
    clamp(min, max) {
      this.x = clamp(this.x, min.x, max.x);
      this.y = clamp(this.y, min.y, max.y);
      return this;
    }
    /**
     * If this vector's x or y values are greater than the max value, they are
     * replaced by the max value.
     * If this vector's x or y values are less than the min value, they are
     * replaced by the min value.
     *
     * @param {number} minVal - The minimum value the components will be clamped to.
     * @param {number} maxVal - The maximum value the components will be clamped to.
     * @return {Vector2} A reference to this vector.
     */
    clampScalar(minVal, maxVal) {
      this.x = clamp(this.x, minVal, maxVal);
      this.y = clamp(this.y, minVal, maxVal);
      return this;
    }
    /**
     * If this vector's length is greater than the max value, it is replaced by
     * the max value.
     * If this vector's length is less than the min value, it is replaced by the
     * min value.
     *
     * @param {number} min - The minimum value the vector length will be clamped to.
     * @param {number} max - The maximum value the vector length will be clamped to.
     * @return {Vector2} A reference to this vector.
     */
    clampLength(min, max) {
      const length = this.length();
      return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
    }
    /**
     * The components of this vector are rounded down to the nearest integer value.
     *
     * @return {Vector2} A reference to this vector.
     */
    floor() {
      this.x = Math.floor(this.x);
      this.y = Math.floor(this.y);
      return this;
    }
    /**
     * The components of this vector are rounded up to the nearest integer value.
     *
     * @return {Vector2} A reference to this vector.
     */
    ceil() {
      this.x = Math.ceil(this.x);
      this.y = Math.ceil(this.y);
      return this;
    }
    /**
     * The components of this vector are rounded to the nearest integer value
     *
     * @return {Vector2} A reference to this vector.
     */
    round() {
      this.x = Math.round(this.x);
      this.y = Math.round(this.y);
      return this;
    }
    /**
     * The components of this vector are rounded towards zero (up if negative,
     * down if positive) to an integer value.
     *
     * @return {Vector2} A reference to this vector.
     */
    roundToZero() {
      this.x = Math.trunc(this.x);
      this.y = Math.trunc(this.y);
      return this;
    }
    /**
     * Inverts this vector - i.e. sets x = -x and y = -y.
     *
     * @return {Vector2} A reference to this vector.
     */
    negate() {
      this.x = -this.x;
      this.y = -this.y;
      return this;
    }
    /**
     * Calculates the dot product of the given vector with this instance.
     *
     * @param {Vector2} v - The vector to compute the dot product with.
     * @return {number} The result of the dot product.
     */
    dot(v) {
      return this.x * v.x + this.y * v.y;
    }
    /**
     * Calculates the cross product of the given vector with this instance.
     *
     * @param {Vector2} v - The vector to compute the cross product with.
     * @return {number} The result of the cross product.
     */
    cross(v) {
      return this.x * v.y - this.y * v.x;
    }
    /**
     * Computes the square of the Euclidean length (straight-line length) from
     * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
     * compare the length squared instead as it is slightly more efficient to calculate.
     *
     * @return {number} The square length of this vector.
     */
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    /**
     * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
     *
     * @return {number} The length of this vector.
     */
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    /**
     * Computes the Manhattan length of this vector.
     *
     * @return {number} The length of this vector.
     */
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    /**
     * Converts this vector to a unit vector - that is, sets it equal to a vector
     * with the same direction as this one, but with a vector length of `1`.
     *
     * @return {Vector2} A reference to this vector.
     */
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    /**
     * Computes the angle in radians of this vector with respect to the positive x-axis.
     *
     * @return {number} The angle in radians.
     */
    angle() {
      const angle = Math.atan2(-this.y, -this.x) + Math.PI;
      return angle;
    }
    /**
     * Returns the angle between the given vector and this instance in radians.
     *
     * @param {Vector2} v - The vector to compute the angle with.
     * @return {number} The angle in radians.
     */
    angleTo(v) {
      const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
      if (denominator === 0) return Math.PI / 2;
      const theta = this.dot(v) / denominator;
      return Math.acos(clamp(theta, -1, 1));
    }
    /**
     * Computes the distance from the given vector to this instance.
     *
     * @param {Vector2} v - The vector to compute the distance to.
     * @return {number} The distance.
     */
    distanceTo(v) {
      return Math.sqrt(this.distanceToSquared(v));
    }
    /**
     * Computes the squared distance from the given vector to this instance.
     * If you are just comparing the distance with another distance, you should compare
     * the distance squared instead as it is slightly more efficient to calculate.
     *
     * @param {Vector2} v - The vector to compute the squared distance to.
     * @return {number} The squared distance.
     */
    distanceToSquared(v) {
      const dx = this.x - v.x, dy = this.y - v.y;
      return dx * dx + dy * dy;
    }
    /**
     * Computes the Manhattan distance from the given vector to this instance.
     *
     * @param {Vector2} v - The vector to compute the Manhattan distance to.
     * @return {number} The Manhattan distance.
     */
    manhattanDistanceTo(v) {
      return Math.abs(this.x - v.x) + Math.abs(this.y - v.y);
    }
    /**
     * Sets this vector to a vector with the same direction as this one, but
     * with the specified length.
     *
     * @param {number} length - The new length of this vector.
     * @return {Vector2} A reference to this vector.
     */
    setLength(length) {
      return this.normalize().multiplyScalar(length);
    }
    /**
     * Linearly interpolates between the given vector and this instance, where
     * alpha is the percent distance along the line - alpha = 0 will be this
     * vector, and alpha = 1 will be the given one.
     *
     * @param {Vector2} v - The vector to interpolate towards.
     * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
     * @return {Vector2} A reference to this vector.
     */
    lerp(v, alpha) {
      this.x += (v.x - this.x) * alpha;
      this.y += (v.y - this.y) * alpha;
      return this;
    }
    /**
     * Linearly interpolates between the given vectors, where alpha is the percent
     * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
     * be the second one. The result is stored in this instance.
     *
     * @param {Vector2} v1 - The first vector.
     * @param {Vector2} v2 - The second vector.
     * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
     * @return {Vector2} A reference to this vector.
     */
    lerpVectors(v1, v2, alpha) {
      this.x = v1.x + (v2.x - v1.x) * alpha;
      this.y = v1.y + (v2.y - v1.y) * alpha;
      return this;
    }
    /**
     * Returns `true` if this vector is equal with the given one.
     *
     * @param {Vector2} v - The vector to test for equality.
     * @return {boolean} Whether this vector is equal with the given one.
     */
    equals(v) {
      return v.x === this.x && v.y === this.y;
    }
    /**
     * Sets this vector's x value to be `array[ offset ]` and y
     * value to be `array[ offset + 1 ]`.
     *
     * @param {Array<number>} array - An array holding the vector component values.
     * @param {number} [offset=0] - The offset into the array.
     * @return {Vector2} A reference to this vector.
     */
    fromArray(array, offset = 0) {
      this.x = array[offset];
      this.y = array[offset + 1];
      return this;
    }
    /**
     * Writes the components of this vector to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the vector components.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The vector components.
     */
    toArray(array = [], offset = 0) {
      array[offset] = this.x;
      array[offset + 1] = this.y;
      return array;
    }
    /**
     * Sets the components of this vector from the given buffer attribute.
     *
     * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
     * @param {number} index - The index into the attribute.
     * @return {Vector2} A reference to this vector.
     */
    fromBufferAttribute(attribute, index) {
      this.x = attribute.getX(index);
      this.y = attribute.getY(index);
      return this;
    }
    /**
     * Rotates this vector around the given center by the given angle.
     *
     * @param {Vector2} center - The point around which to rotate.
     * @param {number} angle - The angle to rotate, in radians.
     * @return {Vector2} A reference to this vector.
     */
    rotateAround(center, angle) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const x = this.x - center.x;
      const y = this.y - center.y;
      this.x = x * c - y * s + center.x;
      this.y = x * s + y * c + center.y;
      return this;
    }
    /**
     * Sets each component of this vector to a pseudo-random value between `0` and
     * `1`, excluding `1`.
     *
     * @return {Vector2} A reference to this vector.
     */
    random() {
      this.x = Math.random();
      this.y = Math.random();
      return this;
    }
    *[Symbol.iterator]() {
      yield this.x;
      yield this.y;
    }
  };
  var Quaternion = class {
    /**
     * Constructs a new quaternion.
     *
     * @param {number} [x=0] - The x value of this quaternion.
     * @param {number} [y=0] - The y value of this quaternion.
     * @param {number} [z=0] - The z value of this quaternion.
     * @param {number} [w=1] - The w value of this quaternion.
     */
    constructor(x = 0, y = 0, z = 0, w2 = 1) {
      this.isQuaternion = true;
      this._x = x;
      this._y = y;
      this._z = z;
      this._w = w2;
    }
    /**
     * Interpolates between two quaternions via SLERP. This implementation assumes the
     * quaternion data are managed  in flat arrays.
     *
     * @param {Array<number>} dst - The destination array.
     * @param {number} dstOffset - An offset into the destination array.
     * @param {Array<number>} src0 - The source array of the first quaternion.
     * @param {number} srcOffset0 - An offset into the first source array.
     * @param {Array<number>} src1 -  The source array of the second quaternion.
     * @param {number} srcOffset1 - An offset into the second source array.
     * @param {number} t - The interpolation factor in the range `[0,1]`.
     * @see {@link Quaternion#slerp}
     */
    static slerpFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1, t) {
      let x0 = src0[srcOffset0 + 0], y0 = src0[srcOffset0 + 1], z0 = src0[srcOffset0 + 2], w0 = src0[srcOffset0 + 3];
      const x1 = src1[srcOffset1 + 0], y1 = src1[srcOffset1 + 1], z1 = src1[srcOffset1 + 2], w1 = src1[srcOffset1 + 3];
      if (t === 0) {
        dst[dstOffset + 0] = x0;
        dst[dstOffset + 1] = y0;
        dst[dstOffset + 2] = z0;
        dst[dstOffset + 3] = w0;
        return;
      }
      if (t === 1) {
        dst[dstOffset + 0] = x1;
        dst[dstOffset + 1] = y1;
        dst[dstOffset + 2] = z1;
        dst[dstOffset + 3] = w1;
        return;
      }
      if (w0 !== w1 || x0 !== x1 || y0 !== y1 || z0 !== z1) {
        let s = 1 - t;
        const cos = x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1, dir = cos >= 0 ? 1 : -1, sqrSin = 1 - cos * cos;
        if (sqrSin > Number.EPSILON) {
          const sin = Math.sqrt(sqrSin), len = Math.atan2(sin, cos * dir);
          s = Math.sin(s * len) / sin;
          t = Math.sin(t * len) / sin;
        }
        const tDir = t * dir;
        x0 = x0 * s + x1 * tDir;
        y0 = y0 * s + y1 * tDir;
        z0 = z0 * s + z1 * tDir;
        w0 = w0 * s + w1 * tDir;
        if (s === 1 - t) {
          const f = 1 / Math.sqrt(x0 * x0 + y0 * y0 + z0 * z0 + w0 * w0);
          x0 *= f;
          y0 *= f;
          z0 *= f;
          w0 *= f;
        }
      }
      dst[dstOffset] = x0;
      dst[dstOffset + 1] = y0;
      dst[dstOffset + 2] = z0;
      dst[dstOffset + 3] = w0;
    }
    /**
     * Multiplies two quaternions. This implementation assumes the quaternion data are managed
     * in flat arrays.
     *
     * @param {Array<number>} dst - The destination array.
     * @param {number} dstOffset - An offset into the destination array.
     * @param {Array<number>} src0 - The source array of the first quaternion.
     * @param {number} srcOffset0 - An offset into the first source array.
     * @param {Array<number>} src1 -  The source array of the second quaternion.
     * @param {number} srcOffset1 - An offset into the second source array.
     * @return {Array<number>} The destination array.
     * @see {@link Quaternion#multiplyQuaternions}.
     */
    static multiplyQuaternionsFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1) {
      const x0 = src0[srcOffset0];
      const y0 = src0[srcOffset0 + 1];
      const z0 = src0[srcOffset0 + 2];
      const w0 = src0[srcOffset0 + 3];
      const x1 = src1[srcOffset1];
      const y1 = src1[srcOffset1 + 1];
      const z1 = src1[srcOffset1 + 2];
      const w1 = src1[srcOffset1 + 3];
      dst[dstOffset] = x0 * w1 + w0 * x1 + y0 * z1 - z0 * y1;
      dst[dstOffset + 1] = y0 * w1 + w0 * y1 + z0 * x1 - x0 * z1;
      dst[dstOffset + 2] = z0 * w1 + w0 * z1 + x0 * y1 - y0 * x1;
      dst[dstOffset + 3] = w0 * w1 - x0 * x1 - y0 * y1 - z0 * z1;
      return dst;
    }
    /**
     * The x value of this quaternion.
     *
     * @type {number}
     * @default 0
     */
    get x() {
      return this._x;
    }
    set x(value) {
      this._x = value;
      this._onChangeCallback();
    }
    /**
     * The y value of this quaternion.
     *
     * @type {number}
     * @default 0
     */
    get y() {
      return this._y;
    }
    set y(value) {
      this._y = value;
      this._onChangeCallback();
    }
    /**
     * The z value of this quaternion.
     *
     * @type {number}
     * @default 0
     */
    get z() {
      return this._z;
    }
    set z(value) {
      this._z = value;
      this._onChangeCallback();
    }
    /**
     * The w value of this quaternion.
     *
     * @type {number}
     * @default 1
     */
    get w() {
      return this._w;
    }
    set w(value) {
      this._w = value;
      this._onChangeCallback();
    }
    /**
     * Sets the quaternion components.
     *
     * @param {number} x - The x value of this quaternion.
     * @param {number} y - The y value of this quaternion.
     * @param {number} z - The z value of this quaternion.
     * @param {number} w - The w value of this quaternion.
     * @return {Quaternion} A reference to this quaternion.
     */
    set(x, y, z, w2) {
      this._x = x;
      this._y = y;
      this._z = z;
      this._w = w2;
      this._onChangeCallback();
      return this;
    }
    /**
     * Returns a new quaternion with copied values from this instance.
     *
     * @return {Quaternion} A clone of this instance.
     */
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    /**
     * Copies the values of the given quaternion to this instance.
     *
     * @param {Quaternion} quaternion - The quaternion to copy.
     * @return {Quaternion} A reference to this quaternion.
     */
    copy(quaternion) {
      this._x = quaternion.x;
      this._y = quaternion.y;
      this._z = quaternion.z;
      this._w = quaternion.w;
      this._onChangeCallback();
      return this;
    }
    /**
     * Sets this quaternion from the rotation specified by the given
     * Euler angles.
     *
     * @param {Euler} euler - The Euler angles.
     * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
     * @return {Quaternion} A reference to this quaternion.
     */
    setFromEuler(euler, update = true) {
      const x = euler._x, y = euler._y, z = euler._z, order = euler._order;
      const cos = Math.cos;
      const sin = Math.sin;
      const c1 = cos(x / 2);
      const c2 = cos(y / 2);
      const c3 = cos(z / 2);
      const s1 = sin(x / 2);
      const s2 = sin(y / 2);
      const s3 = sin(z / 2);
      switch (order) {
        case "XYZ":
          this._x = s1 * c2 * c3 + c1 * s2 * s3;
          this._y = c1 * s2 * c3 - s1 * c2 * s3;
          this._z = c1 * c2 * s3 + s1 * s2 * c3;
          this._w = c1 * c2 * c3 - s1 * s2 * s3;
          break;
        case "YXZ":
          this._x = s1 * c2 * c3 + c1 * s2 * s3;
          this._y = c1 * s2 * c3 - s1 * c2 * s3;
          this._z = c1 * c2 * s3 - s1 * s2 * c3;
          this._w = c1 * c2 * c3 + s1 * s2 * s3;
          break;
        case "ZXY":
          this._x = s1 * c2 * c3 - c1 * s2 * s3;
          this._y = c1 * s2 * c3 + s1 * c2 * s3;
          this._z = c1 * c2 * s3 + s1 * s2 * c3;
          this._w = c1 * c2 * c3 - s1 * s2 * s3;
          break;
        case "ZYX":
          this._x = s1 * c2 * c3 - c1 * s2 * s3;
          this._y = c1 * s2 * c3 + s1 * c2 * s3;
          this._z = c1 * c2 * s3 - s1 * s2 * c3;
          this._w = c1 * c2 * c3 + s1 * s2 * s3;
          break;
        case "YZX":
          this._x = s1 * c2 * c3 + c1 * s2 * s3;
          this._y = c1 * s2 * c3 + s1 * c2 * s3;
          this._z = c1 * c2 * s3 - s1 * s2 * c3;
          this._w = c1 * c2 * c3 - s1 * s2 * s3;
          break;
        case "XZY":
          this._x = s1 * c2 * c3 - c1 * s2 * s3;
          this._y = c1 * s2 * c3 - s1 * c2 * s3;
          this._z = c1 * c2 * s3 + s1 * s2 * c3;
          this._w = c1 * c2 * c3 + s1 * s2 * s3;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + order);
      }
      if (update === true) this._onChangeCallback();
      return this;
    }
    /**
     * Sets this quaternion from the given axis and angle.
     *
     * @param {Vector3} axis - The normalized axis.
     * @param {number} angle - The angle in radians.
     * @return {Quaternion} A reference to this quaternion.
     */
    setFromAxisAngle(axis, angle) {
      const halfAngle = angle / 2, s = Math.sin(halfAngle);
      this._x = axis.x * s;
      this._y = axis.y * s;
      this._z = axis.z * s;
      this._w = Math.cos(halfAngle);
      this._onChangeCallback();
      return this;
    }
    /**
     * Sets this quaternion from the given rotation matrix.
     *
     * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
     * @return {Quaternion} A reference to this quaternion.
     */
    setFromRotationMatrix(m2) {
      const te = m2.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10], trace = m11 + m22 + m33;
      if (trace > 0) {
        const s = 0.5 / Math.sqrt(trace + 1);
        this._w = 0.25 / s;
        this._x = (m32 - m23) * s;
        this._y = (m13 - m31) * s;
        this._z = (m21 - m12) * s;
      } else if (m11 > m22 && m11 > m33) {
        const s = 2 * Math.sqrt(1 + m11 - m22 - m33);
        this._w = (m32 - m23) / s;
        this._x = 0.25 * s;
        this._y = (m12 + m21) / s;
        this._z = (m13 + m31) / s;
      } else if (m22 > m33) {
        const s = 2 * Math.sqrt(1 + m22 - m11 - m33);
        this._w = (m13 - m31) / s;
        this._x = (m12 + m21) / s;
        this._y = 0.25 * s;
        this._z = (m23 + m32) / s;
      } else {
        const s = 2 * Math.sqrt(1 + m33 - m11 - m22);
        this._w = (m21 - m12) / s;
        this._x = (m13 + m31) / s;
        this._y = (m23 + m32) / s;
        this._z = 0.25 * s;
      }
      this._onChangeCallback();
      return this;
    }
    /**
     * Sets this quaternion to the rotation required to rotate the direction vector
     * `vFrom` to the direction vector `vTo`.
     *
     * @param {Vector3} vFrom - The first (normalized) direction vector.
     * @param {Vector3} vTo - The second (normalized) direction vector.
     * @return {Quaternion} A reference to this quaternion.
     */
    setFromUnitVectors(vFrom, vTo) {
      let r = vFrom.dot(vTo) + 1;
      if (r < 1e-8) {
        r = 0;
        if (Math.abs(vFrom.x) > Math.abs(vFrom.z)) {
          this._x = -vFrom.y;
          this._y = vFrom.x;
          this._z = 0;
          this._w = r;
        } else {
          this._x = 0;
          this._y = -vFrom.z;
          this._z = vFrom.y;
          this._w = r;
        }
      } else {
        this._x = vFrom.y * vTo.z - vFrom.z * vTo.y;
        this._y = vFrom.z * vTo.x - vFrom.x * vTo.z;
        this._z = vFrom.x * vTo.y - vFrom.y * vTo.x;
        this._w = r;
      }
      return this.normalize();
    }
    /**
     * Returns the angle between this quaternion and the given one in radians.
     *
     * @param {Quaternion} q - The quaternion to compute the angle with.
     * @return {number} The angle in radians.
     */
    angleTo(q) {
      return 2 * Math.acos(Math.abs(clamp(this.dot(q), -1, 1)));
    }
    /**
     * Rotates this quaternion by a given angular step to the given quaternion.
     * The method ensures that the final quaternion will not overshoot `q`.
     *
     * @param {Quaternion} q - The target quaternion.
     * @param {number} step - The angular step in radians.
     * @return {Quaternion} A reference to this quaternion.
     */
    rotateTowards(q, step) {
      const angle = this.angleTo(q);
      if (angle === 0) return this;
      const t = Math.min(1, step / angle);
      this.slerp(q, t);
      return this;
    }
    /**
     * Sets this quaternion to the identity quaternion; that is, to the
     * quaternion that represents "no rotation".
     *
     * @return {Quaternion} A reference to this quaternion.
     */
    identity() {
      return this.set(0, 0, 0, 1);
    }
    /**
     * Inverts this quaternion via {@link Quaternion#conjugate}. The
     * quaternion is assumed to have unit length.
     *
     * @return {Quaternion} A reference to this quaternion.
     */
    invert() {
      return this.conjugate();
    }
    /**
     * Returns the rotational conjugate of this quaternion. The conjugate of a
     * quaternion represents the same rotation in the opposite direction about
     * the rotational axis.
     *
     * @return {Quaternion} A reference to this quaternion.
     */
    conjugate() {
      this._x *= -1;
      this._y *= -1;
      this._z *= -1;
      this._onChangeCallback();
      return this;
    }
    /**
     * Calculates the dot product of this quaternion and the given one.
     *
     * @param {Quaternion} v - The quaternion to compute the dot product with.
     * @return {number} The result of the dot product.
     */
    dot(v) {
      return this._x * v._x + this._y * v._y + this._z * v._z + this._w * v._w;
    }
    /**
     * Computes the squared Euclidean length (straight-line length) of this quaternion,
     * considered as a 4 dimensional vector. This can be useful if you are comparing the
     * lengths of two quaternions, as this is a slightly more efficient calculation than
     * {@link Quaternion#length}.
     *
     * @return {number} The squared Euclidean length.
     */
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    /**
     * Computes the Euclidean length (straight-line length) of this quaternion,
     * considered as a 4 dimensional vector.
     *
     * @return {number} The Euclidean length.
     */
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    /**
     * Normalizes this quaternion - that is, calculated the quaternion that performs
     * the same rotation as this one, but has a length equal to `1`.
     *
     * @return {Quaternion} A reference to this quaternion.
     */
    normalize() {
      let l = this.length();
      if (l === 0) {
        this._x = 0;
        this._y = 0;
        this._z = 0;
        this._w = 1;
      } else {
        l = 1 / l;
        this._x = this._x * l;
        this._y = this._y * l;
        this._z = this._z * l;
        this._w = this._w * l;
      }
      this._onChangeCallback();
      return this;
    }
    /**
     * Multiplies this quaternion by the given one.
     *
     * @param {Quaternion} q - The quaternion.
     * @return {Quaternion} A reference to this quaternion.
     */
    multiply(q) {
      return this.multiplyQuaternions(this, q);
    }
    /**
     * Pre-multiplies this quaternion by the given one.
     *
     * @param {Quaternion} q - The quaternion.
     * @return {Quaternion} A reference to this quaternion.
     */
    premultiply(q) {
      return this.multiplyQuaternions(q, this);
    }
    /**
     * Multiplies the given quaternions and stores the result in this instance.
     *
     * @param {Quaternion} a - The first quaternion.
     * @param {Quaternion} b - The second quaternion.
     * @return {Quaternion} A reference to this quaternion.
     */
    multiplyQuaternions(a, b) {
      const qax = a._x, qay = a._y, qaz = a._z, qaw = a._w;
      const qbx = b._x, qby = b._y, qbz = b._z, qbw = b._w;
      this._x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
      this._y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
      this._z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
      this._w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
      this._onChangeCallback();
      return this;
    }
    /**
     * Performs a spherical linear interpolation between quaternions.
     *
     * @param {Quaternion} qb - The target quaternion.
     * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
     * @return {Quaternion} A reference to this quaternion.
     */
    slerp(qb, t) {
      if (t === 0) return this;
      if (t === 1) return this.copy(qb);
      const x = this._x, y = this._y, z = this._z, w2 = this._w;
      let cosHalfTheta = w2 * qb._w + x * qb._x + y * qb._y + z * qb._z;
      if (cosHalfTheta < 0) {
        this._w = -qb._w;
        this._x = -qb._x;
        this._y = -qb._y;
        this._z = -qb._z;
        cosHalfTheta = -cosHalfTheta;
      } else {
        this.copy(qb);
      }
      if (cosHalfTheta >= 1) {
        this._w = w2;
        this._x = x;
        this._y = y;
        this._z = z;
        return this;
      }
      const sqrSinHalfTheta = 1 - cosHalfTheta * cosHalfTheta;
      if (sqrSinHalfTheta <= Number.EPSILON) {
        const s = 1 - t;
        this._w = s * w2 + t * this._w;
        this._x = s * x + t * this._x;
        this._y = s * y + t * this._y;
        this._z = s * z + t * this._z;
        this.normalize();
        return this;
      }
      const sinHalfTheta = Math.sqrt(sqrSinHalfTheta);
      const halfTheta = Math.atan2(sinHalfTheta, cosHalfTheta);
      const ratioA = Math.sin((1 - t) * halfTheta) / sinHalfTheta, ratioB = Math.sin(t * halfTheta) / sinHalfTheta;
      this._w = w2 * ratioA + this._w * ratioB;
      this._x = x * ratioA + this._x * ratioB;
      this._y = y * ratioA + this._y * ratioB;
      this._z = z * ratioA + this._z * ratioB;
      this._onChangeCallback();
      return this;
    }
    /**
     * Performs a spherical linear interpolation between the given quaternions
     * and stores the result in this quaternion.
     *
     * @param {Quaternion} qa - The source quaternion.
     * @param {Quaternion} qb - The target quaternion.
     * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
     * @return {Quaternion} A reference to this quaternion.
     */
    slerpQuaternions(qa, qb, t) {
      return this.copy(qa).slerp(qb, t);
    }
    /**
     * Sets this quaternion to a uniformly random, normalized quaternion.
     *
     * @return {Quaternion} A reference to this quaternion.
     */
    random() {
      const theta1 = 2 * Math.PI * Math.random();
      const theta2 = 2 * Math.PI * Math.random();
      const x0 = Math.random();
      const r1 = Math.sqrt(1 - x0);
      const r2 = Math.sqrt(x0);
      return this.set(
        r1 * Math.sin(theta1),
        r1 * Math.cos(theta1),
        r2 * Math.sin(theta2),
        r2 * Math.cos(theta2)
      );
    }
    /**
     * Returns `true` if this quaternion is equal with the given one.
     *
     * @param {Quaternion} quaternion - The quaternion to test for equality.
     * @return {boolean} Whether this quaternion is equal with the given one.
     */
    equals(quaternion) {
      return quaternion._x === this._x && quaternion._y === this._y && quaternion._z === this._z && quaternion._w === this._w;
    }
    /**
     * Sets this quaternion's components from the given array.
     *
     * @param {Array<number>} array - An array holding the quaternion component values.
     * @param {number} [offset=0] - The offset into the array.
     * @return {Quaternion} A reference to this quaternion.
     */
    fromArray(array, offset = 0) {
      this._x = array[offset];
      this._y = array[offset + 1];
      this._z = array[offset + 2];
      this._w = array[offset + 3];
      this._onChangeCallback();
      return this;
    }
    /**
     * Writes the components of this quaternion to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The quaternion components.
     */
    toArray(array = [], offset = 0) {
      array[offset] = this._x;
      array[offset + 1] = this._y;
      array[offset + 2] = this._z;
      array[offset + 3] = this._w;
      return array;
    }
    /**
     * Sets the components of this quaternion from the given buffer attribute.
     *
     * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
     * @param {number} index - The index into the attribute.
     * @return {Quaternion} A reference to this quaternion.
     */
    fromBufferAttribute(attribute, index) {
      this._x = attribute.getX(index);
      this._y = attribute.getY(index);
      this._z = attribute.getZ(index);
      this._w = attribute.getW(index);
      this._onChangeCallback();
      return this;
    }
    /**
     * This methods defines the serialization result of this class. Returns the
     * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
     *
     * @return {Array<number>} The serialized quaternion.
     */
    toJSON() {
      return this.toArray();
    }
    _onChange(callback) {
      this._onChangeCallback = callback;
      return this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x;
      yield this._y;
      yield this._z;
      yield this._w;
    }
  };
  var Vector3 = class _Vector3 {
    /**
     * Constructs a new 3D vector.
     *
     * @param {number} [x=0] - The x value of this vector.
     * @param {number} [y=0] - The y value of this vector.
     * @param {number} [z=0] - The z value of this vector.
     */
    constructor(x = 0, y = 0, z = 0) {
      _Vector3.prototype.isVector3 = true;
      this.x = x;
      this.y = y;
      this.z = z;
    }
    /**
     * Sets the vector components.
     *
     * @param {number} x - The value of the x component.
     * @param {number} y - The value of the y component.
     * @param {number} z - The value of the z component.
     * @return {Vector3} A reference to this vector.
     */
    set(x, y, z) {
      if (z === void 0) z = this.z;
      this.x = x;
      this.y = y;
      this.z = z;
      return this;
    }
    /**
     * Sets the vector components to the same value.
     *
     * @param {number} scalar - The value to set for all vector components.
     * @return {Vector3} A reference to this vector.
     */
    setScalar(scalar) {
      this.x = scalar;
      this.y = scalar;
      this.z = scalar;
      return this;
    }
    /**
     * Sets the vector's x component to the given value
     *
     * @param {number} x - The value to set.
     * @return {Vector3} A reference to this vector.
     */
    setX(x) {
      this.x = x;
      return this;
    }
    /**
     * Sets the vector's y component to the given value
     *
     * @param {number} y - The value to set.
     * @return {Vector3} A reference to this vector.
     */
    setY(y) {
      this.y = y;
      return this;
    }
    /**
     * Sets the vector's z component to the given value
     *
     * @param {number} z - The value to set.
     * @return {Vector3} A reference to this vector.
     */
    setZ(z) {
      this.z = z;
      return this;
    }
    /**
     * Allows to set a vector component with an index.
     *
     * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
     * @param {number} value - The value to set.
     * @return {Vector3} A reference to this vector.
     */
    setComponent(index, value) {
      switch (index) {
        case 0:
          this.x = value;
          break;
        case 1:
          this.y = value;
          break;
        case 2:
          this.z = value;
          break;
        default:
          throw new Error("index is out of range: " + index);
      }
      return this;
    }
    /**
     * Returns the value of the vector component which matches the given index.
     *
     * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
     * @return {number} A vector component value.
     */
    getComponent(index) {
      switch (index) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + index);
      }
    }
    /**
     * Returns a new vector with copied values from this instance.
     *
     * @return {Vector3} A clone of this instance.
     */
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    /**
     * Copies the values of the given vector to this instance.
     *
     * @param {Vector3} v - The vector to copy.
     * @return {Vector3} A reference to this vector.
     */
    copy(v) {
      this.x = v.x;
      this.y = v.y;
      this.z = v.z;
      return this;
    }
    /**
     * Adds the given vector to this instance.
     *
     * @param {Vector3} v - The vector to add.
     * @return {Vector3} A reference to this vector.
     */
    add(v) {
      this.x += v.x;
      this.y += v.y;
      this.z += v.z;
      return this;
    }
    /**
     * Adds the given scalar value to all components of this instance.
     *
     * @param {number} s - The scalar to add.
     * @return {Vector3} A reference to this vector.
     */
    addScalar(s) {
      this.x += s;
      this.y += s;
      this.z += s;
      return this;
    }
    /**
     * Adds the given vectors and stores the result in this instance.
     *
     * @param {Vector3} a - The first vector.
     * @param {Vector3} b - The second vector.
     * @return {Vector3} A reference to this vector.
     */
    addVectors(a, b) {
      this.x = a.x + b.x;
      this.y = a.y + b.y;
      this.z = a.z + b.z;
      return this;
    }
    /**
     * Adds the given vector scaled by the given factor to this instance.
     *
     * @param {Vector3|Vector4} v - The vector.
     * @param {number} s - The factor that scales `v`.
     * @return {Vector3} A reference to this vector.
     */
    addScaledVector(v, s) {
      this.x += v.x * s;
      this.y += v.y * s;
      this.z += v.z * s;
      return this;
    }
    /**
     * Subtracts the given vector from this instance.
     *
     * @param {Vector3} v - The vector to subtract.
     * @return {Vector3} A reference to this vector.
     */
    sub(v) {
      this.x -= v.x;
      this.y -= v.y;
      this.z -= v.z;
      return this;
    }
    /**
     * Subtracts the given scalar value from all components of this instance.
     *
     * @param {number} s - The scalar to subtract.
     * @return {Vector3} A reference to this vector.
     */
    subScalar(s) {
      this.x -= s;
      this.y -= s;
      this.z -= s;
      return this;
    }
    /**
     * Subtracts the given vectors and stores the result in this instance.
     *
     * @param {Vector3} a - The first vector.
     * @param {Vector3} b - The second vector.
     * @return {Vector3} A reference to this vector.
     */
    subVectors(a, b) {
      this.x = a.x - b.x;
      this.y = a.y - b.y;
      this.z = a.z - b.z;
      return this;
    }
    /**
     * Multiplies the given vector with this instance.
     *
     * @param {Vector3} v - The vector to multiply.
     * @return {Vector3} A reference to this vector.
     */
    multiply(v) {
      this.x *= v.x;
      this.y *= v.y;
      this.z *= v.z;
      return this;
    }
    /**
     * Multiplies the given scalar value with all components of this instance.
     *
     * @param {number} scalar - The scalar to multiply.
     * @return {Vector3} A reference to this vector.
     */
    multiplyScalar(scalar) {
      this.x *= scalar;
      this.y *= scalar;
      this.z *= scalar;
      return this;
    }
    /**
     * Multiplies the given vectors and stores the result in this instance.
     *
     * @param {Vector3} a - The first vector.
     * @param {Vector3} b - The second vector.
     * @return {Vector3} A reference to this vector.
     */
    multiplyVectors(a, b) {
      this.x = a.x * b.x;
      this.y = a.y * b.y;
      this.z = a.z * b.z;
      return this;
    }
    /**
     * Applies the given Euler rotation to this vector.
     *
     * @param {Euler} euler - The Euler angles.
     * @return {Vector3} A reference to this vector.
     */
    applyEuler(euler) {
      return this.applyQuaternion(_quaternion$4.setFromEuler(euler));
    }
    /**
     * Applies a rotation specified by an axis and an angle to this vector.
     *
     * @param {Vector3} axis - A normalized vector representing the rotation axis.
     * @param {number} angle - The angle in radians.
     * @return {Vector3} A reference to this vector.
     */
    applyAxisAngle(axis, angle) {
      return this.applyQuaternion(_quaternion$4.setFromAxisAngle(axis, angle));
    }
    /**
     * Multiplies this vector with the given 3x3 matrix.
     *
     * @param {Matrix3} m - The 3x3 matrix.
     * @return {Vector3} A reference to this vector.
     */
    applyMatrix3(m2) {
      const x = this.x, y = this.y, z = this.z;
      const e = m2.elements;
      this.x = e[0] * x + e[3] * y + e[6] * z;
      this.y = e[1] * x + e[4] * y + e[7] * z;
      this.z = e[2] * x + e[5] * y + e[8] * z;
      return this;
    }
    /**
     * Multiplies this vector by the given normal matrix and normalizes
     * the result.
     *
     * @param {Matrix3} m - The normal matrix.
     * @return {Vector3} A reference to this vector.
     */
    applyNormalMatrix(m2) {
      return this.applyMatrix3(m2).normalize();
    }
    /**
     * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
     * divides by perspective.
     *
     * @param {Matrix4} m - The matrix to apply.
     * @return {Vector3} A reference to this vector.
     */
    applyMatrix4(m2) {
      const x = this.x, y = this.y, z = this.z;
      const e = m2.elements;
      const w2 = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
      this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w2;
      this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w2;
      this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w2;
      return this;
    }
    /**
     * Applies the given Quaternion to this vector.
     *
     * @param {Quaternion} q - The Quaternion.
     * @return {Vector3} A reference to this vector.
     */
    applyQuaternion(q) {
      const vx = this.x, vy = this.y, vz = this.z;
      const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
      const tx = 2 * (qy * vz - qz * vy);
      const ty = 2 * (qz * vx - qx * vz);
      const tz = 2 * (qx * vy - qy * vx);
      this.x = vx + qw * tx + qy * tz - qz * ty;
      this.y = vy + qw * ty + qz * tx - qx * tz;
      this.z = vz + qw * tz + qx * ty - qy * tx;
      return this;
    }
    /**
     * Projects this vector from world space into the camera's normalized
     * device coordinate (NDC) space.
     *
     * @param {Camera} camera - The camera.
     * @return {Vector3} A reference to this vector.
     */
    project(camera) {
      return this.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    }
    /**
     * Unprojects this vector from the camera's normalized device coordinate (NDC)
     * space into world space.
     *
     * @param {Camera} camera - The camera.
     * @return {Vector3} A reference to this vector.
     */
    unproject(camera) {
      return this.applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);
    }
    /**
     * Transforms the direction of this vector by a matrix (the upper left 3 x 3
     * subset of the given 4x4 matrix and then normalizes the result.
     *
     * @param {Matrix4} m - The matrix.
     * @return {Vector3} A reference to this vector.
     */
    transformDirection(m2) {
      const x = this.x, y = this.y, z = this.z;
      const e = m2.elements;
      this.x = e[0] * x + e[4] * y + e[8] * z;
      this.y = e[1] * x + e[5] * y + e[9] * z;
      this.z = e[2] * x + e[6] * y + e[10] * z;
      return this.normalize();
    }
    /**
     * Divides this instance by the given vector.
     *
     * @param {Vector3} v - The vector to divide.
     * @return {Vector3} A reference to this vector.
     */
    divide(v) {
      this.x /= v.x;
      this.y /= v.y;
      this.z /= v.z;
      return this;
    }
    /**
     * Divides this vector by the given scalar.
     *
     * @param {number} scalar - The scalar to divide.
     * @return {Vector3} A reference to this vector.
     */
    divideScalar(scalar) {
      return this.multiplyScalar(1 / scalar);
    }
    /**
     * If this vector's x, y or z value is greater than the given vector's x, y or z
     * value, replace that value with the corresponding min value.
     *
     * @param {Vector3} v - The vector.
     * @return {Vector3} A reference to this vector.
     */
    min(v) {
      this.x = Math.min(this.x, v.x);
      this.y = Math.min(this.y, v.y);
      this.z = Math.min(this.z, v.z);
      return this;
    }
    /**
     * If this vector's x, y or z value is less than the given vector's x, y or z
     * value, replace that value with the corresponding max value.
     *
     * @param {Vector3} v - The vector.
     * @return {Vector3} A reference to this vector.
     */
    max(v) {
      this.x = Math.max(this.x, v.x);
      this.y = Math.max(this.y, v.y);
      this.z = Math.max(this.z, v.z);
      return this;
    }
    /**
     * If this vector's x, y or z value is greater than the max vector's x, y or z
     * value, it is replaced by the corresponding value.
     * If this vector's x, y or z value is less than the min vector's x, y or z value,
     * it is replaced by the corresponding value.
     *
     * @param {Vector3} min - The minimum x, y and z values.
     * @param {Vector3} max - The maximum x, y and z values in the desired range.
     * @return {Vector3} A reference to this vector.
     */
    clamp(min, max) {
      this.x = clamp(this.x, min.x, max.x);
      this.y = clamp(this.y, min.y, max.y);
      this.z = clamp(this.z, min.z, max.z);
      return this;
    }
    /**
     * If this vector's x, y or z values are greater than the max value, they are
     * replaced by the max value.
     * If this vector's x, y or z values are less than the min value, they are
     * replaced by the min value.
     *
     * @param {number} minVal - The minimum value the components will be clamped to.
     * @param {number} maxVal - The maximum value the components will be clamped to.
     * @return {Vector3} A reference to this vector.
     */
    clampScalar(minVal, maxVal) {
      this.x = clamp(this.x, minVal, maxVal);
      this.y = clamp(this.y, minVal, maxVal);
      this.z = clamp(this.z, minVal, maxVal);
      return this;
    }
    /**
     * If this vector's length is greater than the max value, it is replaced by
     * the max value.
     * If this vector's length is less than the min value, it is replaced by the
     * min value.
     *
     * @param {number} min - The minimum value the vector length will be clamped to.
     * @param {number} max - The maximum value the vector length will be clamped to.
     * @return {Vector3} A reference to this vector.
     */
    clampLength(min, max) {
      const length = this.length();
      return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
    }
    /**
     * The components of this vector are rounded down to the nearest integer value.
     *
     * @return {Vector3} A reference to this vector.
     */
    floor() {
      this.x = Math.floor(this.x);
      this.y = Math.floor(this.y);
      this.z = Math.floor(this.z);
      return this;
    }
    /**
     * The components of this vector are rounded up to the nearest integer value.
     *
     * @return {Vector3} A reference to this vector.
     */
    ceil() {
      this.x = Math.ceil(this.x);
      this.y = Math.ceil(this.y);
      this.z = Math.ceil(this.z);
      return this;
    }
    /**
     * The components of this vector are rounded to the nearest integer value
     *
     * @return {Vector3} A reference to this vector.
     */
    round() {
      this.x = Math.round(this.x);
      this.y = Math.round(this.y);
      this.z = Math.round(this.z);
      return this;
    }
    /**
     * The components of this vector are rounded towards zero (up if negative,
     * down if positive) to an integer value.
     *
     * @return {Vector3} A reference to this vector.
     */
    roundToZero() {
      this.x = Math.trunc(this.x);
      this.y = Math.trunc(this.y);
      this.z = Math.trunc(this.z);
      return this;
    }
    /**
     * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
     *
     * @return {Vector3} A reference to this vector.
     */
    negate() {
      this.x = -this.x;
      this.y = -this.y;
      this.z = -this.z;
      return this;
    }
    /**
     * Calculates the dot product of the given vector with this instance.
     *
     * @param {Vector3} v - The vector to compute the dot product with.
     * @return {number} The result of the dot product.
     */
    dot(v) {
      return this.x * v.x + this.y * v.y + this.z * v.z;
    }
    // TODO lengthSquared?
    /**
     * Computes the square of the Euclidean length (straight-line length) from
     * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
     * compare the length squared instead as it is slightly more efficient to calculate.
     *
     * @return {number} The square length of this vector.
     */
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    /**
     * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
     *
     * @return {number} The length of this vector.
     */
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    /**
     * Computes the Manhattan length of this vector.
     *
     * @return {number} The length of this vector.
     */
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    /**
     * Converts this vector to a unit vector - that is, sets it equal to a vector
     * with the same direction as this one, but with a vector length of `1`.
     *
     * @return {Vector3} A reference to this vector.
     */
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    /**
     * Sets this vector to a vector with the same direction as this one, but
     * with the specified length.
     *
     * @param {number} length - The new length of this vector.
     * @return {Vector3} A reference to this vector.
     */
    setLength(length) {
      return this.normalize().multiplyScalar(length);
    }
    /**
     * Linearly interpolates between the given vector and this instance, where
     * alpha is the percent distance along the line - alpha = 0 will be this
     * vector, and alpha = 1 will be the given one.
     *
     * @param {Vector3} v - The vector to interpolate towards.
     * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
     * @return {Vector3} A reference to this vector.
     */
    lerp(v, alpha) {
      this.x += (v.x - this.x) * alpha;
      this.y += (v.y - this.y) * alpha;
      this.z += (v.z - this.z) * alpha;
      return this;
    }
    /**
     * Linearly interpolates between the given vectors, where alpha is the percent
     * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
     * be the second one. The result is stored in this instance.
     *
     * @param {Vector3} v1 - The first vector.
     * @param {Vector3} v2 - The second vector.
     * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
     * @return {Vector3} A reference to this vector.
     */
    lerpVectors(v1, v2, alpha) {
      this.x = v1.x + (v2.x - v1.x) * alpha;
      this.y = v1.y + (v2.y - v1.y) * alpha;
      this.z = v1.z + (v2.z - v1.z) * alpha;
      return this;
    }
    /**
     * Calculates the cross product of the given vector with this instance.
     *
     * @param {Vector3} v - The vector to compute the cross product with.
     * @return {Vector3} The result of the cross product.
     */
    cross(v) {
      return this.crossVectors(this, v);
    }
    /**
     * Calculates the cross product of the given vectors and stores the result
     * in this instance.
     *
     * @param {Vector3} a - The first vector.
     * @param {Vector3} b - The second vector.
     * @return {Vector3} A reference to this vector.
     */
    crossVectors(a, b) {
      const ax = a.x, ay = a.y, az = a.z;
      const bx = b.x, by = b.y, bz = b.z;
      this.x = ay * bz - az * by;
      this.y = az * bx - ax * bz;
      this.z = ax * by - ay * bx;
      return this;
    }
    /**
     * Projects this vector onto the given one.
     *
     * @param {Vector3} v - The vector to project to.
     * @return {Vector3} A reference to this vector.
     */
    projectOnVector(v) {
      const denominator = v.lengthSq();
      if (denominator === 0) return this.set(0, 0, 0);
      const scalar = v.dot(this) / denominator;
      return this.copy(v).multiplyScalar(scalar);
    }
    /**
     * Projects this vector onto a plane by subtracting this
     * vector projected onto the plane's normal from this vector.
     *
     * @param {Vector3} planeNormal - The plane normal.
     * @return {Vector3} A reference to this vector.
     */
    projectOnPlane(planeNormal) {
      _vector$c.copy(this).projectOnVector(planeNormal);
      return this.sub(_vector$c);
    }
    /**
     * Reflects this vector off a plane orthogonal to the given normal vector.
     *
     * @param {Vector3} normal - The (normalized) normal vector.
     * @return {Vector3} A reference to this vector.
     */
    reflect(normal) {
      return this.sub(_vector$c.copy(normal).multiplyScalar(2 * this.dot(normal)));
    }
    /**
     * Returns the angle between the given vector and this instance in radians.
     *
     * @param {Vector3} v - The vector to compute the angle with.
     * @return {number} The angle in radians.
     */
    angleTo(v) {
      const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
      if (denominator === 0) return Math.PI / 2;
      const theta = this.dot(v) / denominator;
      return Math.acos(clamp(theta, -1, 1));
    }
    /**
     * Computes the distance from the given vector to this instance.
     *
     * @param {Vector3} v - The vector to compute the distance to.
     * @return {number} The distance.
     */
    distanceTo(v) {
      return Math.sqrt(this.distanceToSquared(v));
    }
    /**
     * Computes the squared distance from the given vector to this instance.
     * If you are just comparing the distance with another distance, you should compare
     * the distance squared instead as it is slightly more efficient to calculate.
     *
     * @param {Vector3} v - The vector to compute the squared distance to.
     * @return {number} The squared distance.
     */
    distanceToSquared(v) {
      const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z;
      return dx * dx + dy * dy + dz * dz;
    }
    /**
     * Computes the Manhattan distance from the given vector to this instance.
     *
     * @param {Vector3} v - The vector to compute the Manhattan distance to.
     * @return {number} The Manhattan distance.
     */
    manhattanDistanceTo(v) {
      return Math.abs(this.x - v.x) + Math.abs(this.y - v.y) + Math.abs(this.z - v.z);
    }
    /**
     * Sets the vector components from the given spherical coordinates.
     *
     * @param {Spherical} s - The spherical coordinates.
     * @return {Vector3} A reference to this vector.
     */
    setFromSpherical(s) {
      return this.setFromSphericalCoords(s.radius, s.phi, s.theta);
    }
    /**
     * Sets the vector components from the given spherical coordinates.
     *
     * @param {number} radius - The radius.
     * @param {number} phi - The phi angle in radians.
     * @param {number} theta - The theta angle in radians.
     * @return {Vector3} A reference to this vector.
     */
    setFromSphericalCoords(radius, phi, theta) {
      const sinPhiRadius = Math.sin(phi) * radius;
      this.x = sinPhiRadius * Math.sin(theta);
      this.y = Math.cos(phi) * radius;
      this.z = sinPhiRadius * Math.cos(theta);
      return this;
    }
    /**
     * Sets the vector components from the given cylindrical coordinates.
     *
     * @param {Cylindrical} c - The cylindrical coordinates.
     * @return {Vector3} A reference to this vector.
     */
    setFromCylindrical(c) {
      return this.setFromCylindricalCoords(c.radius, c.theta, c.y);
    }
    /**
     * Sets the vector components from the given cylindrical coordinates.
     *
     * @param {number} radius - The radius.
     * @param {number} theta - The theta angle in radians.
     * @param {number} y - The y value.
     * @return {Vector3} A reference to this vector.
     */
    setFromCylindricalCoords(radius, theta, y) {
      this.x = radius * Math.sin(theta);
      this.y = y;
      this.z = radius * Math.cos(theta);
      return this;
    }
    /**
     * Sets the vector components to the position elements of the
     * given transformation matrix.
     *
     * @param {Matrix4} m - The 4x4 matrix.
     * @return {Vector3} A reference to this vector.
     */
    setFromMatrixPosition(m2) {
      const e = m2.elements;
      this.x = e[12];
      this.y = e[13];
      this.z = e[14];
      return this;
    }
    /**
     * Sets the vector components to the scale elements of the
     * given transformation matrix.
     *
     * @param {Matrix4} m - The 4x4 matrix.
     * @return {Vector3} A reference to this vector.
     */
    setFromMatrixScale(m2) {
      const sx = this.setFromMatrixColumn(m2, 0).length();
      const sy = this.setFromMatrixColumn(m2, 1).length();
      const sz = this.setFromMatrixColumn(m2, 2).length();
      this.x = sx;
      this.y = sy;
      this.z = sz;
      return this;
    }
    /**
     * Sets the vector components from the specified matrix column.
     *
     * @param {Matrix4} m - The 4x4 matrix.
     * @param {number} index - The column index.
     * @return {Vector3} A reference to this vector.
     */
    setFromMatrixColumn(m2, index) {
      return this.fromArray(m2.elements, index * 4);
    }
    /**
     * Sets the vector components from the specified matrix column.
     *
     * @param {Matrix3} m - The 3x3 matrix.
     * @param {number} index - The column index.
     * @return {Vector3} A reference to this vector.
     */
    setFromMatrix3Column(m2, index) {
      return this.fromArray(m2.elements, index * 3);
    }
    /**
     * Sets the vector components from the given Euler angles.
     *
     * @param {Euler} e - The Euler angles to set.
     * @return {Vector3} A reference to this vector.
     */
    setFromEuler(e) {
      this.x = e._x;
      this.y = e._y;
      this.z = e._z;
      return this;
    }
    /**
     * Sets the vector components from the RGB components of the
     * given color.
     *
     * @param {Color} c - The color to set.
     * @return {Vector3} A reference to this vector.
     */
    setFromColor(c) {
      this.x = c.r;
      this.y = c.g;
      this.z = c.b;
      return this;
    }
    /**
     * Returns `true` if this vector is equal with the given one.
     *
     * @param {Vector3} v - The vector to test for equality.
     * @return {boolean} Whether this vector is equal with the given one.
     */
    equals(v) {
      return v.x === this.x && v.y === this.y && v.z === this.z;
    }
    /**
     * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
     * and z value to be `array[ offset + 2 ]`.
     *
     * @param {Array<number>} array - An array holding the vector component values.
     * @param {number} [offset=0] - The offset into the array.
     * @return {Vector3} A reference to this vector.
     */
    fromArray(array, offset = 0) {
      this.x = array[offset];
      this.y = array[offset + 1];
      this.z = array[offset + 2];
      return this;
    }
    /**
     * Writes the components of this vector to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the vector components.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The vector components.
     */
    toArray(array = [], offset = 0) {
      array[offset] = this.x;
      array[offset + 1] = this.y;
      array[offset + 2] = this.z;
      return array;
    }
    /**
     * Sets the components of this vector from the given buffer attribute.
     *
     * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
     * @param {number} index - The index into the attribute.
     * @return {Vector3} A reference to this vector.
     */
    fromBufferAttribute(attribute, index) {
      this.x = attribute.getX(index);
      this.y = attribute.getY(index);
      this.z = attribute.getZ(index);
      return this;
    }
    /**
     * Sets each component of this vector to a pseudo-random value between `0` and
     * `1`, excluding `1`.
     *
     * @return {Vector3} A reference to this vector.
     */
    random() {
      this.x = Math.random();
      this.y = Math.random();
      this.z = Math.random();
      return this;
    }
    /**
     * Sets this vector to a uniformly random point on a unit sphere.
     *
     * @return {Vector3} A reference to this vector.
     */
    randomDirection() {
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const c = Math.sqrt(1 - u * u);
      this.x = c * Math.cos(theta);
      this.y = u;
      this.z = c * Math.sin(theta);
      return this;
    }
    *[Symbol.iterator]() {
      yield this.x;
      yield this.y;
      yield this.z;
    }
  };
  var _vector$c = /* @__PURE__ */ new Vector3();
  var _quaternion$4 = /* @__PURE__ */ new Quaternion();
  var Matrix3 = class _Matrix3 {
    /**
     * Constructs a new 3x3 matrix. The arguments are supposed to be
     * in row-major order. If no arguments are provided, the constructor
     * initializes the matrix as an identity matrix.
     *
     * @param {number} [n11] - 1-1 matrix element.
     * @param {number} [n12] - 1-2 matrix element.
     * @param {number} [n13] - 1-3 matrix element.
     * @param {number} [n21] - 2-1 matrix element.
     * @param {number} [n22] - 2-2 matrix element.
     * @param {number} [n23] - 2-3 matrix element.
     * @param {number} [n31] - 3-1 matrix element.
     * @param {number} [n32] - 3-2 matrix element.
     * @param {number} [n33] - 3-3 matrix element.
     */
    constructor(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
      _Matrix3.prototype.isMatrix3 = true;
      this.elements = [
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ];
      if (n11 !== void 0) {
        this.set(n11, n12, n13, n21, n22, n23, n31, n32, n33);
      }
    }
    /**
     * Sets the elements of the matrix.The arguments are supposed to be
     * in row-major order.
     *
     * @param {number} [n11] - 1-1 matrix element.
     * @param {number} [n12] - 1-2 matrix element.
     * @param {number} [n13] - 1-3 matrix element.
     * @param {number} [n21] - 2-1 matrix element.
     * @param {number} [n22] - 2-2 matrix element.
     * @param {number} [n23] - 2-3 matrix element.
     * @param {number} [n31] - 3-1 matrix element.
     * @param {number} [n32] - 3-2 matrix element.
     * @param {number} [n33] - 3-3 matrix element.
     * @return {Matrix3} A reference to this matrix.
     */
    set(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
      const te = this.elements;
      te[0] = n11;
      te[1] = n21;
      te[2] = n31;
      te[3] = n12;
      te[4] = n22;
      te[5] = n32;
      te[6] = n13;
      te[7] = n23;
      te[8] = n33;
      return this;
    }
    /**
     * Sets this matrix to the 3x3 identity matrix.
     *
     * @return {Matrix3} A reference to this matrix.
     */
    identity() {
      this.set(
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Copies the values of the given matrix to this instance.
     *
     * @param {Matrix3} m - The matrix to copy.
     * @return {Matrix3} A reference to this matrix.
     */
    copy(m2) {
      const te = this.elements;
      const me = m2.elements;
      te[0] = me[0];
      te[1] = me[1];
      te[2] = me[2];
      te[3] = me[3];
      te[4] = me[4];
      te[5] = me[5];
      te[6] = me[6];
      te[7] = me[7];
      te[8] = me[8];
      return this;
    }
    /**
     * Extracts the basis of this matrix into the three axis vectors provided.
     *
     * @param {Vector3} xAxis - The basis's x axis.
     * @param {Vector3} yAxis - The basis's y axis.
     * @param {Vector3} zAxis - The basis's z axis.
     * @return {Matrix3} A reference to this matrix.
     */
    extractBasis(xAxis, yAxis, zAxis) {
      xAxis.setFromMatrix3Column(this, 0);
      yAxis.setFromMatrix3Column(this, 1);
      zAxis.setFromMatrix3Column(this, 2);
      return this;
    }
    /**
     * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
     *
     * @param {Matrix4} m - The 4x4 matrix.
     * @return {Matrix3} A reference to this matrix.
     */
    setFromMatrix4(m2) {
      const me = m2.elements;
      this.set(
        me[0],
        me[4],
        me[8],
        me[1],
        me[5],
        me[9],
        me[2],
        me[6],
        me[10]
      );
      return this;
    }
    /**
     * Post-multiplies this matrix by the given 3x3 matrix.
     *
     * @param {Matrix3} m - The matrix to multiply with.
     * @return {Matrix3} A reference to this matrix.
     */
    multiply(m2) {
      return this.multiplyMatrices(this, m2);
    }
    /**
     * Pre-multiplies this matrix by the given 3x3 matrix.
     *
     * @param {Matrix3} m - The matrix to multiply with.
     * @return {Matrix3} A reference to this matrix.
     */
    premultiply(m2) {
      return this.multiplyMatrices(m2, this);
    }
    /**
     * Multiples the given 3x3 matrices and stores the result
     * in this matrix.
     *
     * @param {Matrix3} a - The first matrix.
     * @param {Matrix3} b - The second matrix.
     * @return {Matrix3} A reference to this matrix.
     */
    multiplyMatrices(a, b) {
      const ae = a.elements;
      const be = b.elements;
      const te = this.elements;
      const a11 = ae[0], a12 = ae[3], a13 = ae[6];
      const a21 = ae[1], a22 = ae[4], a23 = ae[7];
      const a31 = ae[2], a32 = ae[5], a33 = ae[8];
      const b11 = be[0], b12 = be[3], b13 = be[6];
      const b21 = be[1], b22 = be[4], b23 = be[7];
      const b31 = be[2], b32 = be[5], b33 = be[8];
      te[0] = a11 * b11 + a12 * b21 + a13 * b31;
      te[3] = a11 * b12 + a12 * b22 + a13 * b32;
      te[6] = a11 * b13 + a12 * b23 + a13 * b33;
      te[1] = a21 * b11 + a22 * b21 + a23 * b31;
      te[4] = a21 * b12 + a22 * b22 + a23 * b32;
      te[7] = a21 * b13 + a22 * b23 + a23 * b33;
      te[2] = a31 * b11 + a32 * b21 + a33 * b31;
      te[5] = a31 * b12 + a32 * b22 + a33 * b32;
      te[8] = a31 * b13 + a32 * b23 + a33 * b33;
      return this;
    }
    /**
     * Multiplies every component of the matrix by the given scalar.
     *
     * @param {number} s - The scalar.
     * @return {Matrix3} A reference to this matrix.
     */
    multiplyScalar(s) {
      const te = this.elements;
      te[0] *= s;
      te[3] *= s;
      te[6] *= s;
      te[1] *= s;
      te[4] *= s;
      te[7] *= s;
      te[2] *= s;
      te[5] *= s;
      te[8] *= s;
      return this;
    }
    /**
     * Computes and returns the determinant of this matrix.
     *
     * @return {number} The determinant.
     */
    determinant() {
      const te = this.elements;
      const a = te[0], b = te[1], c = te[2], d = te[3], e = te[4], f = te[5], g = te[6], h = te[7], i = te[8];
      return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
    }
    /**
     * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
     * You can not invert with a determinant of zero. If you attempt this, the method produces
     * a zero matrix instead.
     *
     * @return {Matrix3} A reference to this matrix.
     */
    invert() {
      const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8], t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13, det = n11 * t11 + n21 * t12 + n31 * t13;
      if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const detInv = 1 / det;
      te[0] = t11 * detInv;
      te[1] = (n31 * n23 - n33 * n21) * detInv;
      te[2] = (n32 * n21 - n31 * n22) * detInv;
      te[3] = t12 * detInv;
      te[4] = (n33 * n11 - n31 * n13) * detInv;
      te[5] = (n31 * n12 - n32 * n11) * detInv;
      te[6] = t13 * detInv;
      te[7] = (n21 * n13 - n23 * n11) * detInv;
      te[8] = (n22 * n11 - n21 * n12) * detInv;
      return this;
    }
    /**
     * Transposes this matrix in place.
     *
     * @return {Matrix3} A reference to this matrix.
     */
    transpose() {
      let tmp;
      const m2 = this.elements;
      tmp = m2[1];
      m2[1] = m2[3];
      m2[3] = tmp;
      tmp = m2[2];
      m2[2] = m2[6];
      m2[6] = tmp;
      tmp = m2[5];
      m2[5] = m2[7];
      m2[7] = tmp;
      return this;
    }
    /**
     * Computes the normal matrix which is the inverse transpose of the upper
     * left 3x3 portion of the given 4x4 matrix.
     *
     * @param {Matrix4} matrix4 - The 4x4 matrix.
     * @return {Matrix3} A reference to this matrix.
     */
    getNormalMatrix(matrix4) {
      return this.setFromMatrix4(matrix4).invert().transpose();
    }
    /**
     * Transposes this matrix into the supplied array, and returns itself unchanged.
     *
     * @param {Array<number>} r - An array to store the transposed matrix elements.
     * @return {Matrix3} A reference to this matrix.
     */
    transposeIntoArray(r) {
      const m2 = this.elements;
      r[0] = m2[0];
      r[1] = m2[3];
      r[2] = m2[6];
      r[3] = m2[1];
      r[4] = m2[4];
      r[5] = m2[7];
      r[6] = m2[2];
      r[7] = m2[5];
      r[8] = m2[8];
      return this;
    }
    /**
     * Sets the UV transform matrix from offset, repeat, rotation, and center.
     *
     * @param {number} tx - Offset x.
     * @param {number} ty - Offset y.
     * @param {number} sx - Repeat x.
     * @param {number} sy - Repeat y.
     * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
     * @param {number} cx - Center x of rotation.
     * @param {number} cy - Center y of rotation
     * @return {Matrix3} A reference to this matrix.
     */
    setUvTransform(tx, ty, sx, sy, rotation, cx, cy) {
      const c = Math.cos(rotation);
      const s = Math.sin(rotation);
      this.set(
        sx * c,
        sx * s,
        -sx * (c * cx + s * cy) + cx + tx,
        -sy * s,
        sy * c,
        -sy * (-s * cx + c * cy) + cy + ty,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Scales this matrix with the given scalar values.
     *
     * @param {number} sx - The amount to scale in the X axis.
     * @param {number} sy - The amount to scale in the Y axis.
     * @return {Matrix3} A reference to this matrix.
     */
    scale(sx, sy) {
      this.premultiply(_m3.makeScale(sx, sy));
      return this;
    }
    /**
     * Rotates this matrix by the given angle.
     *
     * @param {number} theta - The rotation in radians.
     * @return {Matrix3} A reference to this matrix.
     */
    rotate(theta) {
      this.premultiply(_m3.makeRotation(-theta));
      return this;
    }
    /**
     * Translates this matrix by the given scalar values.
     *
     * @param {number} tx - The amount to translate in the X axis.
     * @param {number} ty - The amount to translate in the Y axis.
     * @return {Matrix3} A reference to this matrix.
     */
    translate(tx, ty) {
      this.premultiply(_m3.makeTranslation(tx, ty));
      return this;
    }
    // for 2D Transforms
    /**
     * Sets this matrix as a 2D translation transform.
     *
     * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
     * @param {number} y - The amount to translate in the Y axis.
     * @return {Matrix3} A reference to this matrix.
     */
    makeTranslation(x, y) {
      if (x.isVector2) {
        this.set(
          1,
          0,
          x.x,
          0,
          1,
          x.y,
          0,
          0,
          1
        );
      } else {
        this.set(
          1,
          0,
          x,
          0,
          1,
          y,
          0,
          0,
          1
        );
      }
      return this;
    }
    /**
     * Sets this matrix as a 2D rotational transformation.
     *
     * @param {number} theta - The rotation in radians.
     * @return {Matrix3} A reference to this matrix.
     */
    makeRotation(theta) {
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      this.set(
        c,
        -s,
        0,
        s,
        c,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix as a 2D scale transform.
     *
     * @param {number} x - The amount to scale in the X axis.
     * @param {number} y - The amount to scale in the Y axis.
     * @return {Matrix3} A reference to this matrix.
     */
    makeScale(x, y) {
      this.set(
        x,
        0,
        0,
        0,
        y,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Returns `true` if this matrix is equal with the given one.
     *
     * @param {Matrix3} matrix - The matrix to test for equality.
     * @return {boolean} Whether this matrix is equal with the given one.
     */
    equals(matrix) {
      const te = this.elements;
      const me = matrix.elements;
      for (let i = 0; i < 9; i++) {
        if (te[i] !== me[i]) return false;
      }
      return true;
    }
    /**
     * Sets the elements of the matrix from the given array.
     *
     * @param {Array<number>} array - The matrix elements in column-major order.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Matrix3} A reference to this matrix.
     */
    fromArray(array, offset = 0) {
      for (let i = 0; i < 9; i++) {
        this.elements[i] = array[i + offset];
      }
      return this;
    }
    /**
     * Writes the elements of this matrix to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The matrix elements in column-major order.
     */
    toArray(array = [], offset = 0) {
      const te = this.elements;
      array[offset] = te[0];
      array[offset + 1] = te[1];
      array[offset + 2] = te[2];
      array[offset + 3] = te[3];
      array[offset + 4] = te[4];
      array[offset + 5] = te[5];
      array[offset + 6] = te[6];
      array[offset + 7] = te[7];
      array[offset + 8] = te[8];
      return array;
    }
    /**
     * Returns a matrix with copied values from this instance.
     *
     * @return {Matrix3} A clone of this instance.
     */
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  };
  var _m3 = /* @__PURE__ */ new Matrix3();
  function arrayNeedsUint32(array) {
    for (let i = array.length - 1; i >= 0; --i) {
      if (array[i] >= 65535) return true;
    }
    return false;
  }
  function createElementNS(name) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", name);
  }
  var _cache = {};
  function warnOnce(message) {
    if (message in _cache) return;
    _cache[message] = true;
    console.warn(message);
  }
  var LINEAR_REC709_TO_XYZ = /* @__PURE__ */ new Matrix3().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322
  );
  var XYZ_TO_LINEAR_REC709 = /* @__PURE__ */ new Matrix3().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715
  );
  function createColorManagement() {
    const ColorManagement2 = {
      enabled: true,
      workingColorSpace: LinearSRGBColorSpace,
      /**
       * Implementations of supported color spaces.
       *
       * Required:
       *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
       *	- whitePoint: reference white [ x y ]
       *	- transfer: transfer function (pre-defined)
       *	- toXYZ: Matrix3 RGB to XYZ transform
       *	- fromXYZ: Matrix3 XYZ to RGB transform
       *	- luminanceCoefficients: RGB luminance coefficients
       *
       * Optional:
       *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
       *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
       *
       * Reference:
       * - https://www.russellcottrell.com/photo/matrixCalculator.htm
       */
      spaces: {},
      convert: function(color, sourceColorSpace, targetColorSpace) {
        if (this.enabled === false || sourceColorSpace === targetColorSpace || !sourceColorSpace || !targetColorSpace) {
          return color;
        }
        if (this.spaces[sourceColorSpace].transfer === SRGBTransfer) {
          color.r = SRGBToLinear(color.r);
          color.g = SRGBToLinear(color.g);
          color.b = SRGBToLinear(color.b);
        }
        if (this.spaces[sourceColorSpace].primaries !== this.spaces[targetColorSpace].primaries) {
          color.applyMatrix3(this.spaces[sourceColorSpace].toXYZ);
          color.applyMatrix3(this.spaces[targetColorSpace].fromXYZ);
        }
        if (this.spaces[targetColorSpace].transfer === SRGBTransfer) {
          color.r = LinearToSRGB(color.r);
          color.g = LinearToSRGB(color.g);
          color.b = LinearToSRGB(color.b);
        }
        return color;
      },
      workingToColorSpace: function(color, targetColorSpace) {
        return this.convert(color, this.workingColorSpace, targetColorSpace);
      },
      colorSpaceToWorking: function(color, sourceColorSpace) {
        return this.convert(color, sourceColorSpace, this.workingColorSpace);
      },
      getPrimaries: function(colorSpace) {
        return this.spaces[colorSpace].primaries;
      },
      getTransfer: function(colorSpace) {
        if (colorSpace === NoColorSpace) return LinearTransfer;
        return this.spaces[colorSpace].transfer;
      },
      getToneMappingMode: function(colorSpace) {
        return this.spaces[colorSpace].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function(target, colorSpace = this.workingColorSpace) {
        return target.fromArray(this.spaces[colorSpace].luminanceCoefficients);
      },
      define: function(colorSpaces) {
        Object.assign(this.spaces, colorSpaces);
      },
      // Internal APIs
      _getMatrix: function(targetMatrix, sourceColorSpace, targetColorSpace) {
        return targetMatrix.copy(this.spaces[sourceColorSpace].toXYZ).multiply(this.spaces[targetColorSpace].fromXYZ);
      },
      _getDrawingBufferColorSpace: function(colorSpace) {
        return this.spaces[colorSpace].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function(colorSpace = this.workingColorSpace) {
        return this.spaces[colorSpace].workingColorSpaceConfig.unpackColorSpace;
      },
      // Deprecated
      fromWorkingColorSpace: function(color, targetColorSpace) {
        warnOnce("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().");
        return ColorManagement2.workingToColorSpace(color, targetColorSpace);
      },
      toWorkingColorSpace: function(color, sourceColorSpace) {
        warnOnce("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().");
        return ColorManagement2.colorSpaceToWorking(color, sourceColorSpace);
      }
    };
    const REC709_PRIMARIES = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06];
    const REC709_LUMINANCE_COEFFICIENTS = [0.2126, 0.7152, 0.0722];
    const D65 = [0.3127, 0.329];
    ColorManagement2.define({
      [LinearSRGBColorSpace]: {
        primaries: REC709_PRIMARIES,
        whitePoint: D65,
        transfer: LinearTransfer,
        toXYZ: LINEAR_REC709_TO_XYZ,
        fromXYZ: XYZ_TO_LINEAR_REC709,
        luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
        workingColorSpaceConfig: { unpackColorSpace: SRGBColorSpace },
        outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
      },
      [SRGBColorSpace]: {
        primaries: REC709_PRIMARIES,
        whitePoint: D65,
        transfer: SRGBTransfer,
        toXYZ: LINEAR_REC709_TO_XYZ,
        fromXYZ: XYZ_TO_LINEAR_REC709,
        luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
        outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
      }
    });
    return ColorManagement2;
  }
  var ColorManagement = /* @__PURE__ */ createColorManagement();
  function SRGBToLinear(c) {
    return c < 0.04045 ? c * 0.0773993808 : Math.pow(c * 0.9478672986 + 0.0521327014, 2.4);
  }
  function LinearToSRGB(c) {
    return c < 31308e-7 ? c * 12.92 : 1.055 * Math.pow(c, 0.41666) - 0.055;
  }
  var _canvas;
  var ImageUtils = class {
    /**
     * Returns a data URI containing a representation of the given image.
     *
     * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
     * @param {string} [type='image/png'] - Indicates the image format.
     * @return {string} The data URI.
     */
    static getDataURL(image, type = "image/png") {
      if (/^data:/i.test(image.src)) {
        return image.src;
      }
      if (typeof HTMLCanvasElement === "undefined") {
        return image.src;
      }
      let canvas;
      if (image instanceof HTMLCanvasElement) {
        canvas = image;
      } else {
        if (_canvas === void 0) _canvas = createElementNS("canvas");
        _canvas.width = image.width;
        _canvas.height = image.height;
        const context = _canvas.getContext("2d");
        if (image instanceof ImageData) {
          context.putImageData(image, 0, 0);
        } else {
          context.drawImage(image, 0, 0, image.width, image.height);
        }
        canvas = _canvas;
      }
      return canvas.toDataURL(type);
    }
    /**
     * Converts the given sRGB image data to linear color space.
     *
     * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
     * @return {HTMLCanvasElement|Object} The converted image.
     */
    static sRGBToLinear(image) {
      if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
        const canvas = createElementNS("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, image.width, image.height);
        const imageData = context.getImageData(0, 0, image.width, image.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i++) {
          data[i] = SRGBToLinear(data[i] / 255) * 255;
        }
        context.putImageData(imageData, 0, 0);
        return canvas;
      } else if (image.data) {
        const data = image.data.slice(0);
        for (let i = 0; i < data.length; i++) {
          if (data instanceof Uint8Array || data instanceof Uint8ClampedArray) {
            data[i] = Math.floor(SRGBToLinear(data[i] / 255) * 255);
          } else {
            data[i] = SRGBToLinear(data[i]);
          }
        }
        return {
          data,
          width: image.width,
          height: image.height
        };
      } else {
        console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.");
        return image;
      }
    }
  };
  var _sourceId = 0;
  var Source = class {
    /**
     * Constructs a new video texture.
     *
     * @param {any} [data=null] - The data definition of a texture.
     */
    constructor(data = null) {
      this.isSource = true;
      Object.defineProperty(this, "id", { value: _sourceId++ });
      this.uuid = generateUUID();
      this.data = data;
      this.dataReady = true;
      this.version = 0;
    }
    /**
     * Returns the dimensions of the source into the given target vector.
     *
     * @param {(Vector2|Vector3)} target - The target object the result is written into.
     * @return {(Vector2|Vector3)} The dimensions of the source.
     */
    getSize(target) {
      const data = this.data;
      if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) {
        target.set(data.videoWidth, data.videoHeight, 0);
      } else if (data instanceof VideoFrame) {
        target.set(data.displayHeight, data.displayWidth, 0);
      } else if (data !== null) {
        target.set(data.width, data.height, data.depth || 0);
      } else {
        target.set(0, 0, 0);
      }
      return target;
    }
    /**
     * When the property is set to `true`, the engine allocates the memory
     * for the texture (if necessary) and triggers the actual texture upload
     * to the GPU next time the source is used.
     *
     * @type {boolean}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value) {
      if (value === true) this.version++;
    }
    /**
     * Serializes the source into JSON.
     *
     * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized source.
     * @see {@link ObjectLoader#parse}
     */
    toJSON(meta) {
      const isRootObject = meta === void 0 || typeof meta === "string";
      if (!isRootObject && meta.images[this.uuid] !== void 0) {
        return meta.images[this.uuid];
      }
      const output = {
        uuid: this.uuid,
        url: ""
      };
      const data = this.data;
      if (data !== null) {
        let url;
        if (Array.isArray(data)) {
          url = [];
          for (let i = 0, l = data.length; i < l; i++) {
            if (data[i].isDataTexture) {
              url.push(serializeImage(data[i].image));
            } else {
              url.push(serializeImage(data[i]));
            }
          }
        } else {
          url = serializeImage(data);
        }
        output.url = url;
      }
      if (!isRootObject) {
        meta.images[this.uuid] = output;
      }
      return output;
    }
  };
  function serializeImage(image) {
    if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
      return ImageUtils.getDataURL(image);
    } else {
      if (image.data) {
        return {
          data: Array.from(image.data),
          width: image.width,
          height: image.height,
          type: image.data.constructor.name
        };
      } else {
        console.warn("THREE.Texture: Unable to serialize Texture.");
        return {};
      }
    }
  }
  var _textureId = 0;
  var _tempVec3 = /* @__PURE__ */ new Vector3();
  var Texture = class _Texture extends EventDispatcher {
    /**
     * Constructs a new texture.
     *
     * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
     * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
     * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
     * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
     * @param {number} [magFilter=LinearFilter] - The mag filter value.
     * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
     * @param {number} [format=RGBAFormat] - The texture format.
     * @param {number} [type=UnsignedByteType] - The texture type.
     * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
     * @param {string} [colorSpace=NoColorSpace] - The color space.
     */
    constructor(image = _Texture.DEFAULT_IMAGE, mapping = _Texture.DEFAULT_MAPPING, wrapS = ClampToEdgeWrapping, wrapT = ClampToEdgeWrapping, magFilter = LinearFilter, minFilter = LinearMipmapLinearFilter, format = RGBAFormat, type = UnsignedByteType, anisotropy = _Texture.DEFAULT_ANISOTROPY, colorSpace = NoColorSpace) {
      super();
      this.isTexture = true;
      Object.defineProperty(this, "id", { value: _textureId++ });
      this.uuid = generateUUID();
      this.name = "";
      this.source = new Source(image);
      this.mipmaps = [];
      this.mapping = mapping;
      this.channel = 0;
      this.wrapS = wrapS;
      this.wrapT = wrapT;
      this.magFilter = magFilter;
      this.minFilter = minFilter;
      this.anisotropy = anisotropy;
      this.format = format;
      this.internalFormat = null;
      this.type = type;
      this.offset = new Vector2(0, 0);
      this.repeat = new Vector2(1, 1);
      this.center = new Vector2(0, 0);
      this.rotation = 0;
      this.matrixAutoUpdate = true;
      this.matrix = new Matrix3();
      this.generateMipmaps = true;
      this.premultiplyAlpha = false;
      this.flipY = true;
      this.unpackAlignment = 4;
      this.colorSpace = colorSpace;
      this.userData = {};
      this.updateRanges = [];
      this.version = 0;
      this.onUpdate = null;
      this.renderTarget = null;
      this.isRenderTargetTexture = false;
      this.isArrayTexture = image && image.depth && image.depth > 1 ? true : false;
      this.pmremVersion = 0;
    }
    /**
     * The width of the texture in pixels.
     */
    get width() {
      return this.source.getSize(_tempVec3).x;
    }
    /**
     * The height of the texture in pixels.
     */
    get height() {
      return this.source.getSize(_tempVec3).y;
    }
    /**
     * The depth of the texture in pixels.
     */
    get depth() {
      return this.source.getSize(_tempVec3).z;
    }
    /**
     * The image object holding the texture data.
     *
     * @type {?Object}
     */
    get image() {
      return this.source.data;
    }
    set image(value = null) {
      this.source.data = value;
    }
    /**
     * Updates the texture transformation matrix from the from the properties {@link Texture#offset},
     * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
     */
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    /**
     * Adds a range of data in the data texture to be updated on the GPU.
     *
     * @param {number} start - Position at which to start update.
     * @param {number} count - The number of components to update.
     */
    addUpdateRange(start, count) {
      this.updateRanges.push({ start, count });
    }
    /**
     * Clears the update ranges.
     */
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    /**
     * Returns a new texture with copied values from this instance.
     *
     * @return {Texture} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
    /**
     * Copies the values of the given texture to this instance.
     *
     * @param {Texture} source - The texture to copy.
     * @return {Texture} A reference to this instance.
     */
    copy(source) {
      this.name = source.name;
      this.source = source.source;
      this.mipmaps = source.mipmaps.slice(0);
      this.mapping = source.mapping;
      this.channel = source.channel;
      this.wrapS = source.wrapS;
      this.wrapT = source.wrapT;
      this.magFilter = source.magFilter;
      this.minFilter = source.minFilter;
      this.anisotropy = source.anisotropy;
      this.format = source.format;
      this.internalFormat = source.internalFormat;
      this.type = source.type;
      this.offset.copy(source.offset);
      this.repeat.copy(source.repeat);
      this.center.copy(source.center);
      this.rotation = source.rotation;
      this.matrixAutoUpdate = source.matrixAutoUpdate;
      this.matrix.copy(source.matrix);
      this.generateMipmaps = source.generateMipmaps;
      this.premultiplyAlpha = source.premultiplyAlpha;
      this.flipY = source.flipY;
      this.unpackAlignment = source.unpackAlignment;
      this.colorSpace = source.colorSpace;
      this.renderTarget = source.renderTarget;
      this.isRenderTargetTexture = source.isRenderTargetTexture;
      this.isArrayTexture = source.isArrayTexture;
      this.userData = JSON.parse(JSON.stringify(source.userData));
      this.needsUpdate = true;
      return this;
    }
    /**
     * Sets this texture's properties based on `values`.
     * @param {Object} values - A container with texture parameters.
     */
    setValues(values) {
      for (const key in values) {
        const newValue = values[key];
        if (newValue === void 0) {
          console.warn(`THREE.Texture.setValues(): parameter '${key}' has value of undefined.`);
          continue;
        }
        const currentValue = this[key];
        if (currentValue === void 0) {
          console.warn(`THREE.Texture.setValues(): property '${key}' does not exist.`);
          continue;
        }
        if (currentValue && newValue && (currentValue.isVector2 && newValue.isVector2)) {
          currentValue.copy(newValue);
        } else if (currentValue && newValue && (currentValue.isVector3 && newValue.isVector3)) {
          currentValue.copy(newValue);
        } else if (currentValue && newValue && (currentValue.isMatrix3 && newValue.isMatrix3)) {
          currentValue.copy(newValue);
        } else {
          this[key] = newValue;
        }
      }
    }
    /**
     * Serializes the texture into JSON.
     *
     * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized texture.
     * @see {@link ObjectLoader#parse}
     */
    toJSON(meta) {
      const isRootObject = meta === void 0 || typeof meta === "string";
      if (!isRootObject && meta.textures[this.uuid] !== void 0) {
        return meta.textures[this.uuid];
      }
      const output = {
        metadata: {
          version: 4.7,
          type: "Texture",
          generator: "Texture.toJSON"
        },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(meta).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment
      };
      if (Object.keys(this.userData).length > 0) output.userData = this.userData;
      if (!isRootObject) {
        meta.textures[this.uuid] = output;
      }
      return output;
    }
    /**
     * Frees the GPU-related resources allocated by this instance. Call this
     * method whenever this instance is no longer used in your app.
     *
     * @fires Texture#dispose
     */
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    /**
     * Transforms the given uv vector with the textures uv transformation matrix.
     *
     * @param {Vector2} uv - The uv vector.
     * @return {Vector2} The transformed uv vector.
     */
    transformUv(uv) {
      if (this.mapping !== UVMapping) return uv;
      uv.applyMatrix3(this.matrix);
      if (uv.x < 0 || uv.x > 1) {
        switch (this.wrapS) {
          case RepeatWrapping:
            uv.x = uv.x - Math.floor(uv.x);
            break;
          case ClampToEdgeWrapping:
            uv.x = uv.x < 0 ? 0 : 1;
            break;
          case MirroredRepeatWrapping:
            if (Math.abs(Math.floor(uv.x) % 2) === 1) {
              uv.x = Math.ceil(uv.x) - uv.x;
            } else {
              uv.x = uv.x - Math.floor(uv.x);
            }
            break;
        }
      }
      if (uv.y < 0 || uv.y > 1) {
        switch (this.wrapT) {
          case RepeatWrapping:
            uv.y = uv.y - Math.floor(uv.y);
            break;
          case ClampToEdgeWrapping:
            uv.y = uv.y < 0 ? 0 : 1;
            break;
          case MirroredRepeatWrapping:
            if (Math.abs(Math.floor(uv.y) % 2) === 1) {
              uv.y = Math.ceil(uv.y) - uv.y;
            } else {
              uv.y = uv.y - Math.floor(uv.y);
            }
            break;
        }
      }
      if (this.flipY) {
        uv.y = 1 - uv.y;
      }
      return uv;
    }
    /**
     * Setting this property to `true` indicates the engine the texture
     * must be updated in the next render. This triggers a texture upload
     * to the GPU and ensures correct texture parameter configuration.
     *
     * @type {boolean}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value) {
      if (value === true) {
        this.version++;
        this.source.needsUpdate = true;
      }
    }
    /**
     * Setting this property to `true` indicates the engine the PMREM
     * must be regenerated.
     *
     * @type {boolean}
     * @default false
     * @param {boolean} value
     */
    set needsPMREMUpdate(value) {
      if (value === true) {
        this.pmremVersion++;
      }
    }
  };
  Texture.DEFAULT_IMAGE = null;
  Texture.DEFAULT_MAPPING = UVMapping;
  Texture.DEFAULT_ANISOTROPY = 1;
  var Vector4 = class _Vector4 {
    /**
     * Constructs a new 4D vector.
     *
     * @param {number} [x=0] - The x value of this vector.
     * @param {number} [y=0] - The y value of this vector.
     * @param {number} [z=0] - The z value of this vector.
     * @param {number} [w=1] - The w value of this vector.
     */
    constructor(x = 0, y = 0, z = 0, w2 = 1) {
      _Vector4.prototype.isVector4 = true;
      this.x = x;
      this.y = y;
      this.z = z;
      this.w = w2;
    }
    /**
     * Alias for {@link Vector4#z}.
     *
     * @type {number}
     */
    get width() {
      return this.z;
    }
    set width(value) {
      this.z = value;
    }
    /**
     * Alias for {@link Vector4#w}.
     *
     * @type {number}
     */
    get height() {
      return this.w;
    }
    set height(value) {
      this.w = value;
    }
    /**
     * Sets the vector components.
     *
     * @param {number} x - The value of the x component.
     * @param {number} y - The value of the y component.
     * @param {number} z - The value of the z component.
     * @param {number} w - The value of the w component.
     * @return {Vector4} A reference to this vector.
     */
    set(x, y, z, w2) {
      this.x = x;
      this.y = y;
      this.z = z;
      this.w = w2;
      return this;
    }
    /**
     * Sets the vector components to the same value.
     *
     * @param {number} scalar - The value to set for all vector components.
     * @return {Vector4} A reference to this vector.
     */
    setScalar(scalar) {
      this.x = scalar;
      this.y = scalar;
      this.z = scalar;
      this.w = scalar;
      return this;
    }
    /**
     * Sets the vector's x component to the given value
     *
     * @param {number} x - The value to set.
     * @return {Vector4} A reference to this vector.
     */
    setX(x) {
      this.x = x;
      return this;
    }
    /**
     * Sets the vector's y component to the given value
     *
     * @param {number} y - The value to set.
     * @return {Vector4} A reference to this vector.
     */
    setY(y) {
      this.y = y;
      return this;
    }
    /**
     * Sets the vector's z component to the given value
     *
     * @param {number} z - The value to set.
     * @return {Vector4} A reference to this vector.
     */
    setZ(z) {
      this.z = z;
      return this;
    }
    /**
     * Sets the vector's w component to the given value
     *
     * @param {number} w - The value to set.
     * @return {Vector4} A reference to this vector.
     */
    setW(w2) {
      this.w = w2;
      return this;
    }
    /**
     * Allows to set a vector component with an index.
     *
     * @param {number} index - The component index. `0` equals to x, `1` equals to y,
     * `2` equals to z, `3` equals to w.
     * @param {number} value - The value to set.
     * @return {Vector4} A reference to this vector.
     */
    setComponent(index, value) {
      switch (index) {
        case 0:
          this.x = value;
          break;
        case 1:
          this.y = value;
          break;
        case 2:
          this.z = value;
          break;
        case 3:
          this.w = value;
          break;
        default:
          throw new Error("index is out of range: " + index);
      }
      return this;
    }
    /**
     * Returns the value of the vector component which matches the given index.
     *
     * @param {number} index - The component index. `0` equals to x, `1` equals to y,
     * `2` equals to z, `3` equals to w.
     * @return {number} A vector component value.
     */
    getComponent(index) {
      switch (index) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + index);
      }
    }
    /**
     * Returns a new vector with copied values from this instance.
     *
     * @return {Vector4} A clone of this instance.
     */
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    /**
     * Copies the values of the given vector to this instance.
     *
     * @param {Vector3|Vector4} v - The vector to copy.
     * @return {Vector4} A reference to this vector.
     */
    copy(v) {
      this.x = v.x;
      this.y = v.y;
      this.z = v.z;
      this.w = v.w !== void 0 ? v.w : 1;
      return this;
    }
    /**
     * Adds the given vector to this instance.
     *
     * @param {Vector4} v - The vector to add.
     * @return {Vector4} A reference to this vector.
     */
    add(v) {
      this.x += v.x;
      this.y += v.y;
      this.z += v.z;
      this.w += v.w;
      return this;
    }
    /**
     * Adds the given scalar value to all components of this instance.
     *
     * @param {number} s - The scalar to add.
     * @return {Vector4} A reference to this vector.
     */
    addScalar(s) {
      this.x += s;
      this.y += s;
      this.z += s;
      this.w += s;
      return this;
    }
    /**
     * Adds the given vectors and stores the result in this instance.
     *
     * @param {Vector4} a - The first vector.
     * @param {Vector4} b - The second vector.
     * @return {Vector4} A reference to this vector.
     */
    addVectors(a, b) {
      this.x = a.x + b.x;
      this.y = a.y + b.y;
      this.z = a.z + b.z;
      this.w = a.w + b.w;
      return this;
    }
    /**
     * Adds the given vector scaled by the given factor to this instance.
     *
     * @param {Vector4} v - The vector.
     * @param {number} s - The factor that scales `v`.
     * @return {Vector4} A reference to this vector.
     */
    addScaledVector(v, s) {
      this.x += v.x * s;
      this.y += v.y * s;
      this.z += v.z * s;
      this.w += v.w * s;
      return this;
    }
    /**
     * Subtracts the given vector from this instance.
     *
     * @param {Vector4} v - The vector to subtract.
     * @return {Vector4} A reference to this vector.
     */
    sub(v) {
      this.x -= v.x;
      this.y -= v.y;
      this.z -= v.z;
      this.w -= v.w;
      return this;
    }
    /**
     * Subtracts the given scalar value from all components of this instance.
     *
     * @param {number} s - The scalar to subtract.
     * @return {Vector4} A reference to this vector.
     */
    subScalar(s) {
      this.x -= s;
      this.y -= s;
      this.z -= s;
      this.w -= s;
      return this;
    }
    /**
     * Subtracts the given vectors and stores the result in this instance.
     *
     * @param {Vector4} a - The first vector.
     * @param {Vector4} b - The second vector.
     * @return {Vector4} A reference to this vector.
     */
    subVectors(a, b) {
      this.x = a.x - b.x;
      this.y = a.y - b.y;
      this.z = a.z - b.z;
      this.w = a.w - b.w;
      return this;
    }
    /**
     * Multiplies the given vector with this instance.
     *
     * @param {Vector4} v - The vector to multiply.
     * @return {Vector4} A reference to this vector.
     */
    multiply(v) {
      this.x *= v.x;
      this.y *= v.y;
      this.z *= v.z;
      this.w *= v.w;
      return this;
    }
    /**
     * Multiplies the given scalar value with all components of this instance.
     *
     * @param {number} scalar - The scalar to multiply.
     * @return {Vector4} A reference to this vector.
     */
    multiplyScalar(scalar) {
      this.x *= scalar;
      this.y *= scalar;
      this.z *= scalar;
      this.w *= scalar;
      return this;
    }
    /**
     * Multiplies this vector with the given 4x4 matrix.
     *
     * @param {Matrix4} m - The 4x4 matrix.
     * @return {Vector4} A reference to this vector.
     */
    applyMatrix4(m2) {
      const x = this.x, y = this.y, z = this.z, w2 = this.w;
      const e = m2.elements;
      this.x = e[0] * x + e[4] * y + e[8] * z + e[12] * w2;
      this.y = e[1] * x + e[5] * y + e[9] * z + e[13] * w2;
      this.z = e[2] * x + e[6] * y + e[10] * z + e[14] * w2;
      this.w = e[3] * x + e[7] * y + e[11] * z + e[15] * w2;
      return this;
    }
    /**
     * Divides this instance by the given vector.
     *
     * @param {Vector4} v - The vector to divide.
     * @return {Vector4} A reference to this vector.
     */
    divide(v) {
      this.x /= v.x;
      this.y /= v.y;
      this.z /= v.z;
      this.w /= v.w;
      return this;
    }
    /**
     * Divides this vector by the given scalar.
     *
     * @param {number} scalar - The scalar to divide.
     * @return {Vector4} A reference to this vector.
     */
    divideScalar(scalar) {
      return this.multiplyScalar(1 / scalar);
    }
    /**
     * Sets the x, y and z components of this
     * vector to the quaternion's axis and w to the angle.
     *
     * @param {Quaternion} q - The Quaternion to set.
     * @return {Vector4} A reference to this vector.
     */
    setAxisAngleFromQuaternion(q) {
      this.w = 2 * Math.acos(q.w);
      const s = Math.sqrt(1 - q.w * q.w);
      if (s < 1e-4) {
        this.x = 1;
        this.y = 0;
        this.z = 0;
      } else {
        this.x = q.x / s;
        this.y = q.y / s;
        this.z = q.z / s;
      }
      return this;
    }
    /**
     * Sets the x, y and z components of this
     * vector to the axis of rotation and w to the angle.
     *
     * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
     * @return {Vector4} A reference to this vector.
     */
    setAxisAngleFromRotationMatrix(m2) {
      let angle, x, y, z;
      const epsilon = 0.01, epsilon2 = 0.1, te = m2.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10];
      if (Math.abs(m12 - m21) < epsilon && Math.abs(m13 - m31) < epsilon && Math.abs(m23 - m32) < epsilon) {
        if (Math.abs(m12 + m21) < epsilon2 && Math.abs(m13 + m31) < epsilon2 && Math.abs(m23 + m32) < epsilon2 && Math.abs(m11 + m22 + m33 - 3) < epsilon2) {
          this.set(1, 0, 0, 0);
          return this;
        }
        angle = Math.PI;
        const xx = (m11 + 1) / 2;
        const yy = (m22 + 1) / 2;
        const zz = (m33 + 1) / 2;
        const xy = (m12 + m21) / 4;
        const xz = (m13 + m31) / 4;
        const yz = (m23 + m32) / 4;
        if (xx > yy && xx > zz) {
          if (xx < epsilon) {
            x = 0;
            y = 0.707106781;
            z = 0.707106781;
          } else {
            x = Math.sqrt(xx);
            y = xy / x;
            z = xz / x;
          }
        } else if (yy > zz) {
          if (yy < epsilon) {
            x = 0.707106781;
            y = 0;
            z = 0.707106781;
          } else {
            y = Math.sqrt(yy);
            x = xy / y;
            z = yz / y;
          }
        } else {
          if (zz < epsilon) {
            x = 0.707106781;
            y = 0.707106781;
            z = 0;
          } else {
            z = Math.sqrt(zz);
            x = xz / z;
            y = yz / z;
          }
        }
        this.set(x, y, z, angle);
        return this;
      }
      let s = Math.sqrt((m32 - m23) * (m32 - m23) + (m13 - m31) * (m13 - m31) + (m21 - m12) * (m21 - m12));
      if (Math.abs(s) < 1e-3) s = 1;
      this.x = (m32 - m23) / s;
      this.y = (m13 - m31) / s;
      this.z = (m21 - m12) / s;
      this.w = Math.acos((m11 + m22 + m33 - 1) / 2);
      return this;
    }
    /**
     * Sets the vector components to the position elements of the
     * given transformation matrix.
     *
     * @param {Matrix4} m - The 4x4 matrix.
     * @return {Vector4} A reference to this vector.
     */
    setFromMatrixPosition(m2) {
      const e = m2.elements;
      this.x = e[12];
      this.y = e[13];
      this.z = e[14];
      this.w = e[15];
      return this;
    }
    /**
     * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
     * value, replace that value with the corresponding min value.
     *
     * @param {Vector4} v - The vector.
     * @return {Vector4} A reference to this vector.
     */
    min(v) {
      this.x = Math.min(this.x, v.x);
      this.y = Math.min(this.y, v.y);
      this.z = Math.min(this.z, v.z);
      this.w = Math.min(this.w, v.w);
      return this;
    }
    /**
     * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
     * value, replace that value with the corresponding max value.
     *
     * @param {Vector4} v - The vector.
     * @return {Vector4} A reference to this vector.
     */
    max(v) {
      this.x = Math.max(this.x, v.x);
      this.y = Math.max(this.y, v.y);
      this.z = Math.max(this.z, v.z);
      this.w = Math.max(this.w, v.w);
      return this;
    }
    /**
     * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
     * value, it is replaced by the corresponding value.
     * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
     * it is replaced by the corresponding value.
     *
     * @param {Vector4} min - The minimum x, y and z values.
     * @param {Vector4} max - The maximum x, y and z values in the desired range.
     * @return {Vector4} A reference to this vector.
     */
    clamp(min, max) {
      this.x = clamp(this.x, min.x, max.x);
      this.y = clamp(this.y, min.y, max.y);
      this.z = clamp(this.z, min.z, max.z);
      this.w = clamp(this.w, min.w, max.w);
      return this;
    }
    /**
     * If this vector's x, y, z or w values are greater than the max value, they are
     * replaced by the max value.
     * If this vector's x, y, z or w values are less than the min value, they are
     * replaced by the min value.
     *
     * @param {number} minVal - The minimum value the components will be clamped to.
     * @param {number} maxVal - The maximum value the components will be clamped to.
     * @return {Vector4} A reference to this vector.
     */
    clampScalar(minVal, maxVal) {
      this.x = clamp(this.x, minVal, maxVal);
      this.y = clamp(this.y, minVal, maxVal);
      this.z = clamp(this.z, minVal, maxVal);
      this.w = clamp(this.w, minVal, maxVal);
      return this;
    }
    /**
     * If this vector's length is greater than the max value, it is replaced by
     * the max value.
     * If this vector's length is less than the min value, it is replaced by the
     * min value.
     *
     * @param {number} min - The minimum value the vector length will be clamped to.
     * @param {number} max - The maximum value the vector length will be clamped to.
     * @return {Vector4} A reference to this vector.
     */
    clampLength(min, max) {
      const length = this.length();
      return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
    }
    /**
     * The components of this vector are rounded down to the nearest integer value.
     *
     * @return {Vector4} A reference to this vector.
     */
    floor() {
      this.x = Math.floor(this.x);
      this.y = Math.floor(this.y);
      this.z = Math.floor(this.z);
      this.w = Math.floor(this.w);
      return this;
    }
    /**
     * The components of this vector are rounded up to the nearest integer value.
     *
     * @return {Vector4} A reference to this vector.
     */
    ceil() {
      this.x = Math.ceil(this.x);
      this.y = Math.ceil(this.y);
      this.z = Math.ceil(this.z);
      this.w = Math.ceil(this.w);
      return this;
    }
    /**
     * The components of this vector are rounded to the nearest integer value
     *
     * @return {Vector4} A reference to this vector.
     */
    round() {
      this.x = Math.round(this.x);
      this.y = Math.round(this.y);
      this.z = Math.round(this.z);
      this.w = Math.round(this.w);
      return this;
    }
    /**
     * The components of this vector are rounded towards zero (up if negative,
     * down if positive) to an integer value.
     *
     * @return {Vector4} A reference to this vector.
     */
    roundToZero() {
      this.x = Math.trunc(this.x);
      this.y = Math.trunc(this.y);
      this.z = Math.trunc(this.z);
      this.w = Math.trunc(this.w);
      return this;
    }
    /**
     * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
     *
     * @return {Vector4} A reference to this vector.
     */
    negate() {
      this.x = -this.x;
      this.y = -this.y;
      this.z = -this.z;
      this.w = -this.w;
      return this;
    }
    /**
     * Calculates the dot product of the given vector with this instance.
     *
     * @param {Vector4} v - The vector to compute the dot product with.
     * @return {number} The result of the dot product.
     */
    dot(v) {
      return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
    }
    /**
     * Computes the square of the Euclidean length (straight-line length) from
     * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
     * compare the length squared instead as it is slightly more efficient to calculate.
     *
     * @return {number} The square length of this vector.
     */
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    /**
     * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
     *
     * @return {number} The length of this vector.
     */
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    /**
     * Computes the Manhattan length of this vector.
     *
     * @return {number} The length of this vector.
     */
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    /**
     * Converts this vector to a unit vector - that is, sets it equal to a vector
     * with the same direction as this one, but with a vector length of `1`.
     *
     * @return {Vector4} A reference to this vector.
     */
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    /**
     * Sets this vector to a vector with the same direction as this one, but
     * with the specified length.
     *
     * @param {number} length - The new length of this vector.
     * @return {Vector4} A reference to this vector.
     */
    setLength(length) {
      return this.normalize().multiplyScalar(length);
    }
    /**
     * Linearly interpolates between the given vector and this instance, where
     * alpha is the percent distance along the line - alpha = 0 will be this
     * vector, and alpha = 1 will be the given one.
     *
     * @param {Vector4} v - The vector to interpolate towards.
     * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
     * @return {Vector4} A reference to this vector.
     */
    lerp(v, alpha) {
      this.x += (v.x - this.x) * alpha;
      this.y += (v.y - this.y) * alpha;
      this.z += (v.z - this.z) * alpha;
      this.w += (v.w - this.w) * alpha;
      return this;
    }
    /**
     * Linearly interpolates between the given vectors, where alpha is the percent
     * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
     * be the second one. The result is stored in this instance.
     *
     * @param {Vector4} v1 - The first vector.
     * @param {Vector4} v2 - The second vector.
     * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
     * @return {Vector4} A reference to this vector.
     */
    lerpVectors(v1, v2, alpha) {
      this.x = v1.x + (v2.x - v1.x) * alpha;
      this.y = v1.y + (v2.y - v1.y) * alpha;
      this.z = v1.z + (v2.z - v1.z) * alpha;
      this.w = v1.w + (v2.w - v1.w) * alpha;
      return this;
    }
    /**
     * Returns `true` if this vector is equal with the given one.
     *
     * @param {Vector4} v - The vector to test for equality.
     * @return {boolean} Whether this vector is equal with the given one.
     */
    equals(v) {
      return v.x === this.x && v.y === this.y && v.z === this.z && v.w === this.w;
    }
    /**
     * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
     * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
     *
     * @param {Array<number>} array - An array holding the vector component values.
     * @param {number} [offset=0] - The offset into the array.
     * @return {Vector4} A reference to this vector.
     */
    fromArray(array, offset = 0) {
      this.x = array[offset];
      this.y = array[offset + 1];
      this.z = array[offset + 2];
      this.w = array[offset + 3];
      return this;
    }
    /**
     * Writes the components of this vector to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the vector components.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The vector components.
     */
    toArray(array = [], offset = 0) {
      array[offset] = this.x;
      array[offset + 1] = this.y;
      array[offset + 2] = this.z;
      array[offset + 3] = this.w;
      return array;
    }
    /**
     * Sets the components of this vector from the given buffer attribute.
     *
     * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
     * @param {number} index - The index into the attribute.
     * @return {Vector4} A reference to this vector.
     */
    fromBufferAttribute(attribute, index) {
      this.x = attribute.getX(index);
      this.y = attribute.getY(index);
      this.z = attribute.getZ(index);
      this.w = attribute.getW(index);
      return this;
    }
    /**
     * Sets each component of this vector to a pseudo-random value between `0` and
     * `1`, excluding `1`.
     *
     * @return {Vector4} A reference to this vector.
     */
    random() {
      this.x = Math.random();
      this.y = Math.random();
      this.z = Math.random();
      this.w = Math.random();
      return this;
    }
    *[Symbol.iterator]() {
      yield this.x;
      yield this.y;
      yield this.z;
      yield this.w;
    }
  };
  var Box3 = class {
    /**
     * Constructs a new bounding box.
     *
     * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
     * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
     */
    constructor(min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity)) {
      this.isBox3 = true;
      this.min = min;
      this.max = max;
    }
    /**
     * Sets the lower and upper boundaries of this box.
     * Please note that this method only copies the values from the given objects.
     *
     * @param {Vector3} min - The lower boundary of the box.
     * @param {Vector3} max - The upper boundary of the box.
     * @return {Box3} A reference to this bounding box.
     */
    set(min, max) {
      this.min.copy(min);
      this.max.copy(max);
      return this;
    }
    /**
     * Sets the upper and lower bounds of this box so it encloses the position data
     * in the given array.
     *
     * @param {Array<number>} array - An array holding 3D position data.
     * @return {Box3} A reference to this bounding box.
     */
    setFromArray(array) {
      this.makeEmpty();
      for (let i = 0, il = array.length; i < il; i += 3) {
        this.expandByPoint(_vector$b.fromArray(array, i));
      }
      return this;
    }
    /**
     * Sets the upper and lower bounds of this box so it encloses the position data
     * in the given buffer attribute.
     *
     * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
     * @return {Box3} A reference to this bounding box.
     */
    setFromBufferAttribute(attribute) {
      this.makeEmpty();
      for (let i = 0, il = attribute.count; i < il; i++) {
        this.expandByPoint(_vector$b.fromBufferAttribute(attribute, i));
      }
      return this;
    }
    /**
     * Sets the upper and lower bounds of this box so it encloses the position data
     * in the given array.
     *
     * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
     * @return {Box3} A reference to this bounding box.
     */
    setFromPoints(points) {
      this.makeEmpty();
      for (let i = 0, il = points.length; i < il; i++) {
        this.expandByPoint(points[i]);
      }
      return this;
    }
    /**
     * Centers this box on the given center vector and sets this box's width, height and
     * depth to the given size values.
     *
     * @param {Vector3} center - The center of the box.
     * @param {Vector3} size - The x, y and z dimensions of the box.
     * @return {Box3} A reference to this bounding box.
     */
    setFromCenterAndSize(center, size) {
      const halfSize = _vector$b.copy(size).multiplyScalar(0.5);
      this.min.copy(center).sub(halfSize);
      this.max.copy(center).add(halfSize);
      return this;
    }
    /**
     * Computes the world-axis-aligned bounding box for the given 3D object
     * (including its children), accounting for the object's, and children's,
     * world transforms. The function may result in a larger box than strictly necessary.
     *
     * @param {Object3D} object - The 3D object to compute the bounding box for.
     * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
     * world-axis-aligned bounding box at the expense of more computation.
     * @return {Box3} A reference to this bounding box.
     */
    setFromObject(object, precise = false) {
      this.makeEmpty();
      return this.expandByObject(object, precise);
    }
    /**
     * Returns a new box with copied values from this instance.
     *
     * @return {Box3} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
    /**
     * Copies the values of the given box to this instance.
     *
     * @param {Box3} box - The box to copy.
     * @return {Box3} A reference to this bounding box.
     */
    copy(box) {
      this.min.copy(box.min);
      this.max.copy(box.max);
      return this;
    }
    /**
     * Makes this box empty which means in encloses a zero space in 3D.
     *
     * @return {Box3} A reference to this bounding box.
     */
    makeEmpty() {
      this.min.x = this.min.y = this.min.z = Infinity;
      this.max.x = this.max.y = this.max.z = -Infinity;
      return this;
    }
    /**
     * Returns true if this box includes zero points within its bounds.
     * Note that a box with equal lower and upper bounds still includes one
     * point, the one both bounds share.
     *
     * @return {boolean} Whether this box is empty or not.
     */
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    /**
     * Returns the center point of this box.
     *
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The center point.
     */
    getCenter(target) {
      return this.isEmpty() ? target.set(0, 0, 0) : target.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    /**
     * Returns the dimensions of this box.
     *
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The size.
     */
    getSize(target) {
      return this.isEmpty() ? target.set(0, 0, 0) : target.subVectors(this.max, this.min);
    }
    /**
     * Expands the boundaries of this box to include the given point.
     *
     * @param {Vector3} point - The point that should be included by the bounding box.
     * @return {Box3} A reference to this bounding box.
     */
    expandByPoint(point) {
      this.min.min(point);
      this.max.max(point);
      return this;
    }
    /**
     * Expands this box equilaterally by the given vector. The width of this
     * box will be expanded by the x component of the vector in both
     * directions. The height of this box will be expanded by the y component of
     * the vector in both directions. The depth of this box will be
     * expanded by the z component of the vector in both directions.
     *
     * @param {Vector3} vector - The vector that should expand the bounding box.
     * @return {Box3} A reference to this bounding box.
     */
    expandByVector(vector) {
      this.min.sub(vector);
      this.max.add(vector);
      return this;
    }
    /**
     * Expands each dimension of the box by the given scalar. If negative, the
     * dimensions of the box will be contracted.
     *
     * @param {number} scalar - The scalar value that should expand the bounding box.
     * @return {Box3} A reference to this bounding box.
     */
    expandByScalar(scalar) {
      this.min.addScalar(-scalar);
      this.max.addScalar(scalar);
      return this;
    }
    /**
     * Expands the boundaries of this box to include the given 3D object and
     * its children, accounting for the object's, and children's, world
     * transforms. The function may result in a larger box than strictly
     * necessary (unless the precise parameter is set to true).
     *
     * @param {Object3D} object - The 3D object that should expand the bounding box.
     * @param {boolean} precise - If set to `true`, the method expands the bounding box
     * as little as necessary at the expense of more computation.
     * @return {Box3} A reference to this bounding box.
     */
    expandByObject(object, precise = false) {
      object.updateWorldMatrix(false, false);
      const geometry = object.geometry;
      if (geometry !== void 0) {
        const positionAttribute = geometry.getAttribute("position");
        if (precise === true && positionAttribute !== void 0 && object.isInstancedMesh !== true) {
          for (let i = 0, l = positionAttribute.count; i < l; i++) {
            if (object.isMesh === true) {
              object.getVertexPosition(i, _vector$b);
            } else {
              _vector$b.fromBufferAttribute(positionAttribute, i);
            }
            _vector$b.applyMatrix4(object.matrixWorld);
            this.expandByPoint(_vector$b);
          }
        } else {
          if (object.boundingBox !== void 0) {
            if (object.boundingBox === null) {
              object.computeBoundingBox();
            }
            _box$4.copy(object.boundingBox);
          } else {
            if (geometry.boundingBox === null) {
              geometry.computeBoundingBox();
            }
            _box$4.copy(geometry.boundingBox);
          }
          _box$4.applyMatrix4(object.matrixWorld);
          this.union(_box$4);
        }
      }
      const children = object.children;
      for (let i = 0, l = children.length; i < l; i++) {
        this.expandByObject(children[i], precise);
      }
      return this;
    }
    /**
     * Returns `true` if the given point lies within or on the boundaries of this box.
     *
     * @param {Vector3} point - The point to test.
     * @return {boolean} Whether the bounding box contains the given point or not.
     */
    containsPoint(point) {
      return point.x >= this.min.x && point.x <= this.max.x && point.y >= this.min.y && point.y <= this.max.y && point.z >= this.min.z && point.z <= this.max.z;
    }
    /**
     * Returns `true` if this bounding box includes the entirety of the given bounding box.
     * If this box and the given one are identical, this function also returns `true`.
     *
     * @param {Box3} box - The bounding box to test.
     * @return {boolean} Whether the bounding box contains the given bounding box or not.
     */
    containsBox(box) {
      return this.min.x <= box.min.x && box.max.x <= this.max.x && this.min.y <= box.min.y && box.max.y <= this.max.y && this.min.z <= box.min.z && box.max.z <= this.max.z;
    }
    /**
     * Returns a point as a proportion of this box's width, height and depth.
     *
     * @param {Vector3} point - A point in 3D space.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} A point as a proportion of this box's width, height and depth.
     */
    getParameter(point, target) {
      return target.set(
        (point.x - this.min.x) / (this.max.x - this.min.x),
        (point.y - this.min.y) / (this.max.y - this.min.y),
        (point.z - this.min.z) / (this.max.z - this.min.z)
      );
    }
    /**
     * Returns `true` if the given bounding box intersects with this bounding box.
     *
     * @param {Box3} box - The bounding box to test.
     * @return {boolean} Whether the given bounding box intersects with this bounding box.
     */
    intersectsBox(box) {
      return box.max.x >= this.min.x && box.min.x <= this.max.x && box.max.y >= this.min.y && box.min.y <= this.max.y && box.max.z >= this.min.z && box.min.z <= this.max.z;
    }
    /**
     * Returns `true` if the given bounding sphere intersects with this bounding box.
     *
     * @param {Sphere} sphere - The bounding sphere to test.
     * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
     */
    intersectsSphere(sphere) {
      this.clampPoint(sphere.center, _vector$b);
      return _vector$b.distanceToSquared(sphere.center) <= sphere.radius * sphere.radius;
    }
    /**
     * Returns `true` if the given plane intersects with this bounding box.
     *
     * @param {Plane} plane - The plane to test.
     * @return {boolean} Whether the given plane intersects with this bounding box.
     */
    intersectsPlane(plane) {
      let min, max;
      if (plane.normal.x > 0) {
        min = plane.normal.x * this.min.x;
        max = plane.normal.x * this.max.x;
      } else {
        min = plane.normal.x * this.max.x;
        max = plane.normal.x * this.min.x;
      }
      if (plane.normal.y > 0) {
        min += plane.normal.y * this.min.y;
        max += plane.normal.y * this.max.y;
      } else {
        min += plane.normal.y * this.max.y;
        max += plane.normal.y * this.min.y;
      }
      if (plane.normal.z > 0) {
        min += plane.normal.z * this.min.z;
        max += plane.normal.z * this.max.z;
      } else {
        min += plane.normal.z * this.max.z;
        max += plane.normal.z * this.min.z;
      }
      return min <= -plane.constant && max >= -plane.constant;
    }
    /**
     * Returns `true` if the given triangle intersects with this bounding box.
     *
     * @param {Triangle} triangle - The triangle to test.
     * @return {boolean} Whether the given triangle intersects with this bounding box.
     */
    intersectsTriangle(triangle) {
      if (this.isEmpty()) {
        return false;
      }
      this.getCenter(_center);
      _extents.subVectors(this.max, _center);
      _v0$2.subVectors(triangle.a, _center);
      _v1$7.subVectors(triangle.b, _center);
      _v2$4.subVectors(triangle.c, _center);
      _f0.subVectors(_v1$7, _v0$2);
      _f1.subVectors(_v2$4, _v1$7);
      _f2.subVectors(_v0$2, _v2$4);
      let axes = [
        0,
        -_f0.z,
        _f0.y,
        0,
        -_f1.z,
        _f1.y,
        0,
        -_f2.z,
        _f2.y,
        _f0.z,
        0,
        -_f0.x,
        _f1.z,
        0,
        -_f1.x,
        _f2.z,
        0,
        -_f2.x,
        -_f0.y,
        _f0.x,
        0,
        -_f1.y,
        _f1.x,
        0,
        -_f2.y,
        _f2.x,
        0
      ];
      if (!satForAxes(axes, _v0$2, _v1$7, _v2$4, _extents)) {
        return false;
      }
      axes = [1, 0, 0, 0, 1, 0, 0, 0, 1];
      if (!satForAxes(axes, _v0$2, _v1$7, _v2$4, _extents)) {
        return false;
      }
      _triangleNormal.crossVectors(_f0, _f1);
      axes = [_triangleNormal.x, _triangleNormal.y, _triangleNormal.z];
      return satForAxes(axes, _v0$2, _v1$7, _v2$4, _extents);
    }
    /**
     * Clamps the given point within the bounds of this box.
     *
     * @param {Vector3} point - The point to clamp.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The clamped point.
     */
    clampPoint(point, target) {
      return target.copy(point).clamp(this.min, this.max);
    }
    /**
     * Returns the euclidean distance from any edge of this box to the specified point. If
     * the given point lies inside of this box, the distance will be `0`.
     *
     * @param {Vector3} point - The point to compute the distance to.
     * @return {number} The euclidean distance.
     */
    distanceToPoint(point) {
      return this.clampPoint(point, _vector$b).distanceTo(point);
    }
    /**
     * Returns a bounding sphere that encloses this bounding box.
     *
     * @param {Sphere} target - The target sphere that is used to store the method's result.
     * @return {Sphere} The bounding sphere that encloses this bounding box.
     */
    getBoundingSphere(target) {
      if (this.isEmpty()) {
        target.makeEmpty();
      } else {
        this.getCenter(target.center);
        target.radius = this.getSize(_vector$b).length() * 0.5;
      }
      return target;
    }
    /**
     * Computes the intersection of this bounding box and the given one, setting the upper
     * bound of this box to the lesser of the two boxes' upper bounds and the
     * lower bound of this box to the greater of the two boxes' lower bounds. If
     * there's no overlap, makes this box empty.
     *
     * @param {Box3} box - The bounding box to intersect with.
     * @return {Box3} A reference to this bounding box.
     */
    intersect(box) {
      this.min.max(box.min);
      this.max.min(box.max);
      if (this.isEmpty()) this.makeEmpty();
      return this;
    }
    /**
     * Computes the union of this box and another and the given one, setting the upper
     * bound of this box to the greater of the two boxes' upper bounds and the
     * lower bound of this box to the lesser of the two boxes' lower bounds.
     *
     * @param {Box3} box - The bounding box that will be unioned with this instance.
     * @return {Box3} A reference to this bounding box.
     */
    union(box) {
      this.min.min(box.min);
      this.max.max(box.max);
      return this;
    }
    /**
     * Transforms this bounding box by the given 4x4 transformation matrix.
     *
     * @param {Matrix4} matrix - The transformation matrix.
     * @return {Box3} A reference to this bounding box.
     */
    applyMatrix4(matrix) {
      if (this.isEmpty()) return this;
      _points[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(matrix);
      _points[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(matrix);
      _points[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(matrix);
      _points[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(matrix);
      _points[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(matrix);
      _points[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(matrix);
      _points[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(matrix);
      _points[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(matrix);
      this.setFromPoints(_points);
      return this;
    }
    /**
     * Adds the given offset to both the upper and lower bounds of this bounding box,
     * effectively moving it in 3D space.
     *
     * @param {Vector3} offset - The offset that should be used to translate the bounding box.
     * @return {Box3} A reference to this bounding box.
     */
    translate(offset) {
      this.min.add(offset);
      this.max.add(offset);
      return this;
    }
    /**
     * Returns `true` if this bounding box is equal with the given one.
     *
     * @param {Box3} box - The box to test for equality.
     * @return {boolean} Whether this bounding box is equal with the given one.
     */
    equals(box) {
      return box.min.equals(this.min) && box.max.equals(this.max);
    }
    /**
     * Returns a serialized structure of the bounding box.
     *
     * @return {Object} Serialized structure with fields representing the object state.
     */
    toJSON() {
      return {
        min: this.min.toArray(),
        max: this.max.toArray()
      };
    }
    /**
     * Returns a serialized structure of the bounding box.
     *
     * @param {Object} json - The serialized json to set the box from.
     * @return {Box3} A reference to this bounding box.
     */
    fromJSON(json) {
      this.min.fromArray(json.min);
      this.max.fromArray(json.max);
      return this;
    }
  };
  var _points = [
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3(),
    /* @__PURE__ */ new Vector3()
  ];
  var _vector$b = /* @__PURE__ */ new Vector3();
  var _box$4 = /* @__PURE__ */ new Box3();
  var _v0$2 = /* @__PURE__ */ new Vector3();
  var _v1$7 = /* @__PURE__ */ new Vector3();
  var _v2$4 = /* @__PURE__ */ new Vector3();
  var _f0 = /* @__PURE__ */ new Vector3();
  var _f1 = /* @__PURE__ */ new Vector3();
  var _f2 = /* @__PURE__ */ new Vector3();
  var _center = /* @__PURE__ */ new Vector3();
  var _extents = /* @__PURE__ */ new Vector3();
  var _triangleNormal = /* @__PURE__ */ new Vector3();
  var _testAxis = /* @__PURE__ */ new Vector3();
  function satForAxes(axes, v0, v1, v2, extents) {
    for (let i = 0, j = axes.length - 3; i <= j; i += 3) {
      _testAxis.fromArray(axes, i);
      const r = extents.x * Math.abs(_testAxis.x) + extents.y * Math.abs(_testAxis.y) + extents.z * Math.abs(_testAxis.z);
      const p0 = v0.dot(_testAxis);
      const p1 = v1.dot(_testAxis);
      const p2 = v2.dot(_testAxis);
      if (Math.max(-Math.max(p0, p1, p2), Math.min(p0, p1, p2)) > r) {
        return false;
      }
    }
    return true;
  }
  var _box$3 = /* @__PURE__ */ new Box3();
  var _v1$6 = /* @__PURE__ */ new Vector3();
  var _v2$3 = /* @__PURE__ */ new Vector3();
  var Sphere = class {
    /**
     * Constructs a new sphere.
     *
     * @param {Vector3} [center=(0,0,0)] - The center of the sphere
     * @param {number} [radius=-1] - The radius of the sphere.
     */
    constructor(center = new Vector3(), radius = -1) {
      this.isSphere = true;
      this.center = center;
      this.radius = radius;
    }
    /**
     * Sets the sphere's components by copying the given values.
     *
     * @param {Vector3} center - The center.
     * @param {number} radius - The radius.
     * @return {Sphere} A reference to this sphere.
     */
    set(center, radius) {
      this.center.copy(center);
      this.radius = radius;
      return this;
    }
    /**
     * Computes the minimum bounding sphere for list of points.
     * If the optional center point is given, it is used as the sphere's
     * center. Otherwise, the center of the axis-aligned bounding box
     * encompassing the points is calculated.
     *
     * @param {Array<Vector3>} points - A list of points in 3D space.
     * @param {Vector3} [optionalCenter] - The center of the sphere.
     * @return {Sphere} A reference to this sphere.
     */
    setFromPoints(points, optionalCenter) {
      const center = this.center;
      if (optionalCenter !== void 0) {
        center.copy(optionalCenter);
      } else {
        _box$3.setFromPoints(points).getCenter(center);
      }
      let maxRadiusSq = 0;
      for (let i = 0, il = points.length; i < il; i++) {
        maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(points[i]));
      }
      this.radius = Math.sqrt(maxRadiusSq);
      return this;
    }
    /**
     * Copies the values of the given sphere to this instance.
     *
     * @param {Sphere} sphere - The sphere to copy.
     * @return {Sphere} A reference to this sphere.
     */
    copy(sphere) {
      this.center.copy(sphere.center);
      this.radius = sphere.radius;
      return this;
    }
    /**
     * Returns `true` if the sphere is empty (the radius set to a negative number).
     *
     * Spheres with a radius of `0` contain only their center point and are not
     * considered to be empty.
     *
     * @return {boolean} Whether this sphere is empty or not.
     */
    isEmpty() {
      return this.radius < 0;
    }
    /**
     * Makes this sphere empty which means in encloses a zero space in 3D.
     *
     * @return {Sphere} A reference to this sphere.
     */
    makeEmpty() {
      this.center.set(0, 0, 0);
      this.radius = -1;
      return this;
    }
    /**
     * Returns `true` if this sphere contains the given point inclusive of
     * the surface of the sphere.
     *
     * @param {Vector3} point - The point to check.
     * @return {boolean} Whether this sphere contains the given point or not.
     */
    containsPoint(point) {
      return point.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    /**
     * Returns the closest distance from the boundary of the sphere to the
     * given point. If the sphere contains the point, the distance will
     * be negative.
     *
     * @param {Vector3} point - The point to compute the distance to.
     * @return {number} The distance to the point.
     */
    distanceToPoint(point) {
      return point.distanceTo(this.center) - this.radius;
    }
    /**
     * Returns `true` if this sphere intersects with the given one.
     *
     * @param {Sphere} sphere - The sphere to test.
     * @return {boolean} Whether this sphere intersects with the given one or not.
     */
    intersectsSphere(sphere) {
      const radiusSum = this.radius + sphere.radius;
      return sphere.center.distanceToSquared(this.center) <= radiusSum * radiusSum;
    }
    /**
     * Returns `true` if this sphere intersects with the given box.
     *
     * @param {Box3} box - The box to test.
     * @return {boolean} Whether this sphere intersects with the given box or not.
     */
    intersectsBox(box) {
      return box.intersectsSphere(this);
    }
    /**
     * Returns `true` if this sphere intersects with the given plane.
     *
     * @param {Plane} plane - The plane to test.
     * @return {boolean} Whether this sphere intersects with the given plane or not.
     */
    intersectsPlane(plane) {
      return Math.abs(plane.distanceToPoint(this.center)) <= this.radius;
    }
    /**
     * Clamps a point within the sphere. If the point is outside the sphere, it
     * will clamp it to the closest point on the edge of the sphere. Points
     * already inside the sphere will not be affected.
     *
     * @param {Vector3} point - The plane to clamp.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The clamped point.
     */
    clampPoint(point, target) {
      const deltaLengthSq = this.center.distanceToSquared(point);
      target.copy(point);
      if (deltaLengthSq > this.radius * this.radius) {
        target.sub(this.center).normalize();
        target.multiplyScalar(this.radius).add(this.center);
      }
      return target;
    }
    /**
     * Returns a bounding box that encloses this sphere.
     *
     * @param {Box3} target - The target box that is used to store the method's result.
     * @return {Box3} The bounding box that encloses this sphere.
     */
    getBoundingBox(target) {
      if (this.isEmpty()) {
        target.makeEmpty();
        return target;
      }
      target.set(this.center, this.center);
      target.expandByScalar(this.radius);
      return target;
    }
    /**
     * Transforms this sphere with the given 4x4 transformation matrix.
     *
     * @param {Matrix4} matrix - The transformation matrix.
     * @return {Sphere} A reference to this sphere.
     */
    applyMatrix4(matrix) {
      this.center.applyMatrix4(matrix);
      this.radius = this.radius * matrix.getMaxScaleOnAxis();
      return this;
    }
    /**
     * Translates the sphere's center by the given offset.
     *
     * @param {Vector3} offset - The offset.
     * @return {Sphere} A reference to this sphere.
     */
    translate(offset) {
      this.center.add(offset);
      return this;
    }
    /**
     * Expands the boundaries of this sphere to include the given point.
     *
     * @param {Vector3} point - The point to include.
     * @return {Sphere} A reference to this sphere.
     */
    expandByPoint(point) {
      if (this.isEmpty()) {
        this.center.copy(point);
        this.radius = 0;
        return this;
      }
      _v1$6.subVectors(point, this.center);
      const lengthSq = _v1$6.lengthSq();
      if (lengthSq > this.radius * this.radius) {
        const length = Math.sqrt(lengthSq);
        const delta = (length - this.radius) * 0.5;
        this.center.addScaledVector(_v1$6, delta / length);
        this.radius += delta;
      }
      return this;
    }
    /**
     * Expands this sphere to enclose both the original sphere and the given sphere.
     *
     * @param {Sphere} sphere - The sphere to include.
     * @return {Sphere} A reference to this sphere.
     */
    union(sphere) {
      if (sphere.isEmpty()) {
        return this;
      }
      if (this.isEmpty()) {
        this.copy(sphere);
        return this;
      }
      if (this.center.equals(sphere.center) === true) {
        this.radius = Math.max(this.radius, sphere.radius);
      } else {
        _v2$3.subVectors(sphere.center, this.center).setLength(sphere.radius);
        this.expandByPoint(_v1$6.copy(sphere.center).add(_v2$3));
        this.expandByPoint(_v1$6.copy(sphere.center).sub(_v2$3));
      }
      return this;
    }
    /**
     * Returns `true` if this sphere is equal with the given one.
     *
     * @param {Sphere} sphere - The sphere to test for equality.
     * @return {boolean} Whether this bounding sphere is equal with the given one.
     */
    equals(sphere) {
      return sphere.center.equals(this.center) && sphere.radius === this.radius;
    }
    /**
     * Returns a new sphere with copied values from this instance.
     *
     * @return {Sphere} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
    /**
     * Returns a serialized structure of the bounding sphere.
     *
     * @return {Object} Serialized structure with fields representing the object state.
     */
    toJSON() {
      return {
        radius: this.radius,
        center: this.center.toArray()
      };
    }
    /**
     * Returns a serialized structure of the bounding sphere.
     *
     * @param {Object} json - The serialized json to set the sphere from.
     * @return {Box3} A reference to this bounding sphere.
     */
    fromJSON(json) {
      this.radius = json.radius;
      this.center.fromArray(json.center);
      return this;
    }
  };
  var _vector$a = /* @__PURE__ */ new Vector3();
  var _segCenter = /* @__PURE__ */ new Vector3();
  var _segDir = /* @__PURE__ */ new Vector3();
  var _diff = /* @__PURE__ */ new Vector3();
  var _edge1 = /* @__PURE__ */ new Vector3();
  var _edge2 = /* @__PURE__ */ new Vector3();
  var _normal$1 = /* @__PURE__ */ new Vector3();
  var Ray = class {
    /**
     * Constructs a new ray.
     *
     * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
     * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
     */
    constructor(origin = new Vector3(), direction = new Vector3(0, 0, -1)) {
      this.origin = origin;
      this.direction = direction;
    }
    /**
     * Sets the ray's components by copying the given values.
     *
     * @param {Vector3} origin - The origin.
     * @param {Vector3} direction - The direction.
     * @return {Ray} A reference to this ray.
     */
    set(origin, direction) {
      this.origin.copy(origin);
      this.direction.copy(direction);
      return this;
    }
    /**
     * Copies the values of the given ray to this instance.
     *
     * @param {Ray} ray - The ray to copy.
     * @return {Ray} A reference to this ray.
     */
    copy(ray) {
      this.origin.copy(ray.origin);
      this.direction.copy(ray.direction);
      return this;
    }
    /**
     * Returns a vector that is located at a given distance along this ray.
     *
     * @param {number} t - The distance along the ray to retrieve a position for.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} A position on the ray.
     */
    at(t, target) {
      return target.copy(this.origin).addScaledVector(this.direction, t);
    }
    /**
     * Adjusts the direction of the ray to point at the given vector in world space.
     *
     * @param {Vector3} v - The target position.
     * @return {Ray} A reference to this ray.
     */
    lookAt(v) {
      this.direction.copy(v).sub(this.origin).normalize();
      return this;
    }
    /**
     * Shift the origin of this ray along its direction by the given distance.
     *
     * @param {number} t - The distance along the ray to interpolate.
     * @return {Ray} A reference to this ray.
     */
    recast(t) {
      this.origin.copy(this.at(t, _vector$a));
      return this;
    }
    /**
     * Returns the point along this ray that is closest to the given point.
     *
     * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The closest point on this ray.
     */
    closestPointToPoint(point, target) {
      target.subVectors(point, this.origin);
      const directionDistance = target.dot(this.direction);
      if (directionDistance < 0) {
        return target.copy(this.origin);
      }
      return target.copy(this.origin).addScaledVector(this.direction, directionDistance);
    }
    /**
     * Returns the distance of the closest approach between this ray and the given point.
     *
     * @param {Vector3} point - A point in 3D space to compute the distance to.
     * @return {number} The distance.
     */
    distanceToPoint(point) {
      return Math.sqrt(this.distanceSqToPoint(point));
    }
    /**
     * Returns the squared distance of the closest approach between this ray and the given point.
     *
     * @param {Vector3} point - A point in 3D space to compute the distance to.
     * @return {number} The squared distance.
     */
    distanceSqToPoint(point) {
      const directionDistance = _vector$a.subVectors(point, this.origin).dot(this.direction);
      if (directionDistance < 0) {
        return this.origin.distanceToSquared(point);
      }
      _vector$a.copy(this.origin).addScaledVector(this.direction, directionDistance);
      return _vector$a.distanceToSquared(point);
    }
    /**
     * Returns the squared distance between this ray and the given line segment.
     *
     * @param {Vector3} v0 - The start point of the line segment.
     * @param {Vector3} v1 - The end point of the line segment.
     * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
     * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
     * @return {number} The squared distance.
     */
    distanceSqToSegment(v0, v1, optionalPointOnRay, optionalPointOnSegment) {
      _segCenter.copy(v0).add(v1).multiplyScalar(0.5);
      _segDir.copy(v1).sub(v0).normalize();
      _diff.copy(this.origin).sub(_segCenter);
      const segExtent = v0.distanceTo(v1) * 0.5;
      const a01 = -this.direction.dot(_segDir);
      const b0 = _diff.dot(this.direction);
      const b1 = -_diff.dot(_segDir);
      const c = _diff.lengthSq();
      const det = Math.abs(1 - a01 * a01);
      let s0, s1, sqrDist, extDet;
      if (det > 0) {
        s0 = a01 * b1 - b0;
        s1 = a01 * b0 - b1;
        extDet = segExtent * det;
        if (s0 >= 0) {
          if (s1 >= -extDet) {
            if (s1 <= extDet) {
              const invDet = 1 / det;
              s0 *= invDet;
              s1 *= invDet;
              sqrDist = s0 * (s0 + a01 * s1 + 2 * b0) + s1 * (a01 * s0 + s1 + 2 * b1) + c;
            } else {
              s1 = segExtent;
              s0 = Math.max(0, -(a01 * s1 + b0));
              sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
            }
          } else {
            s1 = -segExtent;
            s0 = Math.max(0, -(a01 * s1 + b0));
            sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
          }
        } else {
          if (s1 <= -extDet) {
            s0 = Math.max(0, -(-a01 * segExtent + b0));
            s1 = s0 > 0 ? -segExtent : Math.min(Math.max(-segExtent, -b1), segExtent);
            sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
          } else if (s1 <= extDet) {
            s0 = 0;
            s1 = Math.min(Math.max(-segExtent, -b1), segExtent);
            sqrDist = s1 * (s1 + 2 * b1) + c;
          } else {
            s0 = Math.max(0, -(a01 * segExtent + b0));
            s1 = s0 > 0 ? segExtent : Math.min(Math.max(-segExtent, -b1), segExtent);
            sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
          }
        }
      } else {
        s1 = a01 > 0 ? -segExtent : segExtent;
        s0 = Math.max(0, -(a01 * s1 + b0));
        sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
      }
      if (optionalPointOnRay) {
        optionalPointOnRay.copy(this.origin).addScaledVector(this.direction, s0);
      }
      if (optionalPointOnSegment) {
        optionalPointOnSegment.copy(_segCenter).addScaledVector(_segDir, s1);
      }
      return sqrDist;
    }
    /**
     * Intersects this ray with the given sphere, returning the intersection
     * point or `null` if there is no intersection.
     *
     * @param {Sphere} sphere - The sphere to intersect.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The intersection point.
     */
    intersectSphere(sphere, target) {
      _vector$a.subVectors(sphere.center, this.origin);
      const tca = _vector$a.dot(this.direction);
      const d2 = _vector$a.dot(_vector$a) - tca * tca;
      const radius2 = sphere.radius * sphere.radius;
      if (d2 > radius2) return null;
      const thc = Math.sqrt(radius2 - d2);
      const t0 = tca - thc;
      const t1 = tca + thc;
      if (t1 < 0) return null;
      if (t0 < 0) return this.at(t1, target);
      return this.at(t0, target);
    }
    /**
     * Returns `true` if this ray intersects with the given sphere.
     *
     * @param {Sphere} sphere - The sphere to intersect.
     * @return {boolean} Whether this ray intersects with the given sphere or not.
     */
    intersectsSphere(sphere) {
      if (sphere.radius < 0) return false;
      return this.distanceSqToPoint(sphere.center) <= sphere.radius * sphere.radius;
    }
    /**
     * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
     * does not intersect with the plane.
     *
     * @param {Plane} plane - The plane to compute the distance to.
     * @return {?number} Whether this ray intersects with the given sphere or not.
     */
    distanceToPlane(plane) {
      const denominator = plane.normal.dot(this.direction);
      if (denominator === 0) {
        if (plane.distanceToPoint(this.origin) === 0) {
          return 0;
        }
        return null;
      }
      const t = -(this.origin.dot(plane.normal) + plane.constant) / denominator;
      return t >= 0 ? t : null;
    }
    /**
     * Intersects this ray with the given plane, returning the intersection
     * point or `null` if there is no intersection.
     *
     * @param {Plane} plane - The plane to intersect.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The intersection point.
     */
    intersectPlane(plane, target) {
      const t = this.distanceToPlane(plane);
      if (t === null) {
        return null;
      }
      return this.at(t, target);
    }
    /**
     * Returns `true` if this ray intersects with the given plane.
     *
     * @param {Plane} plane - The plane to intersect.
     * @return {boolean} Whether this ray intersects with the given plane or not.
     */
    intersectsPlane(plane) {
      const distToPoint = plane.distanceToPoint(this.origin);
      if (distToPoint === 0) {
        return true;
      }
      const denominator = plane.normal.dot(this.direction);
      if (denominator * distToPoint < 0) {
        return true;
      }
      return false;
    }
    /**
     * Intersects this ray with the given bounding box, returning the intersection
     * point or `null` if there is no intersection.
     *
     * @param {Box3} box - The box to intersect.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The intersection point.
     */
    intersectBox(box, target) {
      let tmin, tmax, tymin, tymax, tzmin, tzmax;
      const invdirx = 1 / this.direction.x, invdiry = 1 / this.direction.y, invdirz = 1 / this.direction.z;
      const origin = this.origin;
      if (invdirx >= 0) {
        tmin = (box.min.x - origin.x) * invdirx;
        tmax = (box.max.x - origin.x) * invdirx;
      } else {
        tmin = (box.max.x - origin.x) * invdirx;
        tmax = (box.min.x - origin.x) * invdirx;
      }
      if (invdiry >= 0) {
        tymin = (box.min.y - origin.y) * invdiry;
        tymax = (box.max.y - origin.y) * invdiry;
      } else {
        tymin = (box.max.y - origin.y) * invdiry;
        tymax = (box.min.y - origin.y) * invdiry;
      }
      if (tmin > tymax || tymin > tmax) return null;
      if (tymin > tmin || isNaN(tmin)) tmin = tymin;
      if (tymax < tmax || isNaN(tmax)) tmax = tymax;
      if (invdirz >= 0) {
        tzmin = (box.min.z - origin.z) * invdirz;
        tzmax = (box.max.z - origin.z) * invdirz;
      } else {
        tzmin = (box.max.z - origin.z) * invdirz;
        tzmax = (box.min.z - origin.z) * invdirz;
      }
      if (tmin > tzmax || tzmin > tmax) return null;
      if (tzmin > tmin || tmin !== tmin) tmin = tzmin;
      if (tzmax < tmax || tmax !== tmax) tmax = tzmax;
      if (tmax < 0) return null;
      return this.at(tmin >= 0 ? tmin : tmax, target);
    }
    /**
     * Returns `true` if this ray intersects with the given box.
     *
     * @param {Box3} box - The box to intersect.
     * @return {boolean} Whether this ray intersects with the given box or not.
     */
    intersectsBox(box) {
      return this.intersectBox(box, _vector$a) !== null;
    }
    /**
     * Intersects this ray with the given triangle, returning the intersection
     * point or `null` if there is no intersection.
     *
     * @param {Vector3} a - The first vertex of the triangle.
     * @param {Vector3} b - The second vertex of the triangle.
     * @param {Vector3} c - The third vertex of the triangle.
     * @param {boolean} backfaceCulling - Whether to use backface culling or not.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The intersection point.
     */
    intersectTriangle(a, b, c, backfaceCulling, target) {
      _edge1.subVectors(b, a);
      _edge2.subVectors(c, a);
      _normal$1.crossVectors(_edge1, _edge2);
      let DdN = this.direction.dot(_normal$1);
      let sign2;
      if (DdN > 0) {
        if (backfaceCulling) return null;
        sign2 = 1;
      } else if (DdN < 0) {
        sign2 = -1;
        DdN = -DdN;
      } else {
        return null;
      }
      _diff.subVectors(this.origin, a);
      const DdQxE2 = sign2 * this.direction.dot(_edge2.crossVectors(_diff, _edge2));
      if (DdQxE2 < 0) {
        return null;
      }
      const DdE1xQ = sign2 * this.direction.dot(_edge1.cross(_diff));
      if (DdE1xQ < 0) {
        return null;
      }
      if (DdQxE2 + DdE1xQ > DdN) {
        return null;
      }
      const QdN = -sign2 * _diff.dot(_normal$1);
      if (QdN < 0) {
        return null;
      }
      return this.at(QdN / DdN, target);
    }
    /**
     * Transforms this ray with the given 4x4 transformation matrix.
     *
     * @param {Matrix4} matrix4 - The transformation matrix.
     * @return {Ray} A reference to this ray.
     */
    applyMatrix4(matrix4) {
      this.origin.applyMatrix4(matrix4);
      this.direction.transformDirection(matrix4);
      return this;
    }
    /**
     * Returns `true` if this ray is equal with the given one.
     *
     * @param {Ray} ray - The ray to test for equality.
     * @return {boolean} Whether this ray is equal with the given one.
     */
    equals(ray) {
      return ray.origin.equals(this.origin) && ray.direction.equals(this.direction);
    }
    /**
     * Returns a new ray with copied values from this instance.
     *
     * @return {Ray} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var Matrix4 = class _Matrix4 {
    /**
     * Constructs a new 4x4 matrix. The arguments are supposed to be
     * in row-major order. If no arguments are provided, the constructor
     * initializes the matrix as an identity matrix.
     *
     * @param {number} [n11] - 1-1 matrix element.
     * @param {number} [n12] - 1-2 matrix element.
     * @param {number} [n13] - 1-3 matrix element.
     * @param {number} [n14] - 1-4 matrix element.
     * @param {number} [n21] - 2-1 matrix element.
     * @param {number} [n22] - 2-2 matrix element.
     * @param {number} [n23] - 2-3 matrix element.
     * @param {number} [n24] - 2-4 matrix element.
     * @param {number} [n31] - 3-1 matrix element.
     * @param {number} [n32] - 3-2 matrix element.
     * @param {number} [n33] - 3-3 matrix element.
     * @param {number} [n34] - 3-4 matrix element.
     * @param {number} [n41] - 4-1 matrix element.
     * @param {number} [n42] - 4-2 matrix element.
     * @param {number} [n43] - 4-3 matrix element.
     * @param {number} [n44] - 4-4 matrix element.
     */
    constructor(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
      _Matrix4.prototype.isMatrix4 = true;
      this.elements = [
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ];
      if (n11 !== void 0) {
        this.set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44);
      }
    }
    /**
     * Sets the elements of the matrix.The arguments are supposed to be
     * in row-major order.
     *
     * @param {number} [n11] - 1-1 matrix element.
     * @param {number} [n12] - 1-2 matrix element.
     * @param {number} [n13] - 1-3 matrix element.
     * @param {number} [n14] - 1-4 matrix element.
     * @param {number} [n21] - 2-1 matrix element.
     * @param {number} [n22] - 2-2 matrix element.
     * @param {number} [n23] - 2-3 matrix element.
     * @param {number} [n24] - 2-4 matrix element.
     * @param {number} [n31] - 3-1 matrix element.
     * @param {number} [n32] - 3-2 matrix element.
     * @param {number} [n33] - 3-3 matrix element.
     * @param {number} [n34] - 3-4 matrix element.
     * @param {number} [n41] - 4-1 matrix element.
     * @param {number} [n42] - 4-2 matrix element.
     * @param {number} [n43] - 4-3 matrix element.
     * @param {number} [n44] - 4-4 matrix element.
     * @return {Matrix4} A reference to this matrix.
     */
    set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
      const te = this.elements;
      te[0] = n11;
      te[4] = n12;
      te[8] = n13;
      te[12] = n14;
      te[1] = n21;
      te[5] = n22;
      te[9] = n23;
      te[13] = n24;
      te[2] = n31;
      te[6] = n32;
      te[10] = n33;
      te[14] = n34;
      te[3] = n41;
      te[7] = n42;
      te[11] = n43;
      te[15] = n44;
      return this;
    }
    /**
     * Sets this matrix to the 4x4 identity matrix.
     *
     * @return {Matrix4} A reference to this matrix.
     */
    identity() {
      this.set(
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Returns a matrix with copied values from this instance.
     *
     * @return {Matrix4} A clone of this instance.
     */
    clone() {
      return new _Matrix4().fromArray(this.elements);
    }
    /**
     * Copies the values of the given matrix to this instance.
     *
     * @param {Matrix4} m - The matrix to copy.
     * @return {Matrix4} A reference to this matrix.
     */
    copy(m2) {
      const te = this.elements;
      const me = m2.elements;
      te[0] = me[0];
      te[1] = me[1];
      te[2] = me[2];
      te[3] = me[3];
      te[4] = me[4];
      te[5] = me[5];
      te[6] = me[6];
      te[7] = me[7];
      te[8] = me[8];
      te[9] = me[9];
      te[10] = me[10];
      te[11] = me[11];
      te[12] = me[12];
      te[13] = me[13];
      te[14] = me[14];
      te[15] = me[15];
      return this;
    }
    /**
     * Copies the translation component of the given matrix
     * into this matrix's translation component.
     *
     * @param {Matrix4} m - The matrix to copy the translation component.
     * @return {Matrix4} A reference to this matrix.
     */
    copyPosition(m2) {
      const te = this.elements, me = m2.elements;
      te[12] = me[12];
      te[13] = me[13];
      te[14] = me[14];
      return this;
    }
    /**
     * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
     *
     * @param {Matrix3} m - The 3x3 matrix.
     * @return {Matrix4} A reference to this matrix.
     */
    setFromMatrix3(m2) {
      const me = m2.elements;
      this.set(
        me[0],
        me[3],
        me[6],
        0,
        me[1],
        me[4],
        me[7],
        0,
        me[2],
        me[5],
        me[8],
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Extracts the basis of this matrix into the three axis vectors provided.
     *
     * @param {Vector3} xAxis - The basis's x axis.
     * @param {Vector3} yAxis - The basis's y axis.
     * @param {Vector3} zAxis - The basis's z axis.
     * @return {Matrix4} A reference to this matrix.
     */
    extractBasis(xAxis, yAxis, zAxis) {
      xAxis.setFromMatrixColumn(this, 0);
      yAxis.setFromMatrixColumn(this, 1);
      zAxis.setFromMatrixColumn(this, 2);
      return this;
    }
    /**
     * Sets the given basis vectors to this matrix.
     *
     * @param {Vector3} xAxis - The basis's x axis.
     * @param {Vector3} yAxis - The basis's y axis.
     * @param {Vector3} zAxis - The basis's z axis.
     * @return {Matrix4} A reference to this matrix.
     */
    makeBasis(xAxis, yAxis, zAxis) {
      this.set(
        xAxis.x,
        yAxis.x,
        zAxis.x,
        0,
        xAxis.y,
        yAxis.y,
        zAxis.y,
        0,
        xAxis.z,
        yAxis.z,
        zAxis.z,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Extracts the rotation component of the given matrix
     * into this matrix's rotation component.
     *
     * Note: This method does not support reflection matrices.
     *
     * @param {Matrix4} m - The matrix.
     * @return {Matrix4} A reference to this matrix.
     */
    extractRotation(m2) {
      const te = this.elements;
      const me = m2.elements;
      const scaleX = 1 / _v1$5.setFromMatrixColumn(m2, 0).length();
      const scaleY = 1 / _v1$5.setFromMatrixColumn(m2, 1).length();
      const scaleZ = 1 / _v1$5.setFromMatrixColumn(m2, 2).length();
      te[0] = me[0] * scaleX;
      te[1] = me[1] * scaleX;
      te[2] = me[2] * scaleX;
      te[3] = 0;
      te[4] = me[4] * scaleY;
      te[5] = me[5] * scaleY;
      te[6] = me[6] * scaleY;
      te[7] = 0;
      te[8] = me[8] * scaleZ;
      te[9] = me[9] * scaleZ;
      te[10] = me[10] * scaleZ;
      te[11] = 0;
      te[12] = 0;
      te[13] = 0;
      te[14] = 0;
      te[15] = 1;
      return this;
    }
    /**
     * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
     * the rotation specified by the given Euler angles. The rest of
     * the matrix is set to the identity. Depending on the {@link Euler#order},
     * there are six possible outcomes. See [this page]{@link https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix}
     * for a complete list.
     *
     * @param {Euler} euler - The Euler angles.
     * @return {Matrix4} A reference to this matrix.
     */
    makeRotationFromEuler(euler) {
      const te = this.elements;
      const x = euler.x, y = euler.y, z = euler.z;
      const a = Math.cos(x), b = Math.sin(x);
      const c = Math.cos(y), d = Math.sin(y);
      const e = Math.cos(z), f = Math.sin(z);
      if (euler.order === "XYZ") {
        const ae = a * e, af = a * f, be = b * e, bf = b * f;
        te[0] = c * e;
        te[4] = -c * f;
        te[8] = d;
        te[1] = af + be * d;
        te[5] = ae - bf * d;
        te[9] = -b * c;
        te[2] = bf - ae * d;
        te[6] = be + af * d;
        te[10] = a * c;
      } else if (euler.order === "YXZ") {
        const ce = c * e, cf = c * f, de = d * e, df = d * f;
        te[0] = ce + df * b;
        te[4] = de * b - cf;
        te[8] = a * d;
        te[1] = a * f;
        te[5] = a * e;
        te[9] = -b;
        te[2] = cf * b - de;
        te[6] = df + ce * b;
        te[10] = a * c;
      } else if (euler.order === "ZXY") {
        const ce = c * e, cf = c * f, de = d * e, df = d * f;
        te[0] = ce - df * b;
        te[4] = -a * f;
        te[8] = de + cf * b;
        te[1] = cf + de * b;
        te[5] = a * e;
        te[9] = df - ce * b;
        te[2] = -a * d;
        te[6] = b;
        te[10] = a * c;
      } else if (euler.order === "ZYX") {
        const ae = a * e, af = a * f, be = b * e, bf = b * f;
        te[0] = c * e;
        te[4] = be * d - af;
        te[8] = ae * d + bf;
        te[1] = c * f;
        te[5] = bf * d + ae;
        te[9] = af * d - be;
        te[2] = -d;
        te[6] = b * c;
        te[10] = a * c;
      } else if (euler.order === "YZX") {
        const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
        te[0] = c * e;
        te[4] = bd - ac * f;
        te[8] = bc * f + ad;
        te[1] = f;
        te[5] = a * e;
        te[9] = -b * e;
        te[2] = -d * e;
        te[6] = ad * f + bc;
        te[10] = ac - bd * f;
      } else if (euler.order === "XZY") {
        const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
        te[0] = c * e;
        te[4] = -f;
        te[8] = d * e;
        te[1] = ac * f + bd;
        te[5] = a * e;
        te[9] = ad * f - bc;
        te[2] = bc * f - ad;
        te[6] = b * e;
        te[10] = bd * f + ac;
      }
      te[3] = 0;
      te[7] = 0;
      te[11] = 0;
      te[12] = 0;
      te[13] = 0;
      te[14] = 0;
      te[15] = 1;
      return this;
    }
    /**
     * Sets the rotation component of this matrix to the rotation specified by
     * the given Quaternion as outlined [here]{@link https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion}
     * The rest of the matrix is set to the identity.
     *
     * @param {Quaternion} q - The Quaternion.
     * @return {Matrix4} A reference to this matrix.
     */
    makeRotationFromQuaternion(q) {
      return this.compose(_zero, q, _one);
    }
    /**
     * Sets the rotation component of the transformation matrix, looking from `eye` towards
     * `target`, and oriented by the up-direction.
     *
     * @param {Vector3} eye - The eye vector.
     * @param {Vector3} target - The target vector.
     * @param {Vector3} up - The up vector.
     * @return {Matrix4} A reference to this matrix.
     */
    lookAt(eye, target, up) {
      const te = this.elements;
      _z.subVectors(eye, target);
      if (_z.lengthSq() === 0) {
        _z.z = 1;
      }
      _z.normalize();
      _x.crossVectors(up, _z);
      if (_x.lengthSq() === 0) {
        if (Math.abs(up.z) === 1) {
          _z.x += 1e-4;
        } else {
          _z.z += 1e-4;
        }
        _z.normalize();
        _x.crossVectors(up, _z);
      }
      _x.normalize();
      _y.crossVectors(_z, _x);
      te[0] = _x.x;
      te[4] = _y.x;
      te[8] = _z.x;
      te[1] = _x.y;
      te[5] = _y.y;
      te[9] = _z.y;
      te[2] = _x.z;
      te[6] = _y.z;
      te[10] = _z.z;
      return this;
    }
    /**
     * Post-multiplies this matrix by the given 4x4 matrix.
     *
     * @param {Matrix4} m - The matrix to multiply with.
     * @return {Matrix4} A reference to this matrix.
     */
    multiply(m2) {
      return this.multiplyMatrices(this, m2);
    }
    /**
     * Pre-multiplies this matrix by the given 4x4 matrix.
     *
     * @param {Matrix4} m - The matrix to multiply with.
     * @return {Matrix4} A reference to this matrix.
     */
    premultiply(m2) {
      return this.multiplyMatrices(m2, this);
    }
    /**
     * Multiples the given 4x4 matrices and stores the result
     * in this matrix.
     *
     * @param {Matrix4} a - The first matrix.
     * @param {Matrix4} b - The second matrix.
     * @return {Matrix4} A reference to this matrix.
     */
    multiplyMatrices(a, b) {
      const ae = a.elements;
      const be = b.elements;
      const te = this.elements;
      const a11 = ae[0], a12 = ae[4], a13 = ae[8], a14 = ae[12];
      const a21 = ae[1], a22 = ae[5], a23 = ae[9], a24 = ae[13];
      const a31 = ae[2], a32 = ae[6], a33 = ae[10], a34 = ae[14];
      const a41 = ae[3], a42 = ae[7], a43 = ae[11], a44 = ae[15];
      const b11 = be[0], b12 = be[4], b13 = be[8], b14 = be[12];
      const b21 = be[1], b22 = be[5], b23 = be[9], b24 = be[13];
      const b31 = be[2], b32 = be[6], b33 = be[10], b34 = be[14];
      const b41 = be[3], b42 = be[7], b43 = be[11], b44 = be[15];
      te[0] = a11 * b11 + a12 * b21 + a13 * b31 + a14 * b41;
      te[4] = a11 * b12 + a12 * b22 + a13 * b32 + a14 * b42;
      te[8] = a11 * b13 + a12 * b23 + a13 * b33 + a14 * b43;
      te[12] = a11 * b14 + a12 * b24 + a13 * b34 + a14 * b44;
      te[1] = a21 * b11 + a22 * b21 + a23 * b31 + a24 * b41;
      te[5] = a21 * b12 + a22 * b22 + a23 * b32 + a24 * b42;
      te[9] = a21 * b13 + a22 * b23 + a23 * b33 + a24 * b43;
      te[13] = a21 * b14 + a22 * b24 + a23 * b34 + a24 * b44;
      te[2] = a31 * b11 + a32 * b21 + a33 * b31 + a34 * b41;
      te[6] = a31 * b12 + a32 * b22 + a33 * b32 + a34 * b42;
      te[10] = a31 * b13 + a32 * b23 + a33 * b33 + a34 * b43;
      te[14] = a31 * b14 + a32 * b24 + a33 * b34 + a34 * b44;
      te[3] = a41 * b11 + a42 * b21 + a43 * b31 + a44 * b41;
      te[7] = a41 * b12 + a42 * b22 + a43 * b32 + a44 * b42;
      te[11] = a41 * b13 + a42 * b23 + a43 * b33 + a44 * b43;
      te[15] = a41 * b14 + a42 * b24 + a43 * b34 + a44 * b44;
      return this;
    }
    /**
     * Multiplies every component of the matrix by the given scalar.
     *
     * @param {number} s - The scalar.
     * @return {Matrix4} A reference to this matrix.
     */
    multiplyScalar(s) {
      const te = this.elements;
      te[0] *= s;
      te[4] *= s;
      te[8] *= s;
      te[12] *= s;
      te[1] *= s;
      te[5] *= s;
      te[9] *= s;
      te[13] *= s;
      te[2] *= s;
      te[6] *= s;
      te[10] *= s;
      te[14] *= s;
      te[3] *= s;
      te[7] *= s;
      te[11] *= s;
      te[15] *= s;
      return this;
    }
    /**
     * Computes and returns the determinant of this matrix.
     *
     * Based on the method outlined [here]{@link http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html}.
     *
     * @return {number} The determinant.
     */
    determinant() {
      const te = this.elements;
      const n11 = te[0], n12 = te[4], n13 = te[8], n14 = te[12];
      const n21 = te[1], n22 = te[5], n23 = te[9], n24 = te[13];
      const n31 = te[2], n32 = te[6], n33 = te[10], n34 = te[14];
      const n41 = te[3], n42 = te[7], n43 = te[11], n44 = te[15];
      return n41 * (+n14 * n23 * n32 - n13 * n24 * n32 - n14 * n22 * n33 + n12 * n24 * n33 + n13 * n22 * n34 - n12 * n23 * n34) + n42 * (+n11 * n23 * n34 - n11 * n24 * n33 + n14 * n21 * n33 - n13 * n21 * n34 + n13 * n24 * n31 - n14 * n23 * n31) + n43 * (+n11 * n24 * n32 - n11 * n22 * n34 - n14 * n21 * n32 + n12 * n21 * n34 + n14 * n22 * n31 - n12 * n24 * n31) + n44 * (-n13 * n22 * n31 - n11 * n23 * n32 + n11 * n22 * n33 + n13 * n21 * n32 - n12 * n21 * n33 + n12 * n23 * n31);
    }
    /**
     * Transposes this matrix in place.
     *
     * @return {Matrix4} A reference to this matrix.
     */
    transpose() {
      const te = this.elements;
      let tmp;
      tmp = te[1];
      te[1] = te[4];
      te[4] = tmp;
      tmp = te[2];
      te[2] = te[8];
      te[8] = tmp;
      tmp = te[6];
      te[6] = te[9];
      te[9] = tmp;
      tmp = te[3];
      te[3] = te[12];
      te[12] = tmp;
      tmp = te[7];
      te[7] = te[13];
      te[13] = tmp;
      tmp = te[11];
      te[11] = te[14];
      te[14] = tmp;
      return this;
    }
    /**
     * Sets the position component for this matrix from the given vector,
     * without affecting the rest of the matrix.
     *
     * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
     * @param {number} y - The y component of the vector.
     * @param {number} z - The z component of the vector.
     * @return {Matrix4} A reference to this matrix.
     */
    setPosition(x, y, z) {
      const te = this.elements;
      if (x.isVector3) {
        te[12] = x.x;
        te[13] = x.y;
        te[14] = x.z;
      } else {
        te[12] = x;
        te[13] = y;
        te[14] = z;
      }
      return this;
    }
    /**
     * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
     * You can not invert with a determinant of zero. If you attempt this, the method produces
     * a zero matrix instead.
     *
     * @return {Matrix4} A reference to this matrix.
     */
    invert() {
      const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n41 = te[3], n12 = te[4], n22 = te[5], n32 = te[6], n42 = te[7], n13 = te[8], n23 = te[9], n33 = te[10], n43 = te[11], n14 = te[12], n24 = te[13], n34 = te[14], n44 = te[15], t11 = n23 * n34 * n42 - n24 * n33 * n42 + n24 * n32 * n43 - n22 * n34 * n43 - n23 * n32 * n44 + n22 * n33 * n44, t12 = n14 * n33 * n42 - n13 * n34 * n42 - n14 * n32 * n43 + n12 * n34 * n43 + n13 * n32 * n44 - n12 * n33 * n44, t13 = n13 * n24 * n42 - n14 * n23 * n42 + n14 * n22 * n43 - n12 * n24 * n43 - n13 * n22 * n44 + n12 * n23 * n44, t14 = n14 * n23 * n32 - n13 * n24 * n32 - n14 * n22 * n33 + n12 * n24 * n33 + n13 * n22 * n34 - n12 * n23 * n34;
      const det = n11 * t11 + n21 * t12 + n31 * t13 + n41 * t14;
      if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      const detInv = 1 / det;
      te[0] = t11 * detInv;
      te[1] = (n24 * n33 * n41 - n23 * n34 * n41 - n24 * n31 * n43 + n21 * n34 * n43 + n23 * n31 * n44 - n21 * n33 * n44) * detInv;
      te[2] = (n22 * n34 * n41 - n24 * n32 * n41 + n24 * n31 * n42 - n21 * n34 * n42 - n22 * n31 * n44 + n21 * n32 * n44) * detInv;
      te[3] = (n23 * n32 * n41 - n22 * n33 * n41 - n23 * n31 * n42 + n21 * n33 * n42 + n22 * n31 * n43 - n21 * n32 * n43) * detInv;
      te[4] = t12 * detInv;
      te[5] = (n13 * n34 * n41 - n14 * n33 * n41 + n14 * n31 * n43 - n11 * n34 * n43 - n13 * n31 * n44 + n11 * n33 * n44) * detInv;
      te[6] = (n14 * n32 * n41 - n12 * n34 * n41 - n14 * n31 * n42 + n11 * n34 * n42 + n12 * n31 * n44 - n11 * n32 * n44) * detInv;
      te[7] = (n12 * n33 * n41 - n13 * n32 * n41 + n13 * n31 * n42 - n11 * n33 * n42 - n12 * n31 * n43 + n11 * n32 * n43) * detInv;
      te[8] = t13 * detInv;
      te[9] = (n14 * n23 * n41 - n13 * n24 * n41 - n14 * n21 * n43 + n11 * n24 * n43 + n13 * n21 * n44 - n11 * n23 * n44) * detInv;
      te[10] = (n12 * n24 * n41 - n14 * n22 * n41 + n14 * n21 * n42 - n11 * n24 * n42 - n12 * n21 * n44 + n11 * n22 * n44) * detInv;
      te[11] = (n13 * n22 * n41 - n12 * n23 * n41 - n13 * n21 * n42 + n11 * n23 * n42 + n12 * n21 * n43 - n11 * n22 * n43) * detInv;
      te[12] = t14 * detInv;
      te[13] = (n13 * n24 * n31 - n14 * n23 * n31 + n14 * n21 * n33 - n11 * n24 * n33 - n13 * n21 * n34 + n11 * n23 * n34) * detInv;
      te[14] = (n14 * n22 * n31 - n12 * n24 * n31 - n14 * n21 * n32 + n11 * n24 * n32 + n12 * n21 * n34 - n11 * n22 * n34) * detInv;
      te[15] = (n12 * n23 * n31 - n13 * n22 * n31 + n13 * n21 * n32 - n11 * n23 * n32 - n12 * n21 * n33 + n11 * n22 * n33) * detInv;
      return this;
    }
    /**
     * Multiplies the columns of this matrix by the given vector.
     *
     * @param {Vector3} v - The scale vector.
     * @return {Matrix4} A reference to this matrix.
     */
    scale(v) {
      const te = this.elements;
      const x = v.x, y = v.y, z = v.z;
      te[0] *= x;
      te[4] *= y;
      te[8] *= z;
      te[1] *= x;
      te[5] *= y;
      te[9] *= z;
      te[2] *= x;
      te[6] *= y;
      te[10] *= z;
      te[3] *= x;
      te[7] *= y;
      te[11] *= z;
      return this;
    }
    /**
     * Gets the maximum scale value of the three axes.
     *
     * @return {number} The maximum scale.
     */
    getMaxScaleOnAxis() {
      const te = this.elements;
      const scaleXSq = te[0] * te[0] + te[1] * te[1] + te[2] * te[2];
      const scaleYSq = te[4] * te[4] + te[5] * te[5] + te[6] * te[6];
      const scaleZSq = te[8] * te[8] + te[9] * te[9] + te[10] * te[10];
      return Math.sqrt(Math.max(scaleXSq, scaleYSq, scaleZSq));
    }
    /**
     * Sets this matrix as a translation transform from the given vector.
     *
     * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
     * @param {number} y - The amount to translate in the Y axis.
     * @param {number} z - The amount to translate in the z axis.
     * @return {Matrix4} A reference to this matrix.
     */
    makeTranslation(x, y, z) {
      if (x.isVector3) {
        this.set(
          1,
          0,
          0,
          x.x,
          0,
          1,
          0,
          x.y,
          0,
          0,
          1,
          x.z,
          0,
          0,
          0,
          1
        );
      } else {
        this.set(
          1,
          0,
          0,
          x,
          0,
          1,
          0,
          y,
          0,
          0,
          1,
          z,
          0,
          0,
          0,
          1
        );
      }
      return this;
    }
    /**
     * Sets this matrix as a rotational transformation around the X axis by
     * the given angle.
     *
     * @param {number} theta - The rotation in radians.
     * @return {Matrix4} A reference to this matrix.
     */
    makeRotationX(theta) {
      const c = Math.cos(theta), s = Math.sin(theta);
      this.set(
        1,
        0,
        0,
        0,
        0,
        c,
        -s,
        0,
        0,
        s,
        c,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix as a rotational transformation around the Y axis by
     * the given angle.
     *
     * @param {number} theta - The rotation in radians.
     * @return {Matrix4} A reference to this matrix.
     */
    makeRotationY(theta) {
      const c = Math.cos(theta), s = Math.sin(theta);
      this.set(
        c,
        0,
        s,
        0,
        0,
        1,
        0,
        0,
        -s,
        0,
        c,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix as a rotational transformation around the Z axis by
     * the given angle.
     *
     * @param {number} theta - The rotation in radians.
     * @return {Matrix4} A reference to this matrix.
     */
    makeRotationZ(theta) {
      const c = Math.cos(theta), s = Math.sin(theta);
      this.set(
        c,
        -s,
        0,
        0,
        s,
        c,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix as a rotational transformation around the given axis by
     * the given angle.
     *
     * This is a somewhat controversial but mathematically sound alternative to
     * rotating via Quaternions. See the discussion [here]{@link https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199}.
     *
     * @param {Vector3} axis - The normalized rotation axis.
     * @param {number} angle - The rotation in radians.
     * @return {Matrix4} A reference to this matrix.
     */
    makeRotationAxis(axis, angle) {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      const t = 1 - c;
      const x = axis.x, y = axis.y, z = axis.z;
      const tx = t * x, ty = t * y;
      this.set(
        tx * x + c,
        tx * y - s * z,
        tx * z + s * y,
        0,
        tx * y + s * z,
        ty * y + c,
        ty * z - s * x,
        0,
        tx * z - s * y,
        ty * z + s * x,
        t * z * z + c,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix as a scale transformation.
     *
     * @param {number} x - The amount to scale in the X axis.
     * @param {number} y - The amount to scale in the Y axis.
     * @param {number} z - The amount to scale in the Z axis.
     * @return {Matrix4} A reference to this matrix.
     */
    makeScale(x, y, z) {
      this.set(
        x,
        0,
        0,
        0,
        0,
        y,
        0,
        0,
        0,
        0,
        z,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix as a shear transformation.
     *
     * @param {number} xy - The amount to shear X by Y.
     * @param {number} xz - The amount to shear X by Z.
     * @param {number} yx - The amount to shear Y by X.
     * @param {number} yz - The amount to shear Y by Z.
     * @param {number} zx - The amount to shear Z by X.
     * @param {number} zy - The amount to shear Z by Y.
     * @return {Matrix4} A reference to this matrix.
     */
    makeShear(xy, xz, yx, yz, zx, zy) {
      this.set(
        1,
        yx,
        zx,
        0,
        xy,
        1,
        zy,
        0,
        xz,
        yz,
        1,
        0,
        0,
        0,
        0,
        1
      );
      return this;
    }
    /**
     * Sets this matrix to the transformation composed of the given position,
     * rotation (Quaternion) and scale.
     *
     * @param {Vector3} position - The position vector.
     * @param {Quaternion} quaternion - The rotation as a Quaternion.
     * @param {Vector3} scale - The scale vector.
     * @return {Matrix4} A reference to this matrix.
     */
    compose(position, quaternion, scale) {
      const te = this.elements;
      const x = quaternion._x, y = quaternion._y, z = quaternion._z, w2 = quaternion._w;
      const x2 = x + x, y2 = y + y, z2 = z + z;
      const xx = x * x2, xy = x * y2, xz = x * z2;
      const yy = y * y2, yz = y * z2, zz = z * z2;
      const wx = w2 * x2, wy = w2 * y2, wz = w2 * z2;
      const sx = scale.x, sy = scale.y, sz = scale.z;
      te[0] = (1 - (yy + zz)) * sx;
      te[1] = (xy + wz) * sx;
      te[2] = (xz - wy) * sx;
      te[3] = 0;
      te[4] = (xy - wz) * sy;
      te[5] = (1 - (xx + zz)) * sy;
      te[6] = (yz + wx) * sy;
      te[7] = 0;
      te[8] = (xz + wy) * sz;
      te[9] = (yz - wx) * sz;
      te[10] = (1 - (xx + yy)) * sz;
      te[11] = 0;
      te[12] = position.x;
      te[13] = position.y;
      te[14] = position.z;
      te[15] = 1;
      return this;
    }
    /**
     * Decomposes this matrix into its position, rotation and scale components
     * and provides the result in the given objects.
     *
     * Note: Not all matrices are decomposable in this way. For example, if an
     * object has a non-uniformly scaled parent, then the object's world matrix
     * may not be decomposable, and this method may not be appropriate.
     *
     * @param {Vector3} position - The position vector.
     * @param {Quaternion} quaternion - The rotation as a Quaternion.
     * @param {Vector3} scale - The scale vector.
     * @return {Matrix4} A reference to this matrix.
     */
    decompose(position, quaternion, scale) {
      const te = this.elements;
      let sx = _v1$5.set(te[0], te[1], te[2]).length();
      const sy = _v1$5.set(te[4], te[5], te[6]).length();
      const sz = _v1$5.set(te[8], te[9], te[10]).length();
      const det = this.determinant();
      if (det < 0) sx = -sx;
      position.x = te[12];
      position.y = te[13];
      position.z = te[14];
      _m1$2.copy(this);
      const invSX = 1 / sx;
      const invSY = 1 / sy;
      const invSZ = 1 / sz;
      _m1$2.elements[0] *= invSX;
      _m1$2.elements[1] *= invSX;
      _m1$2.elements[2] *= invSX;
      _m1$2.elements[4] *= invSY;
      _m1$2.elements[5] *= invSY;
      _m1$2.elements[6] *= invSY;
      _m1$2.elements[8] *= invSZ;
      _m1$2.elements[9] *= invSZ;
      _m1$2.elements[10] *= invSZ;
      quaternion.setFromRotationMatrix(_m1$2);
      scale.x = sx;
      scale.y = sy;
      scale.z = sz;
      return this;
    }
    /**
    	 * Creates a perspective projection matrix. This is used internally by
    	 * {@link PerspectiveCamera#updateProjectionMatrix}.
    
    	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
    	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
    	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
    	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
    	 * @param {number} near - The distance from the camera to the near plane.
    	 * @param {number} far - The distance from the camera to the far plane.
    	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
    	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
    	 * @return {Matrix4} A reference to this matrix.
    	 */
    makePerspective(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
      const te = this.elements;
      const x = 2 * near / (right - left);
      const y = 2 * near / (top - bottom);
      const a = (right + left) / (right - left);
      const b = (top + bottom) / (top - bottom);
      let c, d;
      if (reversedDepth) {
        c = near / (far - near);
        d = far * near / (far - near);
      } else {
        if (coordinateSystem === WebGLCoordinateSystem) {
          c = -(far + near) / (far - near);
          d = -2 * far * near / (far - near);
        } else if (coordinateSystem === WebGPUCoordinateSystem) {
          c = -far / (far - near);
          d = -far * near / (far - near);
        } else {
          throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + coordinateSystem);
        }
      }
      te[0] = x;
      te[4] = 0;
      te[8] = a;
      te[12] = 0;
      te[1] = 0;
      te[5] = y;
      te[9] = b;
      te[13] = 0;
      te[2] = 0;
      te[6] = 0;
      te[10] = c;
      te[14] = d;
      te[3] = 0;
      te[7] = 0;
      te[11] = -1;
      te[15] = 0;
      return this;
    }
    /**
    	 * Creates a orthographic projection matrix. This is used internally by
    	 * {@link OrthographicCamera#updateProjectionMatrix}.
    
    	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
    	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
    	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
    	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
    	 * @param {number} near - The distance from the camera to the near plane.
    	 * @param {number} far - The distance from the camera to the far plane.
    	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
    	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
    	 * @return {Matrix4} A reference to this matrix.
    	 */
    makeOrthographic(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
      const te = this.elements;
      const x = 2 / (right - left);
      const y = 2 / (top - bottom);
      const a = -(right + left) / (right - left);
      const b = -(top + bottom) / (top - bottom);
      let c, d;
      if (reversedDepth) {
        c = 1 / (far - near);
        d = far / (far - near);
      } else {
        if (coordinateSystem === WebGLCoordinateSystem) {
          c = -2 / (far - near);
          d = -(far + near) / (far - near);
        } else if (coordinateSystem === WebGPUCoordinateSystem) {
          c = -1 / (far - near);
          d = -near / (far - near);
        } else {
          throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + coordinateSystem);
        }
      }
      te[0] = x;
      te[4] = 0;
      te[8] = 0;
      te[12] = a;
      te[1] = 0;
      te[5] = y;
      te[9] = 0;
      te[13] = b;
      te[2] = 0;
      te[6] = 0;
      te[10] = c;
      te[14] = d;
      te[3] = 0;
      te[7] = 0;
      te[11] = 0;
      te[15] = 1;
      return this;
    }
    /**
     * Returns `true` if this matrix is equal with the given one.
     *
     * @param {Matrix4} matrix - The matrix to test for equality.
     * @return {boolean} Whether this matrix is equal with the given one.
     */
    equals(matrix) {
      const te = this.elements;
      const me = matrix.elements;
      for (let i = 0; i < 16; i++) {
        if (te[i] !== me[i]) return false;
      }
      return true;
    }
    /**
     * Sets the elements of the matrix from the given array.
     *
     * @param {Array<number>} array - The matrix elements in column-major order.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Matrix4} A reference to this matrix.
     */
    fromArray(array, offset = 0) {
      for (let i = 0; i < 16; i++) {
        this.elements[i] = array[i + offset];
      }
      return this;
    }
    /**
     * Writes the elements of this matrix to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The matrix elements in column-major order.
     */
    toArray(array = [], offset = 0) {
      const te = this.elements;
      array[offset] = te[0];
      array[offset + 1] = te[1];
      array[offset + 2] = te[2];
      array[offset + 3] = te[3];
      array[offset + 4] = te[4];
      array[offset + 5] = te[5];
      array[offset + 6] = te[6];
      array[offset + 7] = te[7];
      array[offset + 8] = te[8];
      array[offset + 9] = te[9];
      array[offset + 10] = te[10];
      array[offset + 11] = te[11];
      array[offset + 12] = te[12];
      array[offset + 13] = te[13];
      array[offset + 14] = te[14];
      array[offset + 15] = te[15];
      return array;
    }
  };
  var _v1$5 = /* @__PURE__ */ new Vector3();
  var _m1$2 = /* @__PURE__ */ new Matrix4();
  var _zero = /* @__PURE__ */ new Vector3(0, 0, 0);
  var _one = /* @__PURE__ */ new Vector3(1, 1, 1);
  var _x = /* @__PURE__ */ new Vector3();
  var _y = /* @__PURE__ */ new Vector3();
  var _z = /* @__PURE__ */ new Vector3();
  var _matrix$2 = /* @__PURE__ */ new Matrix4();
  var _quaternion$3 = /* @__PURE__ */ new Quaternion();
  var Euler = class _Euler {
    /**
     * Constructs a new euler instance.
     *
     * @param {number} [x=0] - The angle of the x axis in radians.
     * @param {number} [y=0] - The angle of the y axis in radians.
     * @param {number} [z=0] - The angle of the z axis in radians.
     * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
     */
    constructor(x = 0, y = 0, z = 0, order = _Euler.DEFAULT_ORDER) {
      this.isEuler = true;
      this._x = x;
      this._y = y;
      this._z = z;
      this._order = order;
    }
    /**
     * The angle of the x axis in radians.
     *
     * @type {number}
     * @default 0
     */
    get x() {
      return this._x;
    }
    set x(value) {
      this._x = value;
      this._onChangeCallback();
    }
    /**
     * The angle of the y axis in radians.
     *
     * @type {number}
     * @default 0
     */
    get y() {
      return this._y;
    }
    set y(value) {
      this._y = value;
      this._onChangeCallback();
    }
    /**
     * The angle of the z axis in radians.
     *
     * @type {number}
     * @default 0
     */
    get z() {
      return this._z;
    }
    set z(value) {
      this._z = value;
      this._onChangeCallback();
    }
    /**
     * A string representing the order that the rotations are applied.
     *
     * @type {string}
     * @default 'XYZ'
     */
    get order() {
      return this._order;
    }
    set order(value) {
      this._order = value;
      this._onChangeCallback();
    }
    /**
     * Sets the Euler components.
     *
     * @param {number} x - The angle of the x axis in radians.
     * @param {number} y - The angle of the y axis in radians.
     * @param {number} z - The angle of the z axis in radians.
     * @param {string} [order] - A string representing the order that the rotations are applied.
     * @return {Euler} A reference to this Euler instance.
     */
    set(x, y, z, order = this._order) {
      this._x = x;
      this._y = y;
      this._z = z;
      this._order = order;
      this._onChangeCallback();
      return this;
    }
    /**
     * Returns a new Euler instance with copied values from this instance.
     *
     * @return {Euler} A clone of this instance.
     */
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    /**
     * Copies the values of the given Euler instance to this instance.
     *
     * @param {Euler} euler - The Euler instance to copy.
     * @return {Euler} A reference to this Euler instance.
     */
    copy(euler) {
      this._x = euler._x;
      this._y = euler._y;
      this._z = euler._z;
      this._order = euler._order;
      this._onChangeCallback();
      return this;
    }
    /**
     * Sets the angles of this Euler instance from a pure rotation matrix.
     *
     * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
     * @param {string} [order] - A string representing the order that the rotations are applied.
     * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
     * @return {Euler} A reference to this Euler instance.
     */
    setFromRotationMatrix(m2, order = this._order, update = true) {
      const te = m2.elements;
      const m11 = te[0], m12 = te[4], m13 = te[8];
      const m21 = te[1], m22 = te[5], m23 = te[9];
      const m31 = te[2], m32 = te[6], m33 = te[10];
      switch (order) {
        case "XYZ":
          this._y = Math.asin(clamp(m13, -1, 1));
          if (Math.abs(m13) < 0.9999999) {
            this._x = Math.atan2(-m23, m33);
            this._z = Math.atan2(-m12, m11);
          } else {
            this._x = Math.atan2(m32, m22);
            this._z = 0;
          }
          break;
        case "YXZ":
          this._x = Math.asin(-clamp(m23, -1, 1));
          if (Math.abs(m23) < 0.9999999) {
            this._y = Math.atan2(m13, m33);
            this._z = Math.atan2(m21, m22);
          } else {
            this._y = Math.atan2(-m31, m11);
            this._z = 0;
          }
          break;
        case "ZXY":
          this._x = Math.asin(clamp(m32, -1, 1));
          if (Math.abs(m32) < 0.9999999) {
            this._y = Math.atan2(-m31, m33);
            this._z = Math.atan2(-m12, m22);
          } else {
            this._y = 0;
            this._z = Math.atan2(m21, m11);
          }
          break;
        case "ZYX":
          this._y = Math.asin(-clamp(m31, -1, 1));
          if (Math.abs(m31) < 0.9999999) {
            this._x = Math.atan2(m32, m33);
            this._z = Math.atan2(m21, m11);
          } else {
            this._x = 0;
            this._z = Math.atan2(-m12, m22);
          }
          break;
        case "YZX":
          this._z = Math.asin(clamp(m21, -1, 1));
          if (Math.abs(m21) < 0.9999999) {
            this._x = Math.atan2(-m23, m22);
            this._y = Math.atan2(-m31, m11);
          } else {
            this._x = 0;
            this._y = Math.atan2(m13, m33);
          }
          break;
        case "XZY":
          this._z = Math.asin(-clamp(m12, -1, 1));
          if (Math.abs(m12) < 0.9999999) {
            this._x = Math.atan2(m32, m22);
            this._y = Math.atan2(m13, m11);
          } else {
            this._x = Math.atan2(-m23, m33);
            this._y = 0;
          }
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + order);
      }
      this._order = order;
      if (update === true) this._onChangeCallback();
      return this;
    }
    /**
     * Sets the angles of this Euler instance from a normalized quaternion.
     *
     * @param {Quaternion} q - A normalized Quaternion.
     * @param {string} [order] - A string representing the order that the rotations are applied.
     * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
     * @return {Euler} A reference to this Euler instance.
     */
    setFromQuaternion(q, order, update) {
      _matrix$2.makeRotationFromQuaternion(q);
      return this.setFromRotationMatrix(_matrix$2, order, update);
    }
    /**
     * Sets the angles of this Euler instance from the given vector.
     *
     * @param {Vector3} v - The vector.
     * @param {string} [order] - A string representing the order that the rotations are applied.
     * @return {Euler} A reference to this Euler instance.
     */
    setFromVector3(v, order = this._order) {
      return this.set(v.x, v.y, v.z, order);
    }
    /**
     * Resets the euler angle with a new order by creating a quaternion from this
     * euler angle and then setting this euler angle with the quaternion and the
     * new order.
     *
     * Warning: This discards revolution information.
     *
     * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
     * @return {Euler} A reference to this Euler instance.
     */
    reorder(newOrder) {
      _quaternion$3.setFromEuler(this);
      return this.setFromQuaternion(_quaternion$3, newOrder);
    }
    /**
     * Returns `true` if this Euler instance is equal with the given one.
     *
     * @param {Euler} euler - The Euler instance to test for equality.
     * @return {boolean} Whether this Euler instance is equal with the given one.
     */
    equals(euler) {
      return euler._x === this._x && euler._y === this._y && euler._z === this._z && euler._order === this._order;
    }
    /**
     * Sets this Euler instance's components to values from the given array. The first three
     * entries of the array are assign to the x,y and z components. An optional fourth entry
     * defines the Euler order.
     *
     * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
     * @return {Euler} A reference to this Euler instance.
     */
    fromArray(array) {
      this._x = array[0];
      this._y = array[1];
      this._z = array[2];
      if (array[3] !== void 0) this._order = array[3];
      this._onChangeCallback();
      return this;
    }
    /**
     * Writes the components of this Euler instance to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number,number,number,string>} The Euler components.
     */
    toArray(array = [], offset = 0) {
      array[offset] = this._x;
      array[offset + 1] = this._y;
      array[offset + 2] = this._z;
      array[offset + 3] = this._order;
      return array;
    }
    _onChange(callback) {
      this._onChangeCallback = callback;
      return this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x;
      yield this._y;
      yield this._z;
      yield this._order;
    }
  };
  Euler.DEFAULT_ORDER = "XYZ";
  var Layers = class {
    /**
     * Constructs a new layers instance, with membership
     * initially set to layer `0`.
     */
    constructor() {
      this.mask = 1 | 0;
    }
    /**
     * Sets membership to the given layer, and remove membership all other layers.
     *
     * @param {number} layer - The layer to set.
     */
    set(layer) {
      this.mask = (1 << layer | 0) >>> 0;
    }
    /**
     * Adds membership of the given layer.
     *
     * @param {number} layer - The layer to enable.
     */
    enable(layer) {
      this.mask |= 1 << layer | 0;
    }
    /**
     * Adds membership to all layers.
     */
    enableAll() {
      this.mask = 4294967295 | 0;
    }
    /**
     * Toggles the membership of the given layer.
     *
     * @param {number} layer - The layer to toggle.
     */
    toggle(layer) {
      this.mask ^= 1 << layer | 0;
    }
    /**
     * Removes membership of the given layer.
     *
     * @param {number} layer - The layer to enable.
     */
    disable(layer) {
      this.mask &= ~(1 << layer | 0);
    }
    /**
     * Removes the membership from all layers.
     */
    disableAll() {
      this.mask = 0;
    }
    /**
     * Returns `true` if this and the given layers object have at least one
     * layer in common.
     *
     * @param {Layers} layers - The layers to test.
     * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
     */
    test(layers) {
      return (this.mask & layers.mask) !== 0;
    }
    /**
     * Returns `true` if the given layer is enabled.
     *
     * @param {number} layer - The layer to test.
     * @return {boolean } Whether the given layer is enabled or not.
     */
    isEnabled(layer) {
      return (this.mask & (1 << layer | 0)) !== 0;
    }
  };
  var _object3DId = 0;
  var _v1$4 = /* @__PURE__ */ new Vector3();
  var _q1 = /* @__PURE__ */ new Quaternion();
  var _m1$1 = /* @__PURE__ */ new Matrix4();
  var _target = /* @__PURE__ */ new Vector3();
  var _position$3 = /* @__PURE__ */ new Vector3();
  var _scale$2 = /* @__PURE__ */ new Vector3();
  var _quaternion$2 = /* @__PURE__ */ new Quaternion();
  var _xAxis = /* @__PURE__ */ new Vector3(1, 0, 0);
  var _yAxis = /* @__PURE__ */ new Vector3(0, 1, 0);
  var _zAxis = /* @__PURE__ */ new Vector3(0, 0, 1);
  var _addedEvent = { type: "added" };
  var _removedEvent = { type: "removed" };
  var _childaddedEvent = { type: "childadded", child: null };
  var _childremovedEvent = { type: "childremoved", child: null };
  var Object3D = class _Object3D extends EventDispatcher {
    /**
     * Constructs a new 3D object.
     */
    constructor() {
      super();
      this.isObject3D = true;
      Object.defineProperty(this, "id", { value: _object3DId++ });
      this.uuid = generateUUID();
      this.name = "";
      this.type = "Object3D";
      this.parent = null;
      this.children = [];
      this.up = _Object3D.DEFAULT_UP.clone();
      const position = new Vector3();
      const rotation = new Euler();
      const quaternion = new Quaternion();
      const scale = new Vector3(1, 1, 1);
      function onRotationChange() {
        quaternion.setFromEuler(rotation, false);
      }
      function onQuaternionChange() {
        rotation.setFromQuaternion(quaternion, void 0, false);
      }
      rotation._onChange(onRotationChange);
      quaternion._onChange(onQuaternionChange);
      Object.defineProperties(this, {
        /**
         * Represents the object's local position.
         *
         * @name Object3D#position
         * @type {Vector3}
         * @default (0,0,0)
         */
        position: {
          configurable: true,
          enumerable: true,
          value: position
        },
        /**
         * Represents the object's local rotation as Euler angles, in radians.
         *
         * @name Object3D#rotation
         * @type {Euler}
         * @default (0,0,0)
         */
        rotation: {
          configurable: true,
          enumerable: true,
          value: rotation
        },
        /**
         * Represents the object's local rotation as Quaternions.
         *
         * @name Object3D#quaternion
         * @type {Quaternion}
         */
        quaternion: {
          configurable: true,
          enumerable: true,
          value: quaternion
        },
        /**
         * Represents the object's local scale.
         *
         * @name Object3D#scale
         * @type {Vector3}
         * @default (1,1,1)
         */
        scale: {
          configurable: true,
          enumerable: true,
          value: scale
        },
        /**
         * Represents the object's model-view matrix.
         *
         * @name Object3D#modelViewMatrix
         * @type {Matrix4}
         */
        modelViewMatrix: {
          value: new Matrix4()
        },
        /**
         * Represents the object's normal matrix.
         *
         * @name Object3D#normalMatrix
         * @type {Matrix3}
         */
        normalMatrix: {
          value: new Matrix3()
        }
      });
      this.matrix = new Matrix4();
      this.matrixWorld = new Matrix4();
      this.matrixAutoUpdate = _Object3D.DEFAULT_MATRIX_AUTO_UPDATE;
      this.matrixWorldAutoUpdate = _Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE;
      this.matrixWorldNeedsUpdate = false;
      this.layers = new Layers();
      this.visible = true;
      this.castShadow = false;
      this.receiveShadow = false;
      this.frustumCulled = true;
      this.renderOrder = 0;
      this.animations = [];
      this.customDepthMaterial = void 0;
      this.customDistanceMaterial = void 0;
      this.userData = {};
    }
    /**
     * A callback that is executed immediately before a 3D object is rendered to a shadow map.
     *
     * @param {Renderer|WebGLRenderer} renderer - The renderer.
     * @param {Object3D} object - The 3D object.
     * @param {Camera} camera - The camera that is used to render the scene.
     * @param {Camera} shadowCamera - The shadow camera.
     * @param {BufferGeometry} geometry - The 3D object's geometry.
     * @param {Material} depthMaterial - The depth material.
     * @param {Object} group - The geometry group data.
     */
    onBeforeShadow() {
    }
    /**
     * A callback that is executed immediately after a 3D object is rendered to a shadow map.
     *
     * @param {Renderer|WebGLRenderer} renderer - The renderer.
     * @param {Object3D} object - The 3D object.
     * @param {Camera} camera - The camera that is used to render the scene.
     * @param {Camera} shadowCamera - The shadow camera.
     * @param {BufferGeometry} geometry - The 3D object's geometry.
     * @param {Material} depthMaterial - The depth material.
     * @param {Object} group - The geometry group data.
     */
    onAfterShadow() {
    }
    /**
     * A callback that is executed immediately before a 3D object is rendered.
     *
     * @param {Renderer|WebGLRenderer} renderer - The renderer.
     * @param {Object3D} object - The 3D object.
     * @param {Camera} camera - The camera that is used to render the scene.
     * @param {BufferGeometry} geometry - The 3D object's geometry.
     * @param {Material} material - The 3D object's material.
     * @param {Object} group - The geometry group data.
     */
    onBeforeRender() {
    }
    /**
     * A callback that is executed immediately after a 3D object is rendered.
     *
     * @param {Renderer|WebGLRenderer} renderer - The renderer.
     * @param {Object3D} object - The 3D object.
     * @param {Camera} camera - The camera that is used to render the scene.
     * @param {BufferGeometry} geometry - The 3D object's geometry.
     * @param {Material} material - The 3D object's material.
     * @param {Object} group - The geometry group data.
     */
    onAfterRender() {
    }
    /**
     * Applies the given transformation matrix to the object and updates the object's position,
     * rotation and scale.
     *
     * @param {Matrix4} matrix - The transformation matrix.
     */
    applyMatrix4(matrix) {
      if (this.matrixAutoUpdate) this.updateMatrix();
      this.matrix.premultiply(matrix);
      this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    /**
     * Applies a rotation represented by given the quaternion to the 3D object.
     *
     * @param {Quaternion} q - The quaternion.
     * @return {Object3D} A reference to this instance.
     */
    applyQuaternion(q) {
      this.quaternion.premultiply(q);
      return this;
    }
    /**
     * Sets the given rotation represented as an axis/angle couple to the 3D object.
     *
     * @param {Vector3} axis - The (normalized) axis vector.
     * @param {number} angle - The angle in radians.
     */
    setRotationFromAxisAngle(axis, angle) {
      this.quaternion.setFromAxisAngle(axis, angle);
    }
    /**
     * Sets the given rotation represented as Euler angles to the 3D object.
     *
     * @param {Euler} euler - The Euler angles.
     */
    setRotationFromEuler(euler) {
      this.quaternion.setFromEuler(euler, true);
    }
    /**
     * Sets the given rotation represented as rotation matrix to the 3D object.
     *
     * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
     * a pure rotation matrix (i.e, unscaled).
     */
    setRotationFromMatrix(m2) {
      this.quaternion.setFromRotationMatrix(m2);
    }
    /**
     * Sets the given rotation represented as a Quaternion to the 3D object.
     *
     * @param {Quaternion} q - The Quaternion
     */
    setRotationFromQuaternion(q) {
      this.quaternion.copy(q);
    }
    /**
     * Rotates the 3D object along an axis in local space.
     *
     * @param {Vector3} axis - The (normalized) axis vector.
     * @param {number} angle - The angle in radians.
     * @return {Object3D} A reference to this instance.
     */
    rotateOnAxis(axis, angle) {
      _q1.setFromAxisAngle(axis, angle);
      this.quaternion.multiply(_q1);
      return this;
    }
    /**
     * Rotates the 3D object along an axis in world space.
     *
     * @param {Vector3} axis - The (normalized) axis vector.
     * @param {number} angle - The angle in radians.
     * @return {Object3D} A reference to this instance.
     */
    rotateOnWorldAxis(axis, angle) {
      _q1.setFromAxisAngle(axis, angle);
      this.quaternion.premultiply(_q1);
      return this;
    }
    /**
     * Rotates the 3D object around its X axis in local space.
     *
     * @param {number} angle - The angle in radians.
     * @return {Object3D} A reference to this instance.
     */
    rotateX(angle) {
      return this.rotateOnAxis(_xAxis, angle);
    }
    /**
     * Rotates the 3D object around its Y axis in local space.
     *
     * @param {number} angle - The angle in radians.
     * @return {Object3D} A reference to this instance.
     */
    rotateY(angle) {
      return this.rotateOnAxis(_yAxis, angle);
    }
    /**
     * Rotates the 3D object around its Z axis in local space.
     *
     * @param {number} angle - The angle in radians.
     * @return {Object3D} A reference to this instance.
     */
    rotateZ(angle) {
      return this.rotateOnAxis(_zAxis, angle);
    }
    /**
     * Translate the 3D object by a distance along the given axis in local space.
     *
     * @param {Vector3} axis - The (normalized) axis vector.
     * @param {number} distance - The distance in world units.
     * @return {Object3D} A reference to this instance.
     */
    translateOnAxis(axis, distance) {
      _v1$4.copy(axis).applyQuaternion(this.quaternion);
      this.position.add(_v1$4.multiplyScalar(distance));
      return this;
    }
    /**
     * Translate the 3D object by a distance along its X-axis in local space.
     *
     * @param {number} distance - The distance in world units.
     * @return {Object3D} A reference to this instance.
     */
    translateX(distance) {
      return this.translateOnAxis(_xAxis, distance);
    }
    /**
     * Translate the 3D object by a distance along its Y-axis in local space.
     *
     * @param {number} distance - The distance in world units.
     * @return {Object3D} A reference to this instance.
     */
    translateY(distance) {
      return this.translateOnAxis(_yAxis, distance);
    }
    /**
     * Translate the 3D object by a distance along its Z-axis in local space.
     *
     * @param {number} distance - The distance in world units.
     * @return {Object3D} A reference to this instance.
     */
    translateZ(distance) {
      return this.translateOnAxis(_zAxis, distance);
    }
    /**
     * Converts the given vector from this 3D object's local space to world space.
     *
     * @param {Vector3} vector - The vector to convert.
     * @return {Vector3} The converted vector.
     */
    localToWorld(vector) {
      this.updateWorldMatrix(true, false);
      return vector.applyMatrix4(this.matrixWorld);
    }
    /**
     * Converts the given vector from this 3D object's word space to local space.
     *
     * @param {Vector3} vector - The vector to convert.
     * @return {Vector3} The converted vector.
     */
    worldToLocal(vector) {
      this.updateWorldMatrix(true, false);
      return vector.applyMatrix4(_m1$1.copy(this.matrixWorld).invert());
    }
    /**
     * Rotates the object to face a point in world space.
     *
     * This method does not support objects having non-uniformly-scaled parent(s).
     *
     * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
     * @param {number} [y] - The y coordinate in world space.
     * @param {number} [z] - The z coordinate in world space.
     */
    lookAt(x, y, z) {
      if (x.isVector3) {
        _target.copy(x);
      } else {
        _target.set(x, y, z);
      }
      const parent = this.parent;
      this.updateWorldMatrix(true, false);
      _position$3.setFromMatrixPosition(this.matrixWorld);
      if (this.isCamera || this.isLight) {
        _m1$1.lookAt(_position$3, _target, this.up);
      } else {
        _m1$1.lookAt(_target, _position$3, this.up);
      }
      this.quaternion.setFromRotationMatrix(_m1$1);
      if (parent) {
        _m1$1.extractRotation(parent.matrixWorld);
        _q1.setFromRotationMatrix(_m1$1);
        this.quaternion.premultiply(_q1.invert());
      }
    }
    /**
     * Adds the given 3D object as a child to this 3D object. An arbitrary number of
     * objects may be added. Any current parent on an object passed in here will be
     * removed, since an object can have at most one parent.
     *
     * @fires Object3D#added
     * @fires Object3D#childadded
     * @param {Object3D} object - The 3D object to add.
     * @return {Object3D} A reference to this instance.
     */
    add(object) {
      if (arguments.length > 1) {
        for (let i = 0; i < arguments.length; i++) {
          this.add(arguments[i]);
        }
        return this;
      }
      if (object === this) {
        console.error("THREE.Object3D.add: object can't be added as a child of itself.", object);
        return this;
      }
      if (object && object.isObject3D) {
        object.removeFromParent();
        object.parent = this;
        this.children.push(object);
        object.dispatchEvent(_addedEvent);
        _childaddedEvent.child = object;
        this.dispatchEvent(_childaddedEvent);
        _childaddedEvent.child = null;
      } else {
        console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", object);
      }
      return this;
    }
    /**
     * Removes the given 3D object as child from this 3D object.
     * An arbitrary number of objects may be removed.
     *
     * @fires Object3D#removed
     * @fires Object3D#childremoved
     * @param {Object3D} object - The 3D object to remove.
     * @return {Object3D} A reference to this instance.
     */
    remove(object) {
      if (arguments.length > 1) {
        for (let i = 0; i < arguments.length; i++) {
          this.remove(arguments[i]);
        }
        return this;
      }
      const index = this.children.indexOf(object);
      if (index !== -1) {
        object.parent = null;
        this.children.splice(index, 1);
        object.dispatchEvent(_removedEvent);
        _childremovedEvent.child = object;
        this.dispatchEvent(_childremovedEvent);
        _childremovedEvent.child = null;
      }
      return this;
    }
    /**
     * Removes this 3D object from its current parent.
     *
     * @fires Object3D#removed
     * @fires Object3D#childremoved
     * @return {Object3D} A reference to this instance.
     */
    removeFromParent() {
      const parent = this.parent;
      if (parent !== null) {
        parent.remove(this);
      }
      return this;
    }
    /**
     * Removes all child objects.
     *
     * @fires Object3D#removed
     * @fires Object3D#childremoved
     * @return {Object3D} A reference to this instance.
     */
    clear() {
      return this.remove(...this.children);
    }
    /**
     * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
     * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
     *
     * @fires Object3D#added
     * @fires Object3D#childadded
     * @param {Object3D} object - The 3D object to attach.
     * @return {Object3D} A reference to this instance.
     */
    attach(object) {
      this.updateWorldMatrix(true, false);
      _m1$1.copy(this.matrixWorld).invert();
      if (object.parent !== null) {
        object.parent.updateWorldMatrix(true, false);
        _m1$1.multiply(object.parent.matrixWorld);
      }
      object.applyMatrix4(_m1$1);
      object.removeFromParent();
      object.parent = this;
      this.children.push(object);
      object.updateWorldMatrix(false, true);
      object.dispatchEvent(_addedEvent);
      _childaddedEvent.child = object;
      this.dispatchEvent(_childaddedEvent);
      _childaddedEvent.child = null;
      return this;
    }
    /**
     * Searches through the 3D object and its children, starting with the 3D object
     * itself, and returns the first with a matching ID.
     *
     * @param {number} id - The id.
     * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
     */
    getObjectById(id) {
      return this.getObjectByProperty("id", id);
    }
    /**
     * Searches through the 3D object and its children, starting with the 3D object
     * itself, and returns the first with a matching name.
     *
     * @param {string} name - The name.
     * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
     */
    getObjectByName(name) {
      return this.getObjectByProperty("name", name);
    }
    /**
     * Searches through the 3D object and its children, starting with the 3D object
     * itself, and returns the first with a matching property value.
     *
     * @param {string} name - The name of the property.
     * @param {any} value - The value.
     * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
     */
    getObjectByProperty(name, value) {
      if (this[name] === value) return this;
      for (let i = 0, l = this.children.length; i < l; i++) {
        const child = this.children[i];
        const object = child.getObjectByProperty(name, value);
        if (object !== void 0) {
          return object;
        }
      }
      return void 0;
    }
    /**
     * Searches through the 3D object and its children, starting with the 3D object
     * itself, and returns all 3D objects with a matching property value.
     *
     * @param {string} name - The name of the property.
     * @param {any} value - The value.
     * @param {Array<Object3D>} result - The method stores the result in this array.
     * @return {Array<Object3D>} The found 3D objects.
     */
    getObjectsByProperty(name, value, result = []) {
      if (this[name] === value) result.push(this);
      const children = this.children;
      for (let i = 0, l = children.length; i < l; i++) {
        children[i].getObjectsByProperty(name, value, result);
      }
      return result;
    }
    /**
     * Returns a vector representing the position of the 3D object in world space.
     *
     * @param {Vector3} target - The target vector the result is stored to.
     * @return {Vector3} The 3D object's position in world space.
     */
    getWorldPosition(target) {
      this.updateWorldMatrix(true, false);
      return target.setFromMatrixPosition(this.matrixWorld);
    }
    /**
     * Returns a Quaternion representing the position of the 3D object in world space.
     *
     * @param {Quaternion} target - The target Quaternion the result is stored to.
     * @return {Quaternion} The 3D object's rotation in world space.
     */
    getWorldQuaternion(target) {
      this.updateWorldMatrix(true, false);
      this.matrixWorld.decompose(_position$3, target, _scale$2);
      return target;
    }
    /**
     * Returns a vector representing the scale of the 3D object in world space.
     *
     * @param {Vector3} target - The target vector the result is stored to.
     * @return {Vector3} The 3D object's scale in world space.
     */
    getWorldScale(target) {
      this.updateWorldMatrix(true, false);
      this.matrixWorld.decompose(_position$3, _quaternion$2, target);
      return target;
    }
    /**
     * Returns a vector representing the ("look") direction of the 3D object in world space.
     *
     * @param {Vector3} target - The target vector the result is stored to.
     * @return {Vector3} The 3D object's direction in world space.
     */
    getWorldDirection(target) {
      this.updateWorldMatrix(true, false);
      const e = this.matrixWorld.elements;
      return target.set(e[8], e[9], e[10]).normalize();
    }
    /**
     * Abstract method to get intersections between a casted ray and this
     * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
     * implement this method in order to use raycasting.
     *
     * @abstract
     * @param {Raycaster} raycaster - The raycaster.
     * @param {Array<Object>} intersects - An array holding the result of the method.
     */
    raycast() {
    }
    /**
     * Executes the callback on this 3D object and all descendants.
     *
     * Note: Modifying the scene graph inside the callback is discouraged.
     *
     * @param {Function} callback - A callback function that allows to process the current 3D object.
     */
    traverse(callback) {
      callback(this);
      const children = this.children;
      for (let i = 0, l = children.length; i < l; i++) {
        children[i].traverse(callback);
      }
    }
    /**
     * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
     * Descendants of invisible 3D objects are not traversed.
     *
     * Note: Modifying the scene graph inside the callback is discouraged.
     *
     * @param {Function} callback - A callback function that allows to process the current 3D object.
     */
    traverseVisible(callback) {
      if (this.visible === false) return;
      callback(this);
      const children = this.children;
      for (let i = 0, l = children.length; i < l; i++) {
        children[i].traverseVisible(callback);
      }
    }
    /**
     * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
     *
     * Note: Modifying the scene graph inside the callback is discouraged.
     *
     * @param {Function} callback - A callback function that allows to process the current 3D object.
     */
    traverseAncestors(callback) {
      const parent = this.parent;
      if (parent !== null) {
        callback(parent);
        parent.traverseAncestors(callback);
      }
    }
    /**
     * Updates the transformation matrix in local space by computing it from the current
     * position, rotation and scale values.
     */
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      this.matrixWorldNeedsUpdate = true;
    }
    /**
     * Updates the transformation matrix in world space of this 3D objects and its descendants.
     *
     * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
     * local space. The computation of the local and world matrix can be controlled with the
     * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
     * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
     *
     * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
     * when {@link Object3D#matrixWorldAutoUpdate} is set to `false`.
     */
    updateMatrixWorld(force) {
      if (this.matrixAutoUpdate) this.updateMatrix();
      if (this.matrixWorldNeedsUpdate || force) {
        if (this.matrixWorldAutoUpdate === true) {
          if (this.parent === null) {
            this.matrixWorld.copy(this.matrix);
          } else {
            this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
          }
        }
        this.matrixWorldNeedsUpdate = false;
        force = true;
      }
      const children = this.children;
      for (let i = 0, l = children.length; i < l; i++) {
        const child = children[i];
        child.updateMatrixWorld(force);
      }
    }
    /**
     * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
     * update of ancestor and descendant nodes.
     *
     * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
     * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
     */
    updateWorldMatrix(updateParents, updateChildren) {
      const parent = this.parent;
      if (updateParents === true && parent !== null) {
        parent.updateWorldMatrix(true, false);
      }
      if (this.matrixAutoUpdate) this.updateMatrix();
      if (this.matrixWorldAutoUpdate === true) {
        if (this.parent === null) {
          this.matrixWorld.copy(this.matrix);
        } else {
          this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
        }
      }
      if (updateChildren === true) {
        const children = this.children;
        for (let i = 0, l = children.length; i < l; i++) {
          const child = children[i];
          child.updateWorldMatrix(false, true);
        }
      }
    }
    /**
     * Serializes the 3D object into JSON.
     *
     * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized 3D object.
     * @see {@link ObjectLoader#parse}
     */
    toJSON(meta) {
      const isRootObject = meta === void 0 || typeof meta === "string";
      const output = {};
      if (isRootObject) {
        meta = {
          geometries: {},
          materials: {},
          textures: {},
          images: {},
          shapes: {},
          skeletons: {},
          animations: {},
          nodes: {}
        };
        output.metadata = {
          version: 4.7,
          type: "Object",
          generator: "Object3D.toJSON"
        };
      }
      const object = {};
      object.uuid = this.uuid;
      object.type = this.type;
      if (this.name !== "") object.name = this.name;
      if (this.castShadow === true) object.castShadow = true;
      if (this.receiveShadow === true) object.receiveShadow = true;
      if (this.visible === false) object.visible = false;
      if (this.frustumCulled === false) object.frustumCulled = false;
      if (this.renderOrder !== 0) object.renderOrder = this.renderOrder;
      if (Object.keys(this.userData).length > 0) object.userData = this.userData;
      object.layers = this.layers.mask;
      object.matrix = this.matrix.toArray();
      object.up = this.up.toArray();
      if (this.matrixAutoUpdate === false) object.matrixAutoUpdate = false;
      if (this.isInstancedMesh) {
        object.type = "InstancedMesh";
        object.count = this.count;
        object.instanceMatrix = this.instanceMatrix.toJSON();
        if (this.instanceColor !== null) object.instanceColor = this.instanceColor.toJSON();
      }
      if (this.isBatchedMesh) {
        object.type = "BatchedMesh";
        object.perObjectFrustumCulled = this.perObjectFrustumCulled;
        object.sortObjects = this.sortObjects;
        object.drawRanges = this._drawRanges;
        object.reservedRanges = this._reservedRanges;
        object.geometryInfo = this._geometryInfo.map((info) => ({
          ...info,
          boundingBox: info.boundingBox ? info.boundingBox.toJSON() : void 0,
          boundingSphere: info.boundingSphere ? info.boundingSphere.toJSON() : void 0
        }));
        object.instanceInfo = this._instanceInfo.map((info) => ({ ...info }));
        object.availableInstanceIds = this._availableInstanceIds.slice();
        object.availableGeometryIds = this._availableGeometryIds.slice();
        object.nextIndexStart = this._nextIndexStart;
        object.nextVertexStart = this._nextVertexStart;
        object.geometryCount = this._geometryCount;
        object.maxInstanceCount = this._maxInstanceCount;
        object.maxVertexCount = this._maxVertexCount;
        object.maxIndexCount = this._maxIndexCount;
        object.geometryInitialized = this._geometryInitialized;
        object.matricesTexture = this._matricesTexture.toJSON(meta);
        object.indirectTexture = this._indirectTexture.toJSON(meta);
        if (this._colorsTexture !== null) {
          object.colorsTexture = this._colorsTexture.toJSON(meta);
        }
        if (this.boundingSphere !== null) {
          object.boundingSphere = this.boundingSphere.toJSON();
        }
        if (this.boundingBox !== null) {
          object.boundingBox = this.boundingBox.toJSON();
        }
      }
      function serialize(library, element) {
        if (library[element.uuid] === void 0) {
          library[element.uuid] = element.toJSON(meta);
        }
        return element.uuid;
      }
      if (this.isScene) {
        if (this.background) {
          if (this.background.isColor) {
            object.background = this.background.toJSON();
          } else if (this.background.isTexture) {
            object.background = this.background.toJSON(meta).uuid;
          }
        }
        if (this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true) {
          object.environment = this.environment.toJSON(meta).uuid;
        }
      } else if (this.isMesh || this.isLine || this.isPoints) {
        object.geometry = serialize(meta.geometries, this.geometry);
        const parameters = this.geometry.parameters;
        if (parameters !== void 0 && parameters.shapes !== void 0) {
          const shapes2 = parameters.shapes;
          if (Array.isArray(shapes2)) {
            for (let i = 0, l = shapes2.length; i < l; i++) {
              const shape = shapes2[i];
              serialize(meta.shapes, shape);
            }
          } else {
            serialize(meta.shapes, shapes2);
          }
        }
      }
      if (this.isSkinnedMesh) {
        object.bindMode = this.bindMode;
        object.bindMatrix = this.bindMatrix.toArray();
        if (this.skeleton !== void 0) {
          serialize(meta.skeletons, this.skeleton);
          object.skeleton = this.skeleton.uuid;
        }
      }
      if (this.material !== void 0) {
        if (Array.isArray(this.material)) {
          const uuids = [];
          for (let i = 0, l = this.material.length; i < l; i++) {
            uuids.push(serialize(meta.materials, this.material[i]));
          }
          object.material = uuids;
        } else {
          object.material = serialize(meta.materials, this.material);
        }
      }
      if (this.children.length > 0) {
        object.children = [];
        for (let i = 0; i < this.children.length; i++) {
          object.children.push(this.children[i].toJSON(meta).object);
        }
      }
      if (this.animations.length > 0) {
        object.animations = [];
        for (let i = 0; i < this.animations.length; i++) {
          const animation = this.animations[i];
          object.animations.push(serialize(meta.animations, animation));
        }
      }
      if (isRootObject) {
        const geometries = extractFromCache(meta.geometries);
        const materials = extractFromCache(meta.materials);
        const textures = extractFromCache(meta.textures);
        const images = extractFromCache(meta.images);
        const shapes2 = extractFromCache(meta.shapes);
        const skeletons = extractFromCache(meta.skeletons);
        const animations = extractFromCache(meta.animations);
        const nodes = extractFromCache(meta.nodes);
        if (geometries.length > 0) output.geometries = geometries;
        if (materials.length > 0) output.materials = materials;
        if (textures.length > 0) output.textures = textures;
        if (images.length > 0) output.images = images;
        if (shapes2.length > 0) output.shapes = shapes2;
        if (skeletons.length > 0) output.skeletons = skeletons;
        if (animations.length > 0) output.animations = animations;
        if (nodes.length > 0) output.nodes = nodes;
      }
      output.object = object;
      return output;
      function extractFromCache(cache) {
        const values = [];
        for (const key in cache) {
          const data = cache[key];
          delete data.metadata;
          values.push(data);
        }
        return values;
      }
    }
    /**
     * Returns a new 3D object with copied values from this instance.
     *
     * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
     * @return {Object3D} A clone of this instance.
     */
    clone(recursive) {
      return new this.constructor().copy(this, recursive);
    }
    /**
     * Copies the values of the given 3D object to this instance.
     *
     * @param {Object3D} source - The 3D object to copy.
     * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
     * @return {Object3D} A reference to this instance.
     */
    copy(source, recursive = true) {
      this.name = source.name;
      this.up.copy(source.up);
      this.position.copy(source.position);
      this.rotation.order = source.rotation.order;
      this.quaternion.copy(source.quaternion);
      this.scale.copy(source.scale);
      this.matrix.copy(source.matrix);
      this.matrixWorld.copy(source.matrixWorld);
      this.matrixAutoUpdate = source.matrixAutoUpdate;
      this.matrixWorldAutoUpdate = source.matrixWorldAutoUpdate;
      this.matrixWorldNeedsUpdate = source.matrixWorldNeedsUpdate;
      this.layers.mask = source.layers.mask;
      this.visible = source.visible;
      this.castShadow = source.castShadow;
      this.receiveShadow = source.receiveShadow;
      this.frustumCulled = source.frustumCulled;
      this.renderOrder = source.renderOrder;
      this.animations = source.animations.slice();
      this.userData = JSON.parse(JSON.stringify(source.userData));
      if (recursive === true) {
        for (let i = 0; i < source.children.length; i++) {
          const child = source.children[i];
          this.add(child.clone());
        }
      }
      return this;
    }
  };
  Object3D.DEFAULT_UP = /* @__PURE__ */ new Vector3(0, 1, 0);
  Object3D.DEFAULT_MATRIX_AUTO_UPDATE = true;
  Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
  var _v0$1 = /* @__PURE__ */ new Vector3();
  var _v1$3 = /* @__PURE__ */ new Vector3();
  var _v2$2 = /* @__PURE__ */ new Vector3();
  var _v3$2 = /* @__PURE__ */ new Vector3();
  var _vab = /* @__PURE__ */ new Vector3();
  var _vac = /* @__PURE__ */ new Vector3();
  var _vbc = /* @__PURE__ */ new Vector3();
  var _vap = /* @__PURE__ */ new Vector3();
  var _vbp = /* @__PURE__ */ new Vector3();
  var _vcp = /* @__PURE__ */ new Vector3();
  var _v40 = /* @__PURE__ */ new Vector4();
  var _v41 = /* @__PURE__ */ new Vector4();
  var _v42 = /* @__PURE__ */ new Vector4();
  var Triangle = class _Triangle {
    /**
     * Constructs a new triangle.
     *
     * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
     * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
     * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
     */
    constructor(a = new Vector3(), b = new Vector3(), c = new Vector3()) {
      this.a = a;
      this.b = b;
      this.c = c;
    }
    /**
     * Computes the normal vector of a triangle.
     *
     * @param {Vector3} a - The first corner of the triangle.
     * @param {Vector3} b - The second corner of the triangle.
     * @param {Vector3} c - The third corner of the triangle.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The triangle's normal.
     */
    static getNormal(a, b, c, target) {
      target.subVectors(c, b);
      _v0$1.subVectors(a, b);
      target.cross(_v0$1);
      const targetLengthSq = target.lengthSq();
      if (targetLengthSq > 0) {
        return target.multiplyScalar(1 / Math.sqrt(targetLengthSq));
      }
      return target.set(0, 0, 0);
    }
    /**
     * Computes a barycentric coordinates from the given vector.
     * Returns `null` if the triangle is degenerate.
     *
     * @param {Vector3} point - A point in 3D space.
     * @param {Vector3} a - The first corner of the triangle.
     * @param {Vector3} b - The second corner of the triangle.
     * @param {Vector3} c - The third corner of the triangle.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The barycentric coordinates for the given point
     */
    static getBarycoord(point, a, b, c, target) {
      _v0$1.subVectors(c, a);
      _v1$3.subVectors(b, a);
      _v2$2.subVectors(point, a);
      const dot00 = _v0$1.dot(_v0$1);
      const dot01 = _v0$1.dot(_v1$3);
      const dot02 = _v0$1.dot(_v2$2);
      const dot11 = _v1$3.dot(_v1$3);
      const dot12 = _v1$3.dot(_v2$2);
      const denom = dot00 * dot11 - dot01 * dot01;
      if (denom === 0) {
        target.set(0, 0, 0);
        return null;
      }
      const invDenom = 1 / denom;
      const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
      const v = (dot00 * dot12 - dot01 * dot02) * invDenom;
      return target.set(1 - u - v, v, u);
    }
    /**
     * Returns `true` if the given point, when projected onto the plane of the
     * triangle, lies within the triangle.
     *
     * @param {Vector3} point - The point in 3D space to test.
     * @param {Vector3} a - The first corner of the triangle.
     * @param {Vector3} b - The second corner of the triangle.
     * @param {Vector3} c - The third corner of the triangle.
     * @return {boolean} Whether the given point, when projected onto the plane of the
     * triangle, lies within the triangle or not.
     */
    static containsPoint(point, a, b, c) {
      if (this.getBarycoord(point, a, b, c, _v3$2) === null) {
        return false;
      }
      return _v3$2.x >= 0 && _v3$2.y >= 0 && _v3$2.x + _v3$2.y <= 1;
    }
    /**
     * Computes the value barycentrically interpolated for the given point on the
     * triangle. Returns `null` if the triangle is degenerate.
     *
     * @param {Vector3} point - Position of interpolated point.
     * @param {Vector3} p1 - The first corner of the triangle.
     * @param {Vector3} p2 - The second corner of the triangle.
     * @param {Vector3} p3 - The third corner of the triangle.
     * @param {Vector3} v1 - Value to interpolate of first vertex.
     * @param {Vector3} v2 - Value to interpolate of second vertex.
     * @param {Vector3} v3 - Value to interpolate of third vertex.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The interpolated value.
     */
    static getInterpolation(point, p1, p2, p3, v1, v2, v32, target) {
      if (this.getBarycoord(point, p1, p2, p3, _v3$2) === null) {
        target.x = 0;
        target.y = 0;
        if ("z" in target) target.z = 0;
        if ("w" in target) target.w = 0;
        return null;
      }
      target.setScalar(0);
      target.addScaledVector(v1, _v3$2.x);
      target.addScaledVector(v2, _v3$2.y);
      target.addScaledVector(v32, _v3$2.z);
      return target;
    }
    /**
     * Computes the value barycentrically interpolated for the given attribute and indices.
     *
     * @param {BufferAttribute} attr - The attribute to interpolate.
     * @param {number} i1 - Index of first vertex.
     * @param {number} i2 - Index of second vertex.
     * @param {number} i3 - Index of third vertex.
     * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The interpolated attribute value.
     */
    static getInterpolatedAttribute(attr, i1, i2, i3, barycoord, target) {
      _v40.setScalar(0);
      _v41.setScalar(0);
      _v42.setScalar(0);
      _v40.fromBufferAttribute(attr, i1);
      _v41.fromBufferAttribute(attr, i2);
      _v42.fromBufferAttribute(attr, i3);
      target.setScalar(0);
      target.addScaledVector(_v40, barycoord.x);
      target.addScaledVector(_v41, barycoord.y);
      target.addScaledVector(_v42, barycoord.z);
      return target;
    }
    /**
     * Returns `true` if the triangle is oriented towards the given direction.
     *
     * @param {Vector3} a - The first corner of the triangle.
     * @param {Vector3} b - The second corner of the triangle.
     * @param {Vector3} c - The third corner of the triangle.
     * @param {Vector3} direction - The (normalized) direction vector.
     * @return {boolean} Whether the triangle is oriented towards the given direction or not.
     */
    static isFrontFacing(a, b, c, direction) {
      _v0$1.subVectors(c, b);
      _v1$3.subVectors(a, b);
      return _v0$1.cross(_v1$3).dot(direction) < 0 ? true : false;
    }
    /**
     * Sets the triangle's vertices by copying the given values.
     *
     * @param {Vector3} a - The first corner of the triangle.
     * @param {Vector3} b - The second corner of the triangle.
     * @param {Vector3} c - The third corner of the triangle.
     * @return {Triangle} A reference to this triangle.
     */
    set(a, b, c) {
      this.a.copy(a);
      this.b.copy(b);
      this.c.copy(c);
      return this;
    }
    /**
     * Sets the triangle's vertices by copying the given array values.
     *
     * @param {Array<Vector3>} points - An array with 3D points.
     * @param {number} i0 - The array index representing the first corner of the triangle.
     * @param {number} i1 - The array index representing the second corner of the triangle.
     * @param {number} i2 - The array index representing the third corner of the triangle.
     * @return {Triangle} A reference to this triangle.
     */
    setFromPointsAndIndices(points, i0, i1, i2) {
      this.a.copy(points[i0]);
      this.b.copy(points[i1]);
      this.c.copy(points[i2]);
      return this;
    }
    /**
     * Sets the triangle's vertices by copying the given attribute values.
     *
     * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
     * @param {number} i0 - The attribute index representing the first corner of the triangle.
     * @param {number} i1 - The attribute index representing the second corner of the triangle.
     * @param {number} i2 - The attribute index representing the third corner of the triangle.
     * @return {Triangle} A reference to this triangle.
     */
    setFromAttributeAndIndices(attribute, i0, i1, i2) {
      this.a.fromBufferAttribute(attribute, i0);
      this.b.fromBufferAttribute(attribute, i1);
      this.c.fromBufferAttribute(attribute, i2);
      return this;
    }
    /**
     * Returns a new triangle with copied values from this instance.
     *
     * @return {Triangle} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
    /**
     * Copies the values of the given triangle to this instance.
     *
     * @param {Triangle} triangle - The triangle to copy.
     * @return {Triangle} A reference to this triangle.
     */
    copy(triangle) {
      this.a.copy(triangle.a);
      this.b.copy(triangle.b);
      this.c.copy(triangle.c);
      return this;
    }
    /**
     * Computes the area of the triangle.
     *
     * @return {number} The triangle's area.
     */
    getArea() {
      _v0$1.subVectors(this.c, this.b);
      _v1$3.subVectors(this.a, this.b);
      return _v0$1.cross(_v1$3).length() * 0.5;
    }
    /**
     * Computes the midpoint of the triangle.
     *
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The triangle's midpoint.
     */
    getMidpoint(target) {
      return target.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    /**
     * Computes the normal of the triangle.
     *
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The triangle's normal.
     */
    getNormal(target) {
      return _Triangle.getNormal(this.a, this.b, this.c, target);
    }
    /**
     * Computes a plane the triangle lies within.
     *
     * @param {Plane} target - The target vector that is used to store the method's result.
     * @return {Plane} The plane the triangle lies within.
     */
    getPlane(target) {
      return target.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    /**
     * Computes a barycentric coordinates from the given vector.
     * Returns `null` if the triangle is degenerate.
     *
     * @param {Vector3} point - A point in 3D space.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The barycentric coordinates for the given point
     */
    getBarycoord(point, target) {
      return _Triangle.getBarycoord(point, this.a, this.b, this.c, target);
    }
    /**
     * Computes the value barycentrically interpolated for the given point on the
     * triangle. Returns `null` if the triangle is degenerate.
     *
     * @param {Vector3} point - Position of interpolated point.
     * @param {Vector3} v1 - Value to interpolate of first vertex.
     * @param {Vector3} v2 - Value to interpolate of second vertex.
     * @param {Vector3} v3 - Value to interpolate of third vertex.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The interpolated value.
     */
    getInterpolation(point, v1, v2, v32, target) {
      return _Triangle.getInterpolation(point, this.a, this.b, this.c, v1, v2, v32, target);
    }
    /**
     * Returns `true` if the given point, when projected onto the plane of the
     * triangle, lies within the triangle.
     *
     * @param {Vector3} point - The point in 3D space to test.
     * @return {boolean} Whether the given point, when projected onto the plane of the
     * triangle, lies within the triangle or not.
     */
    containsPoint(point) {
      return _Triangle.containsPoint(point, this.a, this.b, this.c);
    }
    /**
     * Returns `true` if the triangle is oriented towards the given direction.
     *
     * @param {Vector3} direction - The (normalized) direction vector.
     * @return {boolean} Whether the triangle is oriented towards the given direction or not.
     */
    isFrontFacing(direction) {
      return _Triangle.isFrontFacing(this.a, this.b, this.c, direction);
    }
    /**
     * Returns `true` if this triangle intersects with the given box.
     *
     * @param {Box3} box - The box to intersect.
     * @return {boolean} Whether this triangle intersects with the given box or not.
     */
    intersectsBox(box) {
      return box.intersectsTriangle(this);
    }
    /**
     * Returns the closest point on the triangle to the given point.
     *
     * @param {Vector3} p - The point to compute the closest point for.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The closest point on the triangle.
     */
    closestPointToPoint(p, target) {
      const a = this.a, b = this.b, c = this.c;
      let v, w2;
      _vab.subVectors(b, a);
      _vac.subVectors(c, a);
      _vap.subVectors(p, a);
      const d1 = _vab.dot(_vap);
      const d2 = _vac.dot(_vap);
      if (d1 <= 0 && d2 <= 0) {
        return target.copy(a);
      }
      _vbp.subVectors(p, b);
      const d3 = _vab.dot(_vbp);
      const d4 = _vac.dot(_vbp);
      if (d3 >= 0 && d4 <= d3) {
        return target.copy(b);
      }
      const vc = d1 * d4 - d3 * d2;
      if (vc <= 0 && d1 >= 0 && d3 <= 0) {
        v = d1 / (d1 - d3);
        return target.copy(a).addScaledVector(_vab, v);
      }
      _vcp.subVectors(p, c);
      const d5 = _vab.dot(_vcp);
      const d6 = _vac.dot(_vcp);
      if (d6 >= 0 && d5 <= d6) {
        return target.copy(c);
      }
      const vb = d5 * d2 - d1 * d6;
      if (vb <= 0 && d2 >= 0 && d6 <= 0) {
        w2 = d2 / (d2 - d6);
        return target.copy(a).addScaledVector(_vac, w2);
      }
      const va = d3 * d6 - d5 * d4;
      if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
        _vbc.subVectors(c, b);
        w2 = (d4 - d3) / (d4 - d3 + (d5 - d6));
        return target.copy(b).addScaledVector(_vbc, w2);
      }
      const denom = 1 / (va + vb + vc);
      v = vb * denom;
      w2 = vc * denom;
      return target.copy(a).addScaledVector(_vab, v).addScaledVector(_vac, w2);
    }
    /**
     * Returns `true` if this triangle is equal with the given one.
     *
     * @param {Triangle} triangle - The triangle to test for equality.
     * @return {boolean} Whether this triangle is equal with the given one.
     */
    equals(triangle) {
      return triangle.a.equals(this.a) && triangle.b.equals(this.b) && triangle.c.equals(this.c);
    }
  };
  var _colorKeywords = {
    "aliceblue": 15792383,
    "antiquewhite": 16444375,
    "aqua": 65535,
    "aquamarine": 8388564,
    "azure": 15794175,
    "beige": 16119260,
    "bisque": 16770244,
    "black": 0,
    "blanchedalmond": 16772045,
    "blue": 255,
    "blueviolet": 9055202,
    "brown": 10824234,
    "burlywood": 14596231,
    "cadetblue": 6266528,
    "chartreuse": 8388352,
    "chocolate": 13789470,
    "coral": 16744272,
    "cornflowerblue": 6591981,
    "cornsilk": 16775388,
    "crimson": 14423100,
    "cyan": 65535,
    "darkblue": 139,
    "darkcyan": 35723,
    "darkgoldenrod": 12092939,
    "darkgray": 11119017,
    "darkgreen": 25600,
    "darkgrey": 11119017,
    "darkkhaki": 12433259,
    "darkmagenta": 9109643,
    "darkolivegreen": 5597999,
    "darkorange": 16747520,
    "darkorchid": 10040012,
    "darkred": 9109504,
    "darksalmon": 15308410,
    "darkseagreen": 9419919,
    "darkslateblue": 4734347,
    "darkslategray": 3100495,
    "darkslategrey": 3100495,
    "darkturquoise": 52945,
    "darkviolet": 9699539,
    "deeppink": 16716947,
    "deepskyblue": 49151,
    "dimgray": 6908265,
    "dimgrey": 6908265,
    "dodgerblue": 2003199,
    "firebrick": 11674146,
    "floralwhite": 16775920,
    "forestgreen": 2263842,
    "fuchsia": 16711935,
    "gainsboro": 14474460,
    "ghostwhite": 16316671,
    "gold": 16766720,
    "goldenrod": 14329120,
    "gray": 8421504,
    "green": 32768,
    "greenyellow": 11403055,
    "grey": 8421504,
    "honeydew": 15794160,
    "hotpink": 16738740,
    "indianred": 13458524,
    "indigo": 4915330,
    "ivory": 16777200,
    "khaki": 15787660,
    "lavender": 15132410,
    "lavenderblush": 16773365,
    "lawngreen": 8190976,
    "lemonchiffon": 16775885,
    "lightblue": 11393254,
    "lightcoral": 15761536,
    "lightcyan": 14745599,
    "lightgoldenrodyellow": 16448210,
    "lightgray": 13882323,
    "lightgreen": 9498256,
    "lightgrey": 13882323,
    "lightpink": 16758465,
    "lightsalmon": 16752762,
    "lightseagreen": 2142890,
    "lightskyblue": 8900346,
    "lightslategray": 7833753,
    "lightslategrey": 7833753,
    "lightsteelblue": 11584734,
    "lightyellow": 16777184,
    "lime": 65280,
    "limegreen": 3329330,
    "linen": 16445670,
    "magenta": 16711935,
    "maroon": 8388608,
    "mediumaquamarine": 6737322,
    "mediumblue": 205,
    "mediumorchid": 12211667,
    "mediumpurple": 9662683,
    "mediumseagreen": 3978097,
    "mediumslateblue": 8087790,
    "mediumspringgreen": 64154,
    "mediumturquoise": 4772300,
    "mediumvioletred": 13047173,
    "midnightblue": 1644912,
    "mintcream": 16121850,
    "mistyrose": 16770273,
    "moccasin": 16770229,
    "navajowhite": 16768685,
    "navy": 128,
    "oldlace": 16643558,
    "olive": 8421376,
    "olivedrab": 7048739,
    "orange": 16753920,
    "orangered": 16729344,
    "orchid": 14315734,
    "palegoldenrod": 15657130,
    "palegreen": 10025880,
    "paleturquoise": 11529966,
    "palevioletred": 14381203,
    "papayawhip": 16773077,
    "peachpuff": 16767673,
    "peru": 13468991,
    "pink": 16761035,
    "plum": 14524637,
    "powderblue": 11591910,
    "purple": 8388736,
    "rebeccapurple": 6697881,
    "red": 16711680,
    "rosybrown": 12357519,
    "royalblue": 4286945,
    "saddlebrown": 9127187,
    "salmon": 16416882,
    "sandybrown": 16032864,
    "seagreen": 3050327,
    "seashell": 16774638,
    "sienna": 10506797,
    "silver": 12632256,
    "skyblue": 8900331,
    "slateblue": 6970061,
    "slategray": 7372944,
    "slategrey": 7372944,
    "snow": 16775930,
    "springgreen": 65407,
    "steelblue": 4620980,
    "tan": 13808780,
    "teal": 32896,
    "thistle": 14204888,
    "tomato": 16737095,
    "turquoise": 4251856,
    "violet": 15631086,
    "wheat": 16113331,
    "white": 16777215,
    "whitesmoke": 16119285,
    "yellow": 16776960,
    "yellowgreen": 10145074
  };
  var _hslA = { h: 0, s: 0, l: 0 };
  var _hslB = { h: 0, s: 0, l: 0 };
  function hue2rgb(p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * 6 * (2 / 3 - t);
    return p;
  }
  var Color = class {
    /**
     * Constructs a new color.
     *
     * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
     * and that method is used throughout the rest of the documentation.
     *
     * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
     * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
     * @param {number} [g] - The green component.
     * @param {number} [b] - The blue component.
     */
    constructor(r, g, b) {
      this.isColor = true;
      this.r = 1;
      this.g = 1;
      this.b = 1;
      return this.set(r, g, b);
    }
    /**
     * Sets the colors's components from the given values.
     *
     * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
     * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
     * @param {number} [g] - The green component.
     * @param {number} [b] - The blue component.
     * @return {Color} A reference to this color.
     */
    set(r, g, b) {
      if (g === void 0 && b === void 0) {
        const value = r;
        if (value && value.isColor) {
          this.copy(value);
        } else if (typeof value === "number") {
          this.setHex(value);
        } else if (typeof value === "string") {
          this.setStyle(value);
        }
      } else {
        this.setRGB(r, g, b);
      }
      return this;
    }
    /**
     * Sets the colors's components to the given scalar value.
     *
     * @param {number} scalar - The scalar value.
     * @return {Color} A reference to this color.
     */
    setScalar(scalar) {
      this.r = scalar;
      this.g = scalar;
      this.b = scalar;
      return this;
    }
    /**
     * Sets this color from a hexadecimal value.
     *
     * @param {number} hex - The hexadecimal value.
     * @param {string} [colorSpace=SRGBColorSpace] - The color space.
     * @return {Color} A reference to this color.
     */
    setHex(hex, colorSpace = SRGBColorSpace) {
      hex = Math.floor(hex);
      this.r = (hex >> 16 & 255) / 255;
      this.g = (hex >> 8 & 255) / 255;
      this.b = (hex & 255) / 255;
      ColorManagement.colorSpaceToWorking(this, colorSpace);
      return this;
    }
    /**
     * Sets this color from RGB values.
     *
     * @param {number} r - Red channel value between `0.0` and `1.0`.
     * @param {number} g - Green channel value between `0.0` and `1.0`.
     * @param {number} b - Blue channel value between `0.0` and `1.0`.
     * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
     * @return {Color} A reference to this color.
     */
    setRGB(r, g, b, colorSpace = ColorManagement.workingColorSpace) {
      this.r = r;
      this.g = g;
      this.b = b;
      ColorManagement.colorSpaceToWorking(this, colorSpace);
      return this;
    }
    /**
     * Sets this color from RGB values.
     *
     * @param {number} h - Hue value between `0.0` and `1.0`.
     * @param {number} s - Saturation value between `0.0` and `1.0`.
     * @param {number} l - Lightness value between `0.0` and `1.0`.
     * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
     * @return {Color} A reference to this color.
     */
    setHSL(h, s, l, colorSpace = ColorManagement.workingColorSpace) {
      h = euclideanModulo(h, 1);
      s = clamp(s, 0, 1);
      l = clamp(l, 0, 1);
      if (s === 0) {
        this.r = this.g = this.b = l;
      } else {
        const p = l <= 0.5 ? l * (1 + s) : l + s - l * s;
        const q = 2 * l - p;
        this.r = hue2rgb(q, p, h + 1 / 3);
        this.g = hue2rgb(q, p, h);
        this.b = hue2rgb(q, p, h - 1 / 3);
      }
      ColorManagement.colorSpaceToWorking(this, colorSpace);
      return this;
    }
    /**
     * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
     * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
     * any [X11 color name]{@link https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart} -
     * all 140 color names are supported).
     *
     * @param {string} style - Color as a CSS-style string.
     * @param {string} [colorSpace=SRGBColorSpace] - The color space.
     * @return {Color} A reference to this color.
     */
    setStyle(style, colorSpace = SRGBColorSpace) {
      function handleAlpha(string) {
        if (string === void 0) return;
        if (parseFloat(string) < 1) {
          console.warn("THREE.Color: Alpha component of " + style + " will be ignored.");
        }
      }
      let m2;
      if (m2 = /^(\w+)\(([^\)]*)\)/.exec(style)) {
        let color;
        const name = m2[1];
        const components = m2[2];
        switch (name) {
          case "rgb":
          case "rgba":
            if (color = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
              handleAlpha(color[4]);
              return this.setRGB(
                Math.min(255, parseInt(color[1], 10)) / 255,
                Math.min(255, parseInt(color[2], 10)) / 255,
                Math.min(255, parseInt(color[3], 10)) / 255,
                colorSpace
              );
            }
            if (color = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
              handleAlpha(color[4]);
              return this.setRGB(
                Math.min(100, parseInt(color[1], 10)) / 100,
                Math.min(100, parseInt(color[2], 10)) / 100,
                Math.min(100, parseInt(color[3], 10)) / 100,
                colorSpace
              );
            }
            break;
          case "hsl":
          case "hsla":
            if (color = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
              handleAlpha(color[4]);
              return this.setHSL(
                parseFloat(color[1]) / 360,
                parseFloat(color[2]) / 100,
                parseFloat(color[3]) / 100,
                colorSpace
              );
            }
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + style);
        }
      } else if (m2 = /^\#([A-Fa-f\d]+)$/.exec(style)) {
        const hex = m2[1];
        const size = hex.length;
        if (size === 3) {
          return this.setRGB(
            parseInt(hex.charAt(0), 16) / 15,
            parseInt(hex.charAt(1), 16) / 15,
            parseInt(hex.charAt(2), 16) / 15,
            colorSpace
          );
        } else if (size === 6) {
          return this.setHex(parseInt(hex, 16), colorSpace);
        } else {
          console.warn("THREE.Color: Invalid hex color " + style);
        }
      } else if (style && style.length > 0) {
        return this.setColorName(style, colorSpace);
      }
      return this;
    }
    /**
     * Sets this color from a color name. Faster than {@link Color#setStyle} if
     * you don't need the other CSS-style formats.
     *
     * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
     * ```js
     * Color.NAMES.aliceblue // returns 0xF0F8FF
     * ```
     *
     * @param {string} style - The color name.
     * @param {string} [colorSpace=SRGBColorSpace] - The color space.
     * @return {Color} A reference to this color.
     */
    setColorName(style, colorSpace = SRGBColorSpace) {
      const hex = _colorKeywords[style.toLowerCase()];
      if (hex !== void 0) {
        this.setHex(hex, colorSpace);
      } else {
        console.warn("THREE.Color: Unknown color " + style);
      }
      return this;
    }
    /**
     * Returns a new color with copied values from this instance.
     *
     * @return {Color} A clone of this instance.
     */
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    /**
     * Copies the values of the given color to this instance.
     *
     * @param {Color} color - The color to copy.
     * @return {Color} A reference to this color.
     */
    copy(color) {
      this.r = color.r;
      this.g = color.g;
      this.b = color.b;
      return this;
    }
    /**
     * Copies the given color into this color, and then converts this color from
     * `SRGBColorSpace` to `LinearSRGBColorSpace`.
     *
     * @param {Color} color - The color to copy/convert.
     * @return {Color} A reference to this color.
     */
    copySRGBToLinear(color) {
      this.r = SRGBToLinear(color.r);
      this.g = SRGBToLinear(color.g);
      this.b = SRGBToLinear(color.b);
      return this;
    }
    /**
     * Copies the given color into this color, and then converts this color from
     * `LinearSRGBColorSpace` to `SRGBColorSpace`.
     *
     * @param {Color} color - The color to copy/convert.
     * @return {Color} A reference to this color.
     */
    copyLinearToSRGB(color) {
      this.r = LinearToSRGB(color.r);
      this.g = LinearToSRGB(color.g);
      this.b = LinearToSRGB(color.b);
      return this;
    }
    /**
     * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
     *
     * @return {Color} A reference to this color.
     */
    convertSRGBToLinear() {
      this.copySRGBToLinear(this);
      return this;
    }
    /**
     * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
     *
     * @return {Color} A reference to this color.
     */
    convertLinearToSRGB() {
      this.copyLinearToSRGB(this);
      return this;
    }
    /**
     * Returns the hexadecimal value of this color.
     *
     * @param {string} [colorSpace=SRGBColorSpace] - The color space.
     * @return {number} The hexadecimal value.
     */
    getHex(colorSpace = SRGBColorSpace) {
      ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
      return Math.round(clamp(_color.r * 255, 0, 255)) * 65536 + Math.round(clamp(_color.g * 255, 0, 255)) * 256 + Math.round(clamp(_color.b * 255, 0, 255));
    }
    /**
     * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
     *
     * @param {string} [colorSpace=SRGBColorSpace] - The color space.
     * @return {string} The hexadecimal value as a string.
     */
    getHexString(colorSpace = SRGBColorSpace) {
      return ("000000" + this.getHex(colorSpace).toString(16)).slice(-6);
    }
    /**
     * Converts the colors RGB values into the HSL format and stores them into the
     * given target object.
     *
     * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
     * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
     * @return {{h:number,s:number,l:number}} The HSL representation of this color.
     */
    getHSL(target, colorSpace = ColorManagement.workingColorSpace) {
      ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
      const r = _color.r, g = _color.g, b = _color.b;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let hue, saturation;
      const lightness = (min + max) / 2;
      if (min === max) {
        hue = 0;
        saturation = 0;
      } else {
        const delta = max - min;
        saturation = lightness <= 0.5 ? delta / (max + min) : delta / (2 - max - min);
        switch (max) {
          case r:
            hue = (g - b) / delta + (g < b ? 6 : 0);
            break;
          case g:
            hue = (b - r) / delta + 2;
            break;
          case b:
            hue = (r - g) / delta + 4;
            break;
        }
        hue /= 6;
      }
      target.h = hue;
      target.s = saturation;
      target.l = lightness;
      return target;
    }
    /**
     * Returns the RGB values of this color and stores them into the given target object.
     *
     * @param {Color} target - The target color that is used to store the method's result.
     * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
     * @return {Color} The RGB representation of this color.
     */
    getRGB(target, colorSpace = ColorManagement.workingColorSpace) {
      ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
      target.r = _color.r;
      target.g = _color.g;
      target.b = _color.b;
      return target;
    }
    /**
     * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
     *
     * @param {string} [colorSpace=SRGBColorSpace] - The color space.
     * @return {string} The CSS representation of this color.
     */
    getStyle(colorSpace = SRGBColorSpace) {
      ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
      const r = _color.r, g = _color.g, b = _color.b;
      if (colorSpace !== SRGBColorSpace) {
        return `color(${colorSpace} ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)})`;
      }
      return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
    }
    /**
     * Adds the given HSL values to this color's values.
     * Internally, this converts the color's RGB values to HSL, adds HSL
     * and then converts the color back to RGB.
     *
     * @param {number} h - Hue value between `0.0` and `1.0`.
     * @param {number} s - Saturation value between `0.0` and `1.0`.
     * @param {number} l - Lightness value between `0.0` and `1.0`.
     * @return {Color} A reference to this color.
     */
    offsetHSL(h, s, l) {
      this.getHSL(_hslA);
      return this.setHSL(_hslA.h + h, _hslA.s + s, _hslA.l + l);
    }
    /**
     * Adds the RGB values of the given color to the RGB values of this color.
     *
     * @param {Color} color - The color to add.
     * @return {Color} A reference to this color.
     */
    add(color) {
      this.r += color.r;
      this.g += color.g;
      this.b += color.b;
      return this;
    }
    /**
     * Adds the RGB values of the given colors and stores the result in this instance.
     *
     * @param {Color} color1 - The first color.
     * @param {Color} color2 - The second color.
     * @return {Color} A reference to this color.
     */
    addColors(color1, color2) {
      this.r = color1.r + color2.r;
      this.g = color1.g + color2.g;
      this.b = color1.b + color2.b;
      return this;
    }
    /**
     * Adds the given scalar value to the RGB values of this color.
     *
     * @param {number} s - The scalar to add.
     * @return {Color} A reference to this color.
     */
    addScalar(s) {
      this.r += s;
      this.g += s;
      this.b += s;
      return this;
    }
    /**
     * Subtracts the RGB values of the given color from the RGB values of this color.
     *
     * @param {Color} color - The color to subtract.
     * @return {Color} A reference to this color.
     */
    sub(color) {
      this.r = Math.max(0, this.r - color.r);
      this.g = Math.max(0, this.g - color.g);
      this.b = Math.max(0, this.b - color.b);
      return this;
    }
    /**
     * Multiplies the RGB values of the given color with the RGB values of this color.
     *
     * @param {Color} color - The color to multiply.
     * @return {Color} A reference to this color.
     */
    multiply(color) {
      this.r *= color.r;
      this.g *= color.g;
      this.b *= color.b;
      return this;
    }
    /**
     * Multiplies the given scalar value with the RGB values of this color.
     *
     * @param {number} s - The scalar to multiply.
     * @return {Color} A reference to this color.
     */
    multiplyScalar(s) {
      this.r *= s;
      this.g *= s;
      this.b *= s;
      return this;
    }
    /**
     * Linearly interpolates this color's RGB values toward the RGB values of the
     * given color. The alpha argument can be thought of as the ratio between
     * the two colors, where `0.0` is this color and `1.0` is the first argument.
     *
     * @param {Color} color - The color to converge on.
     * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
     * @return {Color} A reference to this color.
     */
    lerp(color, alpha) {
      this.r += (color.r - this.r) * alpha;
      this.g += (color.g - this.g) * alpha;
      this.b += (color.b - this.b) * alpha;
      return this;
    }
    /**
     * Linearly interpolates between the given colors and stores the result in this instance.
     * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
     * is the first and `1.0` is the second color.
     *
     * @param {Color} color1 - The first color.
     * @param {Color} color2 - The second color.
     * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
     * @return {Color} A reference to this color.
     */
    lerpColors(color1, color2, alpha) {
      this.r = color1.r + (color2.r - color1.r) * alpha;
      this.g = color1.g + (color2.g - color1.g) * alpha;
      this.b = color1.b + (color2.b - color1.b) * alpha;
      return this;
    }
    /**
     * Linearly interpolates this color's HSL values toward the HSL values of the
     * given color. It differs from {@link Color#lerp} by not interpolating straight
     * from one color to the other, but instead going through all the hues in between
     * those two colors. The alpha argument can be thought of as the ratio between
     * the two colors, where 0.0 is this color and 1.0 is the first argument.
     *
     * @param {Color} color - The color to converge on.
     * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
     * @return {Color} A reference to this color.
     */
    lerpHSL(color, alpha) {
      this.getHSL(_hslA);
      color.getHSL(_hslB);
      const h = lerp(_hslA.h, _hslB.h, alpha);
      const s = lerp(_hslA.s, _hslB.s, alpha);
      const l = lerp(_hslA.l, _hslB.l, alpha);
      this.setHSL(h, s, l);
      return this;
    }
    /**
     * Sets the color's RGB components from the given 3D vector.
     *
     * @param {Vector3} v - The vector to set.
     * @return {Color} A reference to this color.
     */
    setFromVector3(v) {
      this.r = v.x;
      this.g = v.y;
      this.b = v.z;
      return this;
    }
    /**
     * Transforms this color with the given 3x3 matrix.
     *
     * @param {Matrix3} m - The matrix.
     * @return {Color} A reference to this color.
     */
    applyMatrix3(m2) {
      const r = this.r, g = this.g, b = this.b;
      const e = m2.elements;
      this.r = e[0] * r + e[3] * g + e[6] * b;
      this.g = e[1] * r + e[4] * g + e[7] * b;
      this.b = e[2] * r + e[5] * g + e[8] * b;
      return this;
    }
    /**
     * Returns `true` if this color is equal with the given one.
     *
     * @param {Color} c - The color to test for equality.
     * @return {boolean} Whether this bounding color is equal with the given one.
     */
    equals(c) {
      return c.r === this.r && c.g === this.g && c.b === this.b;
    }
    /**
     * Sets this color's RGB components from the given array.
     *
     * @param {Array<number>} array - An array holding the RGB values.
     * @param {number} [offset=0] - The offset into the array.
     * @return {Color} A reference to this color.
     */
    fromArray(array, offset = 0) {
      this.r = array[offset];
      this.g = array[offset + 1];
      this.b = array[offset + 2];
      return this;
    }
    /**
     * Writes the RGB components of this color to the given array. If no array is provided,
     * the method returns a new instance.
     *
     * @param {Array<number>} [array=[]] - The target array holding the color components.
     * @param {number} [offset=0] - Index of the first element in the array.
     * @return {Array<number>} The color components.
     */
    toArray(array = [], offset = 0) {
      array[offset] = this.r;
      array[offset + 1] = this.g;
      array[offset + 2] = this.b;
      return array;
    }
    /**
     * Sets the components of this color from the given buffer attribute.
     *
     * @param {BufferAttribute} attribute - The buffer attribute holding color data.
     * @param {number} index - The index into the attribute.
     * @return {Color} A reference to this color.
     */
    fromBufferAttribute(attribute, index) {
      this.r = attribute.getX(index);
      this.g = attribute.getY(index);
      this.b = attribute.getZ(index);
      return this;
    }
    /**
     * This methods defines the serialization result of this class. Returns the color
     * as a hexadecimal value.
     *
     * @return {number} The hexadecimal value.
     */
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r;
      yield this.g;
      yield this.b;
    }
  };
  var _color = /* @__PURE__ */ new Color();
  Color.NAMES = _colorKeywords;
  var _materialId = 0;
  var Material = class extends EventDispatcher {
    /**
     * Constructs a new material.
     */
    constructor() {
      super();
      this.isMaterial = true;
      Object.defineProperty(this, "id", { value: _materialId++ });
      this.uuid = generateUUID();
      this.name = "";
      this.type = "Material";
      this.blending = NormalBlending;
      this.side = FrontSide;
      this.vertexColors = false;
      this.opacity = 1;
      this.transparent = false;
      this.alphaHash = false;
      this.blendSrc = SrcAlphaFactor;
      this.blendDst = OneMinusSrcAlphaFactor;
      this.blendEquation = AddEquation;
      this.blendSrcAlpha = null;
      this.blendDstAlpha = null;
      this.blendEquationAlpha = null;
      this.blendColor = new Color(0, 0, 0);
      this.blendAlpha = 0;
      this.depthFunc = LessEqualDepth;
      this.depthTest = true;
      this.depthWrite = true;
      this.stencilWriteMask = 255;
      this.stencilFunc = AlwaysStencilFunc;
      this.stencilRef = 0;
      this.stencilFuncMask = 255;
      this.stencilFail = KeepStencilOp;
      this.stencilZFail = KeepStencilOp;
      this.stencilZPass = KeepStencilOp;
      this.stencilWrite = false;
      this.clippingPlanes = null;
      this.clipIntersection = false;
      this.clipShadows = false;
      this.shadowSide = null;
      this.colorWrite = true;
      this.precision = null;
      this.polygonOffset = false;
      this.polygonOffsetFactor = 0;
      this.polygonOffsetUnits = 0;
      this.dithering = false;
      this.alphaToCoverage = false;
      this.premultipliedAlpha = false;
      this.forceSinglePass = false;
      this.allowOverride = true;
      this.visible = true;
      this.toneMapped = true;
      this.userData = {};
      this.version = 0;
      this._alphaTest = 0;
    }
    /**
     * Sets the alpha value to be used when running an alpha test. The material
     * will not be rendered if the opacity is lower than this value.
     *
     * @type {number}
     * @readonly
     * @default 0
     */
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(value) {
      if (this._alphaTest > 0 !== value > 0) {
        this.version++;
      }
      this._alphaTest = value;
    }
    /**
     * An optional callback that is executed immediately before the material is used to render a 3D object.
     *
     * This method can only be used when rendering with {@link WebGLRenderer}.
     *
     * @param {WebGLRenderer} renderer - The renderer.
     * @param {Scene} scene - The scene.
     * @param {Camera} camera - The camera that is used to render the scene.
     * @param {BufferGeometry} geometry - The 3D object's geometry.
     * @param {Object3D} object - The 3D object.
     * @param {Object} group - The geometry group data.
     */
    onBeforeRender() {
    }
    /**
     * An optional callback that is executed immediately before the shader
     * program is compiled. This function is called with the shader source code
     * as a parameter. Useful for the modification of built-in materials.
     *
     * This method can only be used when rendering with {@link WebGLRenderer}. The
     * recommended approach when customizing materials is to use `WebGPURenderer` with the new
     * Node Material system and [TSL]{@link https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language}.
     *
     * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
     * @param {WebGLRenderer} renderer - A reference to the renderer.
     */
    onBeforeCompile() {
    }
    /**
     * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
     * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
     * shader or recompile the shader for this material as needed.
     *
     * This method can only be used when rendering with {@link WebGLRenderer}.
     *
     * @return {string} The custom program cache key.
     */
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    /**
     * This method can be used to set default values from parameter objects.
     * It is a generic implementation so it can be used with different types
     * of materials.
     *
     * @param {Object} [values] - The material values to set.
     */
    setValues(values) {
      if (values === void 0) return;
      for (const key in values) {
        const newValue = values[key];
        if (newValue === void 0) {
          console.warn(`THREE.Material: parameter '${key}' has value of undefined.`);
          continue;
        }
        const currentValue = this[key];
        if (currentValue === void 0) {
          console.warn(`THREE.Material: '${key}' is not a property of THREE.${this.type}.`);
          continue;
        }
        if (currentValue && currentValue.isColor) {
          currentValue.set(newValue);
        } else if (currentValue && currentValue.isVector3 && (newValue && newValue.isVector3)) {
          currentValue.copy(newValue);
        } else {
          this[key] = newValue;
        }
      }
    }
    /**
     * Serializes the material into JSON.
     *
     * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized material.
     * @see {@link ObjectLoader#parse}
     */
    toJSON(meta) {
      const isRootObject = meta === void 0 || typeof meta === "string";
      if (isRootObject) {
        meta = {
          textures: {},
          images: {}
        };
      }
      const data = {
        metadata: {
          version: 4.7,
          type: "Material",
          generator: "Material.toJSON"
        }
      };
      data.uuid = this.uuid;
      data.type = this.type;
      if (this.name !== "") data.name = this.name;
      if (this.color && this.color.isColor) data.color = this.color.getHex();
      if (this.roughness !== void 0) data.roughness = this.roughness;
      if (this.metalness !== void 0) data.metalness = this.metalness;
      if (this.sheen !== void 0) data.sheen = this.sheen;
      if (this.sheenColor && this.sheenColor.isColor) data.sheenColor = this.sheenColor.getHex();
      if (this.sheenRoughness !== void 0) data.sheenRoughness = this.sheenRoughness;
      if (this.emissive && this.emissive.isColor) data.emissive = this.emissive.getHex();
      if (this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1) data.emissiveIntensity = this.emissiveIntensity;
      if (this.specular && this.specular.isColor) data.specular = this.specular.getHex();
      if (this.specularIntensity !== void 0) data.specularIntensity = this.specularIntensity;
      if (this.specularColor && this.specularColor.isColor) data.specularColor = this.specularColor.getHex();
      if (this.shininess !== void 0) data.shininess = this.shininess;
      if (this.clearcoat !== void 0) data.clearcoat = this.clearcoat;
      if (this.clearcoatRoughness !== void 0) data.clearcoatRoughness = this.clearcoatRoughness;
      if (this.clearcoatMap && this.clearcoatMap.isTexture) {
        data.clearcoatMap = this.clearcoatMap.toJSON(meta).uuid;
      }
      if (this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture) {
        data.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(meta).uuid;
      }
      if (this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture) {
        data.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(meta).uuid;
        data.clearcoatNormalScale = this.clearcoatNormalScale.toArray();
      }
      if (this.sheenColorMap && this.sheenColorMap.isTexture) {
        data.sheenColorMap = this.sheenColorMap.toJSON(meta).uuid;
      }
      if (this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture) {
        data.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(meta).uuid;
      }
      if (this.dispersion !== void 0) data.dispersion = this.dispersion;
      if (this.iridescence !== void 0) data.iridescence = this.iridescence;
      if (this.iridescenceIOR !== void 0) data.iridescenceIOR = this.iridescenceIOR;
      if (this.iridescenceThicknessRange !== void 0) data.iridescenceThicknessRange = this.iridescenceThicknessRange;
      if (this.iridescenceMap && this.iridescenceMap.isTexture) {
        data.iridescenceMap = this.iridescenceMap.toJSON(meta).uuid;
      }
      if (this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture) {
        data.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(meta).uuid;
      }
      if (this.anisotropy !== void 0) data.anisotropy = this.anisotropy;
      if (this.anisotropyRotation !== void 0) data.anisotropyRotation = this.anisotropyRotation;
      if (this.anisotropyMap && this.anisotropyMap.isTexture) {
        data.anisotropyMap = this.anisotropyMap.toJSON(meta).uuid;
      }
      if (this.map && this.map.isTexture) data.map = this.map.toJSON(meta).uuid;
      if (this.matcap && this.matcap.isTexture) data.matcap = this.matcap.toJSON(meta).uuid;
      if (this.alphaMap && this.alphaMap.isTexture) data.alphaMap = this.alphaMap.toJSON(meta).uuid;
      if (this.lightMap && this.lightMap.isTexture) {
        data.lightMap = this.lightMap.toJSON(meta).uuid;
        data.lightMapIntensity = this.lightMapIntensity;
      }
      if (this.aoMap && this.aoMap.isTexture) {
        data.aoMap = this.aoMap.toJSON(meta).uuid;
        data.aoMapIntensity = this.aoMapIntensity;
      }
      if (this.bumpMap && this.bumpMap.isTexture) {
        data.bumpMap = this.bumpMap.toJSON(meta).uuid;
        data.bumpScale = this.bumpScale;
      }
      if (this.normalMap && this.normalMap.isTexture) {
        data.normalMap = this.normalMap.toJSON(meta).uuid;
        data.normalMapType = this.normalMapType;
        data.normalScale = this.normalScale.toArray();
      }
      if (this.displacementMap && this.displacementMap.isTexture) {
        data.displacementMap = this.displacementMap.toJSON(meta).uuid;
        data.displacementScale = this.displacementScale;
        data.displacementBias = this.displacementBias;
      }
      if (this.roughnessMap && this.roughnessMap.isTexture) data.roughnessMap = this.roughnessMap.toJSON(meta).uuid;
      if (this.metalnessMap && this.metalnessMap.isTexture) data.metalnessMap = this.metalnessMap.toJSON(meta).uuid;
      if (this.emissiveMap && this.emissiveMap.isTexture) data.emissiveMap = this.emissiveMap.toJSON(meta).uuid;
      if (this.specularMap && this.specularMap.isTexture) data.specularMap = this.specularMap.toJSON(meta).uuid;
      if (this.specularIntensityMap && this.specularIntensityMap.isTexture) data.specularIntensityMap = this.specularIntensityMap.toJSON(meta).uuid;
      if (this.specularColorMap && this.specularColorMap.isTexture) data.specularColorMap = this.specularColorMap.toJSON(meta).uuid;
      if (this.envMap && this.envMap.isTexture) {
        data.envMap = this.envMap.toJSON(meta).uuid;
        if (this.combine !== void 0) data.combine = this.combine;
      }
      if (this.envMapRotation !== void 0) data.envMapRotation = this.envMapRotation.toArray();
      if (this.envMapIntensity !== void 0) data.envMapIntensity = this.envMapIntensity;
      if (this.reflectivity !== void 0) data.reflectivity = this.reflectivity;
      if (this.refractionRatio !== void 0) data.refractionRatio = this.refractionRatio;
      if (this.gradientMap && this.gradientMap.isTexture) {
        data.gradientMap = this.gradientMap.toJSON(meta).uuid;
      }
      if (this.transmission !== void 0) data.transmission = this.transmission;
      if (this.transmissionMap && this.transmissionMap.isTexture) data.transmissionMap = this.transmissionMap.toJSON(meta).uuid;
      if (this.thickness !== void 0) data.thickness = this.thickness;
      if (this.thicknessMap && this.thicknessMap.isTexture) data.thicknessMap = this.thicknessMap.toJSON(meta).uuid;
      if (this.attenuationDistance !== void 0 && this.attenuationDistance !== Infinity) data.attenuationDistance = this.attenuationDistance;
      if (this.attenuationColor !== void 0) data.attenuationColor = this.attenuationColor.getHex();
      if (this.size !== void 0) data.size = this.size;
      if (this.shadowSide !== null) data.shadowSide = this.shadowSide;
      if (this.sizeAttenuation !== void 0) data.sizeAttenuation = this.sizeAttenuation;
      if (this.blending !== NormalBlending) data.blending = this.blending;
      if (this.side !== FrontSide) data.side = this.side;
      if (this.vertexColors === true) data.vertexColors = true;
      if (this.opacity < 1) data.opacity = this.opacity;
      if (this.transparent === true) data.transparent = true;
      if (this.blendSrc !== SrcAlphaFactor) data.blendSrc = this.blendSrc;
      if (this.blendDst !== OneMinusSrcAlphaFactor) data.blendDst = this.blendDst;
      if (this.blendEquation !== AddEquation) data.blendEquation = this.blendEquation;
      if (this.blendSrcAlpha !== null) data.blendSrcAlpha = this.blendSrcAlpha;
      if (this.blendDstAlpha !== null) data.blendDstAlpha = this.blendDstAlpha;
      if (this.blendEquationAlpha !== null) data.blendEquationAlpha = this.blendEquationAlpha;
      if (this.blendColor && this.blendColor.isColor) data.blendColor = this.blendColor.getHex();
      if (this.blendAlpha !== 0) data.blendAlpha = this.blendAlpha;
      if (this.depthFunc !== LessEqualDepth) data.depthFunc = this.depthFunc;
      if (this.depthTest === false) data.depthTest = this.depthTest;
      if (this.depthWrite === false) data.depthWrite = this.depthWrite;
      if (this.colorWrite === false) data.colorWrite = this.colorWrite;
      if (this.stencilWriteMask !== 255) data.stencilWriteMask = this.stencilWriteMask;
      if (this.stencilFunc !== AlwaysStencilFunc) data.stencilFunc = this.stencilFunc;
      if (this.stencilRef !== 0) data.stencilRef = this.stencilRef;
      if (this.stencilFuncMask !== 255) data.stencilFuncMask = this.stencilFuncMask;
      if (this.stencilFail !== KeepStencilOp) data.stencilFail = this.stencilFail;
      if (this.stencilZFail !== KeepStencilOp) data.stencilZFail = this.stencilZFail;
      if (this.stencilZPass !== KeepStencilOp) data.stencilZPass = this.stencilZPass;
      if (this.stencilWrite === true) data.stencilWrite = this.stencilWrite;
      if (this.rotation !== void 0 && this.rotation !== 0) data.rotation = this.rotation;
      if (this.polygonOffset === true) data.polygonOffset = true;
      if (this.polygonOffsetFactor !== 0) data.polygonOffsetFactor = this.polygonOffsetFactor;
      if (this.polygonOffsetUnits !== 0) data.polygonOffsetUnits = this.polygonOffsetUnits;
      if (this.linewidth !== void 0 && this.linewidth !== 1) data.linewidth = this.linewidth;
      if (this.dashSize !== void 0) data.dashSize = this.dashSize;
      if (this.gapSize !== void 0) data.gapSize = this.gapSize;
      if (this.scale !== void 0) data.scale = this.scale;
      if (this.dithering === true) data.dithering = true;
      if (this.alphaTest > 0) data.alphaTest = this.alphaTest;
      if (this.alphaHash === true) data.alphaHash = true;
      if (this.alphaToCoverage === true) data.alphaToCoverage = true;
      if (this.premultipliedAlpha === true) data.premultipliedAlpha = true;
      if (this.forceSinglePass === true) data.forceSinglePass = true;
      if (this.wireframe === true) data.wireframe = true;
      if (this.wireframeLinewidth > 1) data.wireframeLinewidth = this.wireframeLinewidth;
      if (this.wireframeLinecap !== "round") data.wireframeLinecap = this.wireframeLinecap;
      if (this.wireframeLinejoin !== "round") data.wireframeLinejoin = this.wireframeLinejoin;
      if (this.flatShading === true) data.flatShading = true;
      if (this.visible === false) data.visible = false;
      if (this.toneMapped === false) data.toneMapped = false;
      if (this.fog === false) data.fog = false;
      if (Object.keys(this.userData).length > 0) data.userData = this.userData;
      function extractFromCache(cache) {
        const values = [];
        for (const key in cache) {
          const data2 = cache[key];
          delete data2.metadata;
          values.push(data2);
        }
        return values;
      }
      if (isRootObject) {
        const textures = extractFromCache(meta.textures);
        const images = extractFromCache(meta.images);
        if (textures.length > 0) data.textures = textures;
        if (images.length > 0) data.images = images;
      }
      return data;
    }
    /**
     * Returns a new material with copied values from this instance.
     *
     * @return {Material} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
    /**
     * Copies the values of the given material to this instance.
     *
     * @param {Material} source - The material to copy.
     * @return {Material} A reference to this instance.
     */
    copy(source) {
      this.name = source.name;
      this.blending = source.blending;
      this.side = source.side;
      this.vertexColors = source.vertexColors;
      this.opacity = source.opacity;
      this.transparent = source.transparent;
      this.blendSrc = source.blendSrc;
      this.blendDst = source.blendDst;
      this.blendEquation = source.blendEquation;
      this.blendSrcAlpha = source.blendSrcAlpha;
      this.blendDstAlpha = source.blendDstAlpha;
      this.blendEquationAlpha = source.blendEquationAlpha;
      this.blendColor.copy(source.blendColor);
      this.blendAlpha = source.blendAlpha;
      this.depthFunc = source.depthFunc;
      this.depthTest = source.depthTest;
      this.depthWrite = source.depthWrite;
      this.stencilWriteMask = source.stencilWriteMask;
      this.stencilFunc = source.stencilFunc;
      this.stencilRef = source.stencilRef;
      this.stencilFuncMask = source.stencilFuncMask;
      this.stencilFail = source.stencilFail;
      this.stencilZFail = source.stencilZFail;
      this.stencilZPass = source.stencilZPass;
      this.stencilWrite = source.stencilWrite;
      const srcPlanes = source.clippingPlanes;
      let dstPlanes = null;
      if (srcPlanes !== null) {
        const n2 = srcPlanes.length;
        dstPlanes = new Array(n2);
        for (let i = 0; i !== n2; ++i) {
          dstPlanes[i] = srcPlanes[i].clone();
        }
      }
      this.clippingPlanes = dstPlanes;
      this.clipIntersection = source.clipIntersection;
      this.clipShadows = source.clipShadows;
      this.shadowSide = source.shadowSide;
      this.colorWrite = source.colorWrite;
      this.precision = source.precision;
      this.polygonOffset = source.polygonOffset;
      this.polygonOffsetFactor = source.polygonOffsetFactor;
      this.polygonOffsetUnits = source.polygonOffsetUnits;
      this.dithering = source.dithering;
      this.alphaTest = source.alphaTest;
      this.alphaHash = source.alphaHash;
      this.alphaToCoverage = source.alphaToCoverage;
      this.premultipliedAlpha = source.premultipliedAlpha;
      this.forceSinglePass = source.forceSinglePass;
      this.visible = source.visible;
      this.toneMapped = source.toneMapped;
      this.userData = JSON.parse(JSON.stringify(source.userData));
      return this;
    }
    /**
     * Frees the GPU-related resources allocated by this instance. Call this
     * method whenever this instance is no longer used in your app.
     *
     * @fires Material#dispose
     */
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    /**
     * Setting this property to `true` indicates the engine the material
     * needs to be recompiled.
     *
     * @type {boolean}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value) {
      if (value === true) this.version++;
    }
  };
  var MeshBasicMaterial = class extends Material {
    /**
     * Constructs a new mesh basic material.
     *
     * @param {Object} [parameters] - An object with one or more properties
     * defining the material's appearance. Any property of the material
     * (including any property from inherited materials) can be passed
     * in here. Color values can be passed any type of value accepted
     * by {@link Color#set}.
     */
    constructor(parameters) {
      super();
      this.isMeshBasicMaterial = true;
      this.type = "MeshBasicMaterial";
      this.color = new Color(16777215);
      this.map = null;
      this.lightMap = null;
      this.lightMapIntensity = 1;
      this.aoMap = null;
      this.aoMapIntensity = 1;
      this.specularMap = null;
      this.alphaMap = null;
      this.envMap = null;
      this.envMapRotation = new Euler();
      this.combine = MultiplyOperation;
      this.reflectivity = 1;
      this.refractionRatio = 0.98;
      this.wireframe = false;
      this.wireframeLinewidth = 1;
      this.wireframeLinecap = "round";
      this.wireframeLinejoin = "round";
      this.fog = true;
      this.setValues(parameters);
    }
    copy(source) {
      super.copy(source);
      this.color.copy(source.color);
      this.map = source.map;
      this.lightMap = source.lightMap;
      this.lightMapIntensity = source.lightMapIntensity;
      this.aoMap = source.aoMap;
      this.aoMapIntensity = source.aoMapIntensity;
      this.specularMap = source.specularMap;
      this.alphaMap = source.alphaMap;
      this.envMap = source.envMap;
      this.envMapRotation.copy(source.envMapRotation);
      this.combine = source.combine;
      this.reflectivity = source.reflectivity;
      this.refractionRatio = source.refractionRatio;
      this.wireframe = source.wireframe;
      this.wireframeLinewidth = source.wireframeLinewidth;
      this.wireframeLinecap = source.wireframeLinecap;
      this.wireframeLinejoin = source.wireframeLinejoin;
      this.fog = source.fog;
      return this;
    }
  };
  var _vector$9 = /* @__PURE__ */ new Vector3();
  var _vector2$1 = /* @__PURE__ */ new Vector2();
  var _id$2 = 0;
  var BufferAttribute = class {
    /**
     * Constructs a new buffer attribute.
     *
     * @param {TypedArray} array - The array holding the attribute data.
     * @param {number} itemSize - The item size.
     * @param {boolean} [normalized=false] - Whether the data are normalized or not.
     */
    constructor(array, itemSize, normalized = false) {
      if (Array.isArray(array)) {
        throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      }
      this.isBufferAttribute = true;
      Object.defineProperty(this, "id", { value: _id$2++ });
      this.name = "";
      this.array = array;
      this.itemSize = itemSize;
      this.count = array !== void 0 ? array.length / itemSize : 0;
      this.normalized = normalized;
      this.usage = StaticDrawUsage;
      this.updateRanges = [];
      this.gpuType = FloatType;
      this.version = 0;
    }
    /**
     * A callback function that is executed after the renderer has transferred the attribute
     * array data to the GPU.
     */
    onUploadCallback() {
    }
    /**
     * Flag to indicate that this attribute has changed and should be re-sent to
     * the GPU. Set this to `true` when you modify the value of the array.
     *
     * @type {number}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value) {
      if (value === true) this.version++;
    }
    /**
     * Sets the usage of this buffer attribute.
     *
     * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
     * @return {BufferAttribute} A reference to this buffer attribute.
     */
    setUsage(value) {
      this.usage = value;
      return this;
    }
    /**
     * Adds a range of data in the data array to be updated on the GPU.
     *
     * @param {number} start - Position at which to start update.
     * @param {number} count - The number of components to update.
     */
    addUpdateRange(start, count) {
      this.updateRanges.push({ start, count });
    }
    /**
     * Clears the update ranges.
     */
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    /**
     * Copies the values of the given buffer attribute to this instance.
     *
     * @param {BufferAttribute} source - The buffer attribute to copy.
     * @return {BufferAttribute} A reference to this instance.
     */
    copy(source) {
      this.name = source.name;
      this.array = new source.array.constructor(source.array);
      this.itemSize = source.itemSize;
      this.count = source.count;
      this.normalized = source.normalized;
      this.usage = source.usage;
      this.gpuType = source.gpuType;
      return this;
    }
    /**
     * Copies a vector from the given buffer attribute to this one. The start
     * and destination position in the attribute buffers are represented by the
     * given indices.
     *
     * @param {number} index1 - The destination index into this buffer attribute.
     * @param {BufferAttribute} attribute - The buffer attribute to copy from.
     * @param {number} index2 - The source index into the given buffer attribute.
     * @return {BufferAttribute} A reference to this instance.
     */
    copyAt(index1, attribute, index2) {
      index1 *= this.itemSize;
      index2 *= attribute.itemSize;
      for (let i = 0, l = this.itemSize; i < l; i++) {
        this.array[index1 + i] = attribute.array[index2 + i];
      }
      return this;
    }
    /**
     * Copies the given array data into this buffer attribute.
     *
     * @param {(TypedArray|Array)} array - The array to copy.
     * @return {BufferAttribute} A reference to this instance.
     */
    copyArray(array) {
      this.array.set(array);
      return this;
    }
    /**
     * Applies the given 3x3 matrix to the given attribute. Works with
     * item size `2` and `3`.
     *
     * @param {Matrix3} m - The matrix to apply.
     * @return {BufferAttribute} A reference to this instance.
     */
    applyMatrix3(m2) {
      if (this.itemSize === 2) {
        for (let i = 0, l = this.count; i < l; i++) {
          _vector2$1.fromBufferAttribute(this, i);
          _vector2$1.applyMatrix3(m2);
          this.setXY(i, _vector2$1.x, _vector2$1.y);
        }
      } else if (this.itemSize === 3) {
        for (let i = 0, l = this.count; i < l; i++) {
          _vector$9.fromBufferAttribute(this, i);
          _vector$9.applyMatrix3(m2);
          this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
        }
      }
      return this;
    }
    /**
     * Applies the given 4x4 matrix to the given attribute. Only works with
     * item size `3`.
     *
     * @param {Matrix4} m - The matrix to apply.
     * @return {BufferAttribute} A reference to this instance.
     */
    applyMatrix4(m2) {
      for (let i = 0, l = this.count; i < l; i++) {
        _vector$9.fromBufferAttribute(this, i);
        _vector$9.applyMatrix4(m2);
        this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
      }
      return this;
    }
    /**
     * Applies the given 3x3 normal matrix to the given attribute. Only works with
     * item size `3`.
     *
     * @param {Matrix3} m - The normal matrix to apply.
     * @return {BufferAttribute} A reference to this instance.
     */
    applyNormalMatrix(m2) {
      for (let i = 0, l = this.count; i < l; i++) {
        _vector$9.fromBufferAttribute(this, i);
        _vector$9.applyNormalMatrix(m2);
        this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
      }
      return this;
    }
    /**
     * Applies the given 4x4 matrix to the given attribute. Only works with
     * item size `3` and with direction vectors.
     *
     * @param {Matrix4} m - The matrix to apply.
     * @return {BufferAttribute} A reference to this instance.
     */
    transformDirection(m2) {
      for (let i = 0, l = this.count; i < l; i++) {
        _vector$9.fromBufferAttribute(this, i);
        _vector$9.transformDirection(m2);
        this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
      }
      return this;
    }
    /**
     * Sets the given array data in the buffer attribute.
     *
     * @param {(TypedArray|Array)} value - The array data to set.
     * @param {number} [offset=0] - The offset in this buffer attribute's array.
     * @return {BufferAttribute} A reference to this instance.
     */
    set(value, offset = 0) {
      this.array.set(value, offset);
      return this;
    }
    /**
     * Returns the given component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} component - The component index.
     * @return {number} The returned value.
     */
    getComponent(index, component) {
      let value = this.array[index * this.itemSize + component];
      if (this.normalized) value = denormalize(value, this.array);
      return value;
    }
    /**
     * Sets the given value to the given component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} component - The component index.
     * @param {number} value - The value to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setComponent(index, component, value) {
      if (this.normalized) value = normalize(value, this.array);
      this.array[index * this.itemSize + component] = value;
      return this;
    }
    /**
     * Returns the x component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The x component.
     */
    getX(index) {
      let x = this.array[index * this.itemSize];
      if (this.normalized) x = denormalize(x, this.array);
      return x;
    }
    /**
     * Sets the x component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setX(index, x) {
      if (this.normalized) x = normalize(x, this.array);
      this.array[index * this.itemSize] = x;
      return this;
    }
    /**
     * Returns the y component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The y component.
     */
    getY(index) {
      let y = this.array[index * this.itemSize + 1];
      if (this.normalized) y = denormalize(y, this.array);
      return y;
    }
    /**
     * Sets the y component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} y - The value to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setY(index, y) {
      if (this.normalized) y = normalize(y, this.array);
      this.array[index * this.itemSize + 1] = y;
      return this;
    }
    /**
     * Returns the z component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The z component.
     */
    getZ(index) {
      let z = this.array[index * this.itemSize + 2];
      if (this.normalized) z = denormalize(z, this.array);
      return z;
    }
    /**
     * Sets the z component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} z - The value to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setZ(index, z) {
      if (this.normalized) z = normalize(z, this.array);
      this.array[index * this.itemSize + 2] = z;
      return this;
    }
    /**
     * Returns the w component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The w component.
     */
    getW(index) {
      let w2 = this.array[index * this.itemSize + 3];
      if (this.normalized) w2 = denormalize(w2, this.array);
      return w2;
    }
    /**
     * Sets the w component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} w - The value to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setW(index, w2) {
      if (this.normalized) w2 = normalize(w2, this.array);
      this.array[index * this.itemSize + 3] = w2;
      return this;
    }
    /**
     * Sets the x and y component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value for the x component to set.
     * @param {number} y - The value for the y component to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setXY(index, x, y) {
      index *= this.itemSize;
      if (this.normalized) {
        x = normalize(x, this.array);
        y = normalize(y, this.array);
      }
      this.array[index + 0] = x;
      this.array[index + 1] = y;
      return this;
    }
    /**
     * Sets the x, y and z component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value for the x component to set.
     * @param {number} y - The value for the y component to set.
     * @param {number} z - The value for the z component to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setXYZ(index, x, y, z) {
      index *= this.itemSize;
      if (this.normalized) {
        x = normalize(x, this.array);
        y = normalize(y, this.array);
        z = normalize(z, this.array);
      }
      this.array[index + 0] = x;
      this.array[index + 1] = y;
      this.array[index + 2] = z;
      return this;
    }
    /**
     * Sets the x, y, z and w component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value for the x component to set.
     * @param {number} y - The value for the y component to set.
     * @param {number} z - The value for the z component to set.
     * @param {number} w - The value for the w component to set.
     * @return {BufferAttribute} A reference to this instance.
     */
    setXYZW(index, x, y, z, w2) {
      index *= this.itemSize;
      if (this.normalized) {
        x = normalize(x, this.array);
        y = normalize(y, this.array);
        z = normalize(z, this.array);
        w2 = normalize(w2, this.array);
      }
      this.array[index + 0] = x;
      this.array[index + 1] = y;
      this.array[index + 2] = z;
      this.array[index + 3] = w2;
      return this;
    }
    /**
     * Sets the given callback function that is executed after the Renderer has transferred
     * the attribute array data to the GPU. Can be used to perform clean-up operations after
     * the upload when attribute data are not needed anymore on the CPU side.
     *
     * @param {Function} callback - The `onUpload()` callback.
     * @return {BufferAttribute} A reference to this instance.
     */
    onUpload(callback) {
      this.onUploadCallback = callback;
      return this;
    }
    /**
     * Returns a new buffer attribute with copied values from this instance.
     *
     * @return {BufferAttribute} A clone of this instance.
     */
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    /**
     * Serializes the buffer attribute into JSON.
     *
     * @return {Object} A JSON object representing the serialized buffer attribute.
     */
    toJSON() {
      const data = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized
      };
      if (this.name !== "") data.name = this.name;
      if (this.usage !== StaticDrawUsage) data.usage = this.usage;
      return data;
    }
  };
  var Uint16BufferAttribute = class extends BufferAttribute {
    /**
     * Constructs a new buffer attribute.
     *
     * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
     * @param {number} itemSize - The item size.
     * @param {boolean} [normalized=false] - Whether the data are normalized or not.
     */
    constructor(array, itemSize, normalized) {
      super(new Uint16Array(array), itemSize, normalized);
    }
  };
  var Uint32BufferAttribute = class extends BufferAttribute {
    /**
     * Constructs a new buffer attribute.
     *
     * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
     * @param {number} itemSize - The item size.
     * @param {boolean} [normalized=false] - Whether the data are normalized or not.
     */
    constructor(array, itemSize, normalized) {
      super(new Uint32Array(array), itemSize, normalized);
    }
  };
  var Float32BufferAttribute = class extends BufferAttribute {
    /**
     * Constructs a new buffer attribute.
     *
     * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
     * @param {number} itemSize - The item size.
     * @param {boolean} [normalized=false] - Whether the data are normalized or not.
     */
    constructor(array, itemSize, normalized) {
      super(new Float32Array(array), itemSize, normalized);
    }
  };
  var _id$1 = 0;
  var _m1 = /* @__PURE__ */ new Matrix4();
  var _obj = /* @__PURE__ */ new Object3D();
  var _offset = /* @__PURE__ */ new Vector3();
  var _box$2 = /* @__PURE__ */ new Box3();
  var _boxMorphTargets = /* @__PURE__ */ new Box3();
  var _vector$8 = /* @__PURE__ */ new Vector3();
  var BufferGeometry = class _BufferGeometry extends EventDispatcher {
    /**
     * Constructs a new geometry.
     */
    constructor() {
      super();
      this.isBufferGeometry = true;
      Object.defineProperty(this, "id", { value: _id$1++ });
      this.uuid = generateUUID();
      this.name = "";
      this.type = "BufferGeometry";
      this.index = null;
      this.indirect = null;
      this.attributes = {};
      this.morphAttributes = {};
      this.morphTargetsRelative = false;
      this.groups = [];
      this.boundingBox = null;
      this.boundingSphere = null;
      this.drawRange = { start: 0, count: Infinity };
      this.userData = {};
    }
    /**
     * Returns the index of this geometry.
     *
     * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
     */
    getIndex() {
      return this.index;
    }
    /**
     * Sets the given index to this geometry.
     *
     * @param {Array<number>|BufferAttribute} index - The index to set.
     * @return {BufferGeometry} A reference to this instance.
     */
    setIndex(index) {
      if (Array.isArray(index)) {
        this.index = new (arrayNeedsUint32(index) ? Uint32BufferAttribute : Uint16BufferAttribute)(index, 1);
      } else {
        this.index = index;
      }
      return this;
    }
    /**
     * Sets the given indirect attribute to this geometry.
     *
     * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
     * @return {BufferGeometry} A reference to this instance.
     */
    setIndirect(indirect) {
      this.indirect = indirect;
      return this;
    }
    /**
     * Returns the indirect attribute of this geometry.
     *
     * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
     */
    getIndirect() {
      return this.indirect;
    }
    /**
     * Returns the buffer attribute for the given name.
     *
     * @param {string} name - The attribute name.
     * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
     * Returns `undefined` if not attribute has been found.
     */
    getAttribute(name) {
      return this.attributes[name];
    }
    /**
     * Sets the given attribute for the given name.
     *
     * @param {string} name - The attribute name.
     * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
     * @return {BufferGeometry} A reference to this instance.
     */
    setAttribute(name, attribute) {
      this.attributes[name] = attribute;
      return this;
    }
    /**
     * Deletes the attribute for the given name.
     *
     * @param {string} name - The attribute name to delete.
     * @return {BufferGeometry} A reference to this instance.
     */
    deleteAttribute(name) {
      delete this.attributes[name];
      return this;
    }
    /**
     * Returns `true` if this geometry has an attribute for the given name.
     *
     * @param {string} name - The attribute name.
     * @return {boolean} Whether this geometry has an attribute for the given name or not.
     */
    hasAttribute(name) {
      return this.attributes[name] !== void 0;
    }
    /**
     * Adds a group to this geometry.
     *
     * @param {number} start - The first element in this draw call. That is the first
     * vertex for non-indexed geometry, otherwise the first triangle index.
     * @param {number} count - Specifies how many vertices (or indices) are part of this group.
     * @param {number} [materialIndex=0] - The material array index to use.
     */
    addGroup(start, count, materialIndex = 0) {
      this.groups.push({
        start,
        count,
        materialIndex
      });
    }
    /**
     * Clears all groups.
     */
    clearGroups() {
      this.groups = [];
    }
    /**
     * Sets the draw range for this geometry.
     *
     * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
     * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
     * For indexed BufferGeometry, `count` is the number of indices to render.
     */
    setDrawRange(start, count) {
      this.drawRange.start = start;
      this.drawRange.count = count;
    }
    /**
     * Applies the given 4x4 transformation matrix to the geometry.
     *
     * @param {Matrix4} matrix - The matrix to apply.
     * @return {BufferGeometry} A reference to this instance.
     */
    applyMatrix4(matrix) {
      const position = this.attributes.position;
      if (position !== void 0) {
        position.applyMatrix4(matrix);
        position.needsUpdate = true;
      }
      const normal = this.attributes.normal;
      if (normal !== void 0) {
        const normalMatrix = new Matrix3().getNormalMatrix(matrix);
        normal.applyNormalMatrix(normalMatrix);
        normal.needsUpdate = true;
      }
      const tangent = this.attributes.tangent;
      if (tangent !== void 0) {
        tangent.transformDirection(matrix);
        tangent.needsUpdate = true;
      }
      if (this.boundingBox !== null) {
        this.computeBoundingBox();
      }
      if (this.boundingSphere !== null) {
        this.computeBoundingSphere();
      }
      return this;
    }
    /**
     * Applies the rotation represented by the Quaternion to the geometry.
     *
     * @param {Quaternion} q - The Quaternion to apply.
     * @return {BufferGeometry} A reference to this instance.
     */
    applyQuaternion(q) {
      _m1.makeRotationFromQuaternion(q);
      this.applyMatrix4(_m1);
      return this;
    }
    /**
     * Rotates the geometry about the X axis. This is typically done as a one time
     * operation, and not during a loop. Use {@link Object3D#rotation} for typical
     * real-time mesh rotation.
     *
     * @param {number} angle - The angle in radians.
     * @return {BufferGeometry} A reference to this instance.
     */
    rotateX(angle) {
      _m1.makeRotationX(angle);
      this.applyMatrix4(_m1);
      return this;
    }
    /**
     * Rotates the geometry about the Y axis. This is typically done as a one time
     * operation, and not during a loop. Use {@link Object3D#rotation} for typical
     * real-time mesh rotation.
     *
     * @param {number} angle - The angle in radians.
     * @return {BufferGeometry} A reference to this instance.
     */
    rotateY(angle) {
      _m1.makeRotationY(angle);
      this.applyMatrix4(_m1);
      return this;
    }
    /**
     * Rotates the geometry about the Z axis. This is typically done as a one time
     * operation, and not during a loop. Use {@link Object3D#rotation} for typical
     * real-time mesh rotation.
     *
     * @param {number} angle - The angle in radians.
     * @return {BufferGeometry} A reference to this instance.
     */
    rotateZ(angle) {
      _m1.makeRotationZ(angle);
      this.applyMatrix4(_m1);
      return this;
    }
    /**
     * Translates the geometry. This is typically done as a one time
     * operation, and not during a loop. Use {@link Object3D#position} for typical
     * real-time mesh rotation.
     *
     * @param {number} x - The x offset.
     * @param {number} y - The y offset.
     * @param {number} z - The z offset.
     * @return {BufferGeometry} A reference to this instance.
     */
    translate(x, y, z) {
      _m1.makeTranslation(x, y, z);
      this.applyMatrix4(_m1);
      return this;
    }
    /**
     * Scales the geometry. This is typically done as a one time
     * operation, and not during a loop. Use {@link Object3D#scale} for typical
     * real-time mesh rotation.
     *
     * @param {number} x - The x scale.
     * @param {number} y - The y scale.
     * @param {number} z - The z scale.
     * @return {BufferGeometry} A reference to this instance.
     */
    scale(x, y, z) {
      _m1.makeScale(x, y, z);
      this.applyMatrix4(_m1);
      return this;
    }
    /**
     * Rotates the geometry to face a point in 3D space. This is typically done as a one time
     * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
     * real-time mesh rotation.
     *
     * @param {Vector3} vector - The target point.
     * @return {BufferGeometry} A reference to this instance.
     */
    lookAt(vector) {
      _obj.lookAt(vector);
      _obj.updateMatrix();
      this.applyMatrix4(_obj.matrix);
      return this;
    }
    /**
     * Center the geometry based on its bounding box.
     *
     * @return {BufferGeometry} A reference to this instance.
     */
    center() {
      this.computeBoundingBox();
      this.boundingBox.getCenter(_offset).negate();
      this.translate(_offset.x, _offset.y, _offset.z);
      return this;
    }
    /**
     * Defines a geometry by creating a `position` attribute based on the given array of points. The array
     * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
     * set to `0`.
     *
     * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
     * data from the array. The length of the array must match the vertex count.
     *
     * @param {Array<Vector2>|Array<Vector3>} points - The points.
     * @return {BufferGeometry} A reference to this instance.
     */
    setFromPoints(points) {
      const positionAttribute = this.getAttribute("position");
      if (positionAttribute === void 0) {
        const position = [];
        for (let i = 0, l = points.length; i < l; i++) {
          const point = points[i];
          position.push(point.x, point.y, point.z || 0);
        }
        this.setAttribute("position", new Float32BufferAttribute(position, 3));
      } else {
        const l = Math.min(points.length, positionAttribute.count);
        for (let i = 0; i < l; i++) {
          const point = points[i];
          positionAttribute.setXYZ(i, point.x, point.y, point.z || 0);
        }
        if (points.length > positionAttribute.count) {
          console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");
        }
        positionAttribute.needsUpdate = true;
      }
      return this;
    }
    /**
     * Computes the bounding box of the geometry, and updates the `boundingBox` member.
     * The bounding box is not computed by the engine; it must be computed by your app.
     * You may need to recompute the bounding box if the geometry vertices are modified.
     */
    computeBoundingBox() {
      if (this.boundingBox === null) {
        this.boundingBox = new Box3();
      }
      const position = this.attributes.position;
      const morphAttributesPosition = this.morphAttributes.position;
      if (position && position.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this);
        this.boundingBox.set(
          new Vector3(-Infinity, -Infinity, -Infinity),
          new Vector3(Infinity, Infinity, Infinity)
        );
        return;
      }
      if (position !== void 0) {
        this.boundingBox.setFromBufferAttribute(position);
        if (morphAttributesPosition) {
          for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
            const morphAttribute = morphAttributesPosition[i];
            _box$2.setFromBufferAttribute(morphAttribute);
            if (this.morphTargetsRelative) {
              _vector$8.addVectors(this.boundingBox.min, _box$2.min);
              this.boundingBox.expandByPoint(_vector$8);
              _vector$8.addVectors(this.boundingBox.max, _box$2.max);
              this.boundingBox.expandByPoint(_vector$8);
            } else {
              this.boundingBox.expandByPoint(_box$2.min);
              this.boundingBox.expandByPoint(_box$2.max);
            }
          }
        }
      } else {
        this.boundingBox.makeEmpty();
      }
      if (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) {
        console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
      }
    }
    /**
     * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
     * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
     * You may need to recompute the bounding sphere if the geometry vertices are modified.
     */
    computeBoundingSphere() {
      if (this.boundingSphere === null) {
        this.boundingSphere = new Sphere();
      }
      const position = this.attributes.position;
      const morphAttributesPosition = this.morphAttributes.position;
      if (position && position.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this);
        this.boundingSphere.set(new Vector3(), Infinity);
        return;
      }
      if (position) {
        const center = this.boundingSphere.center;
        _box$2.setFromBufferAttribute(position);
        if (morphAttributesPosition) {
          for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
            const morphAttribute = morphAttributesPosition[i];
            _boxMorphTargets.setFromBufferAttribute(morphAttribute);
            if (this.morphTargetsRelative) {
              _vector$8.addVectors(_box$2.min, _boxMorphTargets.min);
              _box$2.expandByPoint(_vector$8);
              _vector$8.addVectors(_box$2.max, _boxMorphTargets.max);
              _box$2.expandByPoint(_vector$8);
            } else {
              _box$2.expandByPoint(_boxMorphTargets.min);
              _box$2.expandByPoint(_boxMorphTargets.max);
            }
          }
        }
        _box$2.getCenter(center);
        let maxRadiusSq = 0;
        for (let i = 0, il = position.count; i < il; i++) {
          _vector$8.fromBufferAttribute(position, i);
          maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector$8));
        }
        if (morphAttributesPosition) {
          for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
            const morphAttribute = morphAttributesPosition[i];
            const morphTargetsRelative = this.morphTargetsRelative;
            for (let j = 0, jl = morphAttribute.count; j < jl; j++) {
              _vector$8.fromBufferAttribute(morphAttribute, j);
              if (morphTargetsRelative) {
                _offset.fromBufferAttribute(position, j);
                _vector$8.add(_offset);
              }
              maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector$8));
            }
          }
        }
        this.boundingSphere.radius = Math.sqrt(maxRadiusSq);
        if (isNaN(this.boundingSphere.radius)) {
          console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
        }
      }
    }
    /**
     * Calculates and adds a tangent attribute to this geometry.
     *
     * The computation is only supported for indexed geometries and if position, normal, and uv attributes
     * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
     * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
     */
    computeTangents() {
      const index = this.index;
      const attributes = this.attributes;
      if (index === null || attributes.position === void 0 || attributes.normal === void 0 || attributes.uv === void 0) {
        console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      const positionAttribute = attributes.position;
      const normalAttribute = attributes.normal;
      const uvAttribute = attributes.uv;
      if (this.hasAttribute("tangent") === false) {
        this.setAttribute("tangent", new BufferAttribute(new Float32Array(4 * positionAttribute.count), 4));
      }
      const tangentAttribute = this.getAttribute("tangent");
      const tan1 = [], tan2 = [];
      for (let i = 0; i < positionAttribute.count; i++) {
        tan1[i] = new Vector3();
        tan2[i] = new Vector3();
      }
      const vA = new Vector3(), vB = new Vector3(), vC = new Vector3(), uvA = new Vector2(), uvB = new Vector2(), uvC = new Vector2(), sdir = new Vector3(), tdir = new Vector3();
      function handleTriangle(a, b, c) {
        vA.fromBufferAttribute(positionAttribute, a);
        vB.fromBufferAttribute(positionAttribute, b);
        vC.fromBufferAttribute(positionAttribute, c);
        uvA.fromBufferAttribute(uvAttribute, a);
        uvB.fromBufferAttribute(uvAttribute, b);
        uvC.fromBufferAttribute(uvAttribute, c);
        vB.sub(vA);
        vC.sub(vA);
        uvB.sub(uvA);
        uvC.sub(uvA);
        const r = 1 / (uvB.x * uvC.y - uvC.x * uvB.y);
        if (!isFinite(r)) return;
        sdir.copy(vB).multiplyScalar(uvC.y).addScaledVector(vC, -uvB.y).multiplyScalar(r);
        tdir.copy(vC).multiplyScalar(uvB.x).addScaledVector(vB, -uvC.x).multiplyScalar(r);
        tan1[a].add(sdir);
        tan1[b].add(sdir);
        tan1[c].add(sdir);
        tan2[a].add(tdir);
        tan2[b].add(tdir);
        tan2[c].add(tdir);
      }
      let groups = this.groups;
      if (groups.length === 0) {
        groups = [{
          start: 0,
          count: index.count
        }];
      }
      for (let i = 0, il = groups.length; i < il; ++i) {
        const group = groups[i];
        const start = group.start;
        const count = group.count;
        for (let j = start, jl = start + count; j < jl; j += 3) {
          handleTriangle(
            index.getX(j + 0),
            index.getX(j + 1),
            index.getX(j + 2)
          );
        }
      }
      const tmp = new Vector3(), tmp2 = new Vector3();
      const n2 = new Vector3(), n22 = new Vector3();
      function handleVertex(v) {
        n2.fromBufferAttribute(normalAttribute, v);
        n22.copy(n2);
        const t = tan1[v];
        tmp.copy(t);
        tmp.sub(n2.multiplyScalar(n2.dot(t))).normalize();
        tmp2.crossVectors(n22, t);
        const test = tmp2.dot(tan2[v]);
        const w2 = test < 0 ? -1 : 1;
        tangentAttribute.setXYZW(v, tmp.x, tmp.y, tmp.z, w2);
      }
      for (let i = 0, il = groups.length; i < il; ++i) {
        const group = groups[i];
        const start = group.start;
        const count = group.count;
        for (let j = start, jl = start + count; j < jl; j += 3) {
          handleVertex(index.getX(j + 0));
          handleVertex(index.getX(j + 1));
          handleVertex(index.getX(j + 2));
        }
      }
    }
    /**
     * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
     * each vertex normal to be the average of the face normals of the faces that share that vertex.
     * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
     * to be the same as the face normal.
     */
    computeVertexNormals() {
      const index = this.index;
      const positionAttribute = this.getAttribute("position");
      if (positionAttribute !== void 0) {
        let normalAttribute = this.getAttribute("normal");
        if (normalAttribute === void 0) {
          normalAttribute = new BufferAttribute(new Float32Array(positionAttribute.count * 3), 3);
          this.setAttribute("normal", normalAttribute);
        } else {
          for (let i = 0, il = normalAttribute.count; i < il; i++) {
            normalAttribute.setXYZ(i, 0, 0, 0);
          }
        }
        const pA = new Vector3(), pB = new Vector3(), pC = new Vector3();
        const nA = new Vector3(), nB = new Vector3(), nC = new Vector3();
        const cb = new Vector3(), ab = new Vector3();
        if (index) {
          for (let i = 0, il = index.count; i < il; i += 3) {
            const vA = index.getX(i + 0);
            const vB = index.getX(i + 1);
            const vC = index.getX(i + 2);
            pA.fromBufferAttribute(positionAttribute, vA);
            pB.fromBufferAttribute(positionAttribute, vB);
            pC.fromBufferAttribute(positionAttribute, vC);
            cb.subVectors(pC, pB);
            ab.subVectors(pA, pB);
            cb.cross(ab);
            nA.fromBufferAttribute(normalAttribute, vA);
            nB.fromBufferAttribute(normalAttribute, vB);
            nC.fromBufferAttribute(normalAttribute, vC);
            nA.add(cb);
            nB.add(cb);
            nC.add(cb);
            normalAttribute.setXYZ(vA, nA.x, nA.y, nA.z);
            normalAttribute.setXYZ(vB, nB.x, nB.y, nB.z);
            normalAttribute.setXYZ(vC, nC.x, nC.y, nC.z);
          }
        } else {
          for (let i = 0, il = positionAttribute.count; i < il; i += 3) {
            pA.fromBufferAttribute(positionAttribute, i + 0);
            pB.fromBufferAttribute(positionAttribute, i + 1);
            pC.fromBufferAttribute(positionAttribute, i + 2);
            cb.subVectors(pC, pB);
            ab.subVectors(pA, pB);
            cb.cross(ab);
            normalAttribute.setXYZ(i + 0, cb.x, cb.y, cb.z);
            normalAttribute.setXYZ(i + 1, cb.x, cb.y, cb.z);
            normalAttribute.setXYZ(i + 2, cb.x, cb.y, cb.z);
          }
        }
        this.normalizeNormals();
        normalAttribute.needsUpdate = true;
      }
    }
    /**
     * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
     * correct lighting on the geometry surfaces.
     */
    normalizeNormals() {
      const normals = this.attributes.normal;
      for (let i = 0, il = normals.count; i < il; i++) {
        _vector$8.fromBufferAttribute(normals, i);
        _vector$8.normalize();
        normals.setXYZ(i, _vector$8.x, _vector$8.y, _vector$8.z);
      }
    }
    /**
     * Return a new non-index version of this indexed geometry. If the geometry
     * is already non-indexed, the method is a NOOP.
     *
     * @return {BufferGeometry} The non-indexed version of this indexed geometry.
     */
    toNonIndexed() {
      function convertBufferAttribute(attribute, indices2) {
        const array = attribute.array;
        const itemSize = attribute.itemSize;
        const normalized = attribute.normalized;
        const array2 = new array.constructor(indices2.length * itemSize);
        let index = 0, index2 = 0;
        for (let i = 0, l = indices2.length; i < l; i++) {
          if (attribute.isInterleavedBufferAttribute) {
            index = indices2[i] * attribute.data.stride + attribute.offset;
          } else {
            index = indices2[i] * itemSize;
          }
          for (let j = 0; j < itemSize; j++) {
            array2[index2++] = array[index++];
          }
        }
        return new BufferAttribute(array2, itemSize, normalized);
      }
      if (this.index === null) {
        console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.");
        return this;
      }
      const geometry2 = new _BufferGeometry();
      const indices = this.index.array;
      const attributes = this.attributes;
      for (const name in attributes) {
        const attribute = attributes[name];
        const newAttribute = convertBufferAttribute(attribute, indices);
        geometry2.setAttribute(name, newAttribute);
      }
      const morphAttributes = this.morphAttributes;
      for (const name in morphAttributes) {
        const morphArray = [];
        const morphAttribute = morphAttributes[name];
        for (let i = 0, il = morphAttribute.length; i < il; i++) {
          const attribute = morphAttribute[i];
          const newAttribute = convertBufferAttribute(attribute, indices);
          morphArray.push(newAttribute);
        }
        geometry2.morphAttributes[name] = morphArray;
      }
      geometry2.morphTargetsRelative = this.morphTargetsRelative;
      const groups = this.groups;
      for (let i = 0, l = groups.length; i < l; i++) {
        const group = groups[i];
        geometry2.addGroup(group.start, group.count, group.materialIndex);
      }
      return geometry2;
    }
    /**
     * Serializes the geometry into JSON.
     *
     * @return {Object} A JSON object representing the serialized geometry.
     */
    toJSON() {
      const data = {
        metadata: {
          version: 4.7,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON"
        }
      };
      data.uuid = this.uuid;
      data.type = this.type;
      if (this.name !== "") data.name = this.name;
      if (Object.keys(this.userData).length > 0) data.userData = this.userData;
      if (this.parameters !== void 0) {
        const parameters = this.parameters;
        for (const key in parameters) {
          if (parameters[key] !== void 0) data[key] = parameters[key];
        }
        return data;
      }
      data.data = { attributes: {} };
      const index = this.index;
      if (index !== null) {
        data.data.index = {
          type: index.array.constructor.name,
          array: Array.prototype.slice.call(index.array)
        };
      }
      const attributes = this.attributes;
      for (const key in attributes) {
        const attribute = attributes[key];
        data.data.attributes[key] = attribute.toJSON(data.data);
      }
      const morphAttributes = {};
      let hasMorphAttributes = false;
      for (const key in this.morphAttributes) {
        const attributeArray = this.morphAttributes[key];
        const array = [];
        for (let i = 0, il = attributeArray.length; i < il; i++) {
          const attribute = attributeArray[i];
          array.push(attribute.toJSON(data.data));
        }
        if (array.length > 0) {
          morphAttributes[key] = array;
          hasMorphAttributes = true;
        }
      }
      if (hasMorphAttributes) {
        data.data.morphAttributes = morphAttributes;
        data.data.morphTargetsRelative = this.morphTargetsRelative;
      }
      const groups = this.groups;
      if (groups.length > 0) {
        data.data.groups = JSON.parse(JSON.stringify(groups));
      }
      const boundingSphere = this.boundingSphere;
      if (boundingSphere !== null) {
        data.data.boundingSphere = boundingSphere.toJSON();
      }
      return data;
    }
    /**
     * Returns a new geometry with copied values from this instance.
     *
     * @return {BufferGeometry} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
    /**
     * Copies the values of the given geometry to this instance.
     *
     * @param {BufferGeometry} source - The geometry to copy.
     * @return {BufferGeometry} A reference to this instance.
     */
    copy(source) {
      this.index = null;
      this.attributes = {};
      this.morphAttributes = {};
      this.groups = [];
      this.boundingBox = null;
      this.boundingSphere = null;
      const data = {};
      this.name = source.name;
      const index = source.index;
      if (index !== null) {
        this.setIndex(index.clone());
      }
      const attributes = source.attributes;
      for (const name in attributes) {
        const attribute = attributes[name];
        this.setAttribute(name, attribute.clone(data));
      }
      const morphAttributes = source.morphAttributes;
      for (const name in morphAttributes) {
        const array = [];
        const morphAttribute = morphAttributes[name];
        for (let i = 0, l = morphAttribute.length; i < l; i++) {
          array.push(morphAttribute[i].clone(data));
        }
        this.morphAttributes[name] = array;
      }
      this.morphTargetsRelative = source.morphTargetsRelative;
      const groups = source.groups;
      for (let i = 0, l = groups.length; i < l; i++) {
        const group = groups[i];
        this.addGroup(group.start, group.count, group.materialIndex);
      }
      const boundingBox = source.boundingBox;
      if (boundingBox !== null) {
        this.boundingBox = boundingBox.clone();
      }
      const boundingSphere = source.boundingSphere;
      if (boundingSphere !== null) {
        this.boundingSphere = boundingSphere.clone();
      }
      this.drawRange.start = source.drawRange.start;
      this.drawRange.count = source.drawRange.count;
      this.userData = source.userData;
      return this;
    }
    /**
     * Frees the GPU-related resources allocated by this instance. Call this
     * method whenever this instance is no longer used in your app.
     *
     * @fires BufferGeometry#dispose
     */
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  var _inverseMatrix$3 = /* @__PURE__ */ new Matrix4();
  var _ray$3 = /* @__PURE__ */ new Ray();
  var _sphere$6 = /* @__PURE__ */ new Sphere();
  var _sphereHitAt = /* @__PURE__ */ new Vector3();
  var _vA$1 = /* @__PURE__ */ new Vector3();
  var _vB$1 = /* @__PURE__ */ new Vector3();
  var _vC$1 = /* @__PURE__ */ new Vector3();
  var _tempA = /* @__PURE__ */ new Vector3();
  var _morphA = /* @__PURE__ */ new Vector3();
  var _intersectionPoint = /* @__PURE__ */ new Vector3();
  var _intersectionPointWorld = /* @__PURE__ */ new Vector3();
  var Mesh = class extends Object3D {
    /**
     * Constructs a new mesh.
     *
     * @param {BufferGeometry} [geometry] - The mesh geometry.
     * @param {Material|Array<Material>} [material] - The mesh material.
     */
    constructor(geometry = new BufferGeometry(), material = new MeshBasicMaterial()) {
      super();
      this.isMesh = true;
      this.type = "Mesh";
      this.geometry = geometry;
      this.material = material;
      this.morphTargetDictionary = void 0;
      this.morphTargetInfluences = void 0;
      this.count = 1;
      this.updateMorphTargets();
    }
    copy(source, recursive) {
      super.copy(source, recursive);
      if (source.morphTargetInfluences !== void 0) {
        this.morphTargetInfluences = source.morphTargetInfluences.slice();
      }
      if (source.morphTargetDictionary !== void 0) {
        this.morphTargetDictionary = Object.assign({}, source.morphTargetDictionary);
      }
      this.material = Array.isArray(source.material) ? source.material.slice() : source.material;
      this.geometry = source.geometry;
      return this;
    }
    /**
     * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
     * to make sure existing morph targets can influence this 3D object.
     */
    updateMorphTargets() {
      const geometry = this.geometry;
      const morphAttributes = geometry.morphAttributes;
      const keys = Object.keys(morphAttributes);
      if (keys.length > 0) {
        const morphAttribute = morphAttributes[keys[0]];
        if (morphAttribute !== void 0) {
          this.morphTargetInfluences = [];
          this.morphTargetDictionary = {};
          for (let m2 = 0, ml = morphAttribute.length; m2 < ml; m2++) {
            const name = morphAttribute[m2].name || String(m2);
            this.morphTargetInfluences.push(0);
            this.morphTargetDictionary[name] = m2;
          }
        }
      }
    }
    /**
     * Returns the local-space position of the vertex at the given index, taking into
     * account the current animation state of both morph targets and skinning.
     *
     * @param {number} index - The vertex index.
     * @param {Vector3} target - The target object that is used to store the method's result.
     * @return {Vector3} The vertex position in local space.
     */
    getVertexPosition(index, target) {
      const geometry = this.geometry;
      const position = geometry.attributes.position;
      const morphPosition = geometry.morphAttributes.position;
      const morphTargetsRelative = geometry.morphTargetsRelative;
      target.fromBufferAttribute(position, index);
      const morphInfluences = this.morphTargetInfluences;
      if (morphPosition && morphInfluences) {
        _morphA.set(0, 0, 0);
        for (let i = 0, il = morphPosition.length; i < il; i++) {
          const influence = morphInfluences[i];
          const morphAttribute = morphPosition[i];
          if (influence === 0) continue;
          _tempA.fromBufferAttribute(morphAttribute, index);
          if (morphTargetsRelative) {
            _morphA.addScaledVector(_tempA, influence);
          } else {
            _morphA.addScaledVector(_tempA.sub(target), influence);
          }
        }
        target.add(_morphA);
      }
      return target;
    }
    /**
     * Computes intersection points between a casted ray and this line.
     *
     * @param {Raycaster} raycaster - The raycaster.
     * @param {Array<Object>} intersects - The target array that holds the intersection points.
     */
    raycast(raycaster, intersects2) {
      const geometry = this.geometry;
      const material = this.material;
      const matrixWorld = this.matrixWorld;
      if (material === void 0) return;
      if (geometry.boundingSphere === null) geometry.computeBoundingSphere();
      _sphere$6.copy(geometry.boundingSphere);
      _sphere$6.applyMatrix4(matrixWorld);
      _ray$3.copy(raycaster.ray).recast(raycaster.near);
      if (_sphere$6.containsPoint(_ray$3.origin) === false) {
        if (_ray$3.intersectSphere(_sphere$6, _sphereHitAt) === null) return;
        if (_ray$3.origin.distanceToSquared(_sphereHitAt) > (raycaster.far - raycaster.near) ** 2) return;
      }
      _inverseMatrix$3.copy(matrixWorld).invert();
      _ray$3.copy(raycaster.ray).applyMatrix4(_inverseMatrix$3);
      if (geometry.boundingBox !== null) {
        if (_ray$3.intersectsBox(geometry.boundingBox) === false) return;
      }
      this._computeIntersections(raycaster, intersects2, _ray$3);
    }
    _computeIntersections(raycaster, intersects2, rayLocalSpace) {
      let intersection;
      const geometry = this.geometry;
      const material = this.material;
      const index = geometry.index;
      const position = geometry.attributes.position;
      const uv = geometry.attributes.uv;
      const uv1 = geometry.attributes.uv1;
      const normal = geometry.attributes.normal;
      const groups = geometry.groups;
      const drawRange = geometry.drawRange;
      if (index !== null) {
        if (Array.isArray(material)) {
          for (let i = 0, il = groups.length; i < il; i++) {
            const group = groups[i];
            const groupMaterial = material[group.materialIndex];
            const start = Math.max(group.start, drawRange.start);
            const end = Math.min(index.count, Math.min(group.start + group.count, drawRange.start + drawRange.count));
            for (let j = start, jl = end; j < jl; j += 3) {
              const a = index.getX(j);
              const b = index.getX(j + 1);
              const c = index.getX(j + 2);
              intersection = checkGeometryIntersection(this, groupMaterial, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
              if (intersection) {
                intersection.faceIndex = Math.floor(j / 3);
                intersection.face.materialIndex = group.materialIndex;
                intersects2.push(intersection);
              }
            }
          }
        } else {
          const start = Math.max(0, drawRange.start);
          const end = Math.min(index.count, drawRange.start + drawRange.count);
          for (let i = start, il = end; i < il; i += 3) {
            const a = index.getX(i);
            const b = index.getX(i + 1);
            const c = index.getX(i + 2);
            intersection = checkGeometryIntersection(this, material, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
            if (intersection) {
              intersection.faceIndex = Math.floor(i / 3);
              intersects2.push(intersection);
            }
          }
        }
      } else if (position !== void 0) {
        if (Array.isArray(material)) {
          for (let i = 0, il = groups.length; i < il; i++) {
            const group = groups[i];
            const groupMaterial = material[group.materialIndex];
            const start = Math.max(group.start, drawRange.start);
            const end = Math.min(position.count, Math.min(group.start + group.count, drawRange.start + drawRange.count));
            for (let j = start, jl = end; j < jl; j += 3) {
              const a = j;
              const b = j + 1;
              const c = j + 2;
              intersection = checkGeometryIntersection(this, groupMaterial, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
              if (intersection) {
                intersection.faceIndex = Math.floor(j / 3);
                intersection.face.materialIndex = group.materialIndex;
                intersects2.push(intersection);
              }
            }
          }
        } else {
          const start = Math.max(0, drawRange.start);
          const end = Math.min(position.count, drawRange.start + drawRange.count);
          for (let i = start, il = end; i < il; i += 3) {
            const a = i;
            const b = i + 1;
            const c = i + 2;
            intersection = checkGeometryIntersection(this, material, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
            if (intersection) {
              intersection.faceIndex = Math.floor(i / 3);
              intersects2.push(intersection);
            }
          }
        }
      }
    }
  };
  function checkIntersection$1(object, material, raycaster, ray, pA, pB, pC, point) {
    let intersect;
    if (material.side === BackSide) {
      intersect = ray.intersectTriangle(pC, pB, pA, true, point);
    } else {
      intersect = ray.intersectTriangle(pA, pB, pC, material.side === FrontSide, point);
    }
    if (intersect === null) return null;
    _intersectionPointWorld.copy(point);
    _intersectionPointWorld.applyMatrix4(object.matrixWorld);
    const distance = raycaster.ray.origin.distanceTo(_intersectionPointWorld);
    if (distance < raycaster.near || distance > raycaster.far) return null;
    return {
      distance,
      point: _intersectionPointWorld.clone(),
      object
    };
  }
  function checkGeometryIntersection(object, material, raycaster, ray, uv, uv1, normal, a, b, c) {
    object.getVertexPosition(a, _vA$1);
    object.getVertexPosition(b, _vB$1);
    object.getVertexPosition(c, _vC$1);
    const intersection = checkIntersection$1(object, material, raycaster, ray, _vA$1, _vB$1, _vC$1, _intersectionPoint);
    if (intersection) {
      const barycoord = new Vector3();
      Triangle.getBarycoord(_intersectionPoint, _vA$1, _vB$1, _vC$1, barycoord);
      if (uv) {
        intersection.uv = Triangle.getInterpolatedAttribute(uv, a, b, c, barycoord, new Vector2());
      }
      if (uv1) {
        intersection.uv1 = Triangle.getInterpolatedAttribute(uv1, a, b, c, barycoord, new Vector2());
      }
      if (normal) {
        intersection.normal = Triangle.getInterpolatedAttribute(normal, a, b, c, barycoord, new Vector3());
        if (intersection.normal.dot(ray.direction) > 0) {
          intersection.normal.multiplyScalar(-1);
        }
      }
      const face = {
        a,
        b,
        c,
        normal: new Vector3(),
        materialIndex: 0
      };
      Triangle.getNormal(_vA$1, _vB$1, _vC$1, face.normal);
      intersection.face = face;
      intersection.barycoord = barycoord;
    }
    return intersection;
  }
  function cloneUniforms(src) {
    const dst = {};
    for (const u in src) {
      dst[u] = {};
      for (const p in src[u]) {
        const property = src[u][p];
        if (property && (property.isColor || property.isMatrix3 || property.isMatrix4 || property.isVector2 || property.isVector3 || property.isVector4 || property.isTexture || property.isQuaternion)) {
          if (property.isRenderTargetTexture) {
            console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().");
            dst[u][p] = null;
          } else {
            dst[u][p] = property.clone();
          }
        } else if (Array.isArray(property)) {
          dst[u][p] = property.slice();
        } else {
          dst[u][p] = property;
        }
      }
    }
    return dst;
  }
  function mergeUniforms(uniforms) {
    const merged = {};
    for (let u = 0; u < uniforms.length; u++) {
      const tmp = cloneUniforms(uniforms[u]);
      for (const p in tmp) {
        merged[p] = tmp[p];
      }
    }
    return merged;
  }
  function cloneUniformsGroups(src) {
    const dst = [];
    for (let u = 0; u < src.length; u++) {
      dst.push(src[u].clone());
    }
    return dst;
  }
  var default_vertex = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}";
  var default_fragment = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}";
  var ShaderMaterial = class extends Material {
    /**
     * Constructs a new shader material.
     *
     * @param {Object} [parameters] - An object with one or more properties
     * defining the material's appearance. Any property of the material
     * (including any property from inherited materials) can be passed
     * in here. Color values can be passed any type of value accepted
     * by {@link Color#set}.
     */
    constructor(parameters) {
      super();
      this.isShaderMaterial = true;
      this.type = "ShaderMaterial";
      this.defines = {};
      this.uniforms = {};
      this.uniformsGroups = [];
      this.vertexShader = default_vertex;
      this.fragmentShader = default_fragment;
      this.linewidth = 1;
      this.wireframe = false;
      this.wireframeLinewidth = 1;
      this.fog = false;
      this.lights = false;
      this.clipping = false;
      this.forceSinglePass = true;
      this.extensions = {
        clipCullDistance: false,
        // set to use vertex shader clipping
        multiDraw: false
        // set to use vertex shader multi_draw / enable gl_DrawID
      };
      this.defaultAttributeValues = {
        "color": [1, 1, 1],
        "uv": [0, 0],
        "uv1": [0, 0]
      };
      this.index0AttributeName = void 0;
      this.uniformsNeedUpdate = false;
      this.glslVersion = null;
      if (parameters !== void 0) {
        this.setValues(parameters);
      }
    }
    copy(source) {
      super.copy(source);
      this.fragmentShader = source.fragmentShader;
      this.vertexShader = source.vertexShader;
      this.uniforms = cloneUniforms(source.uniforms);
      this.uniformsGroups = cloneUniformsGroups(source.uniformsGroups);
      this.defines = Object.assign({}, source.defines);
      this.wireframe = source.wireframe;
      this.wireframeLinewidth = source.wireframeLinewidth;
      this.fog = source.fog;
      this.lights = source.lights;
      this.clipping = source.clipping;
      this.extensions = Object.assign({}, source.extensions);
      this.glslVersion = source.glslVersion;
      return this;
    }
    toJSON(meta) {
      const data = super.toJSON(meta);
      data.glslVersion = this.glslVersion;
      data.uniforms = {};
      for (const name in this.uniforms) {
        const uniform = this.uniforms[name];
        const value = uniform.value;
        if (value && value.isTexture) {
          data.uniforms[name] = {
            type: "t",
            value: value.toJSON(meta).uuid
          };
        } else if (value && value.isColor) {
          data.uniforms[name] = {
            type: "c",
            value: value.getHex()
          };
        } else if (value && value.isVector2) {
          data.uniforms[name] = {
            type: "v2",
            value: value.toArray()
          };
        } else if (value && value.isVector3) {
          data.uniforms[name] = {
            type: "v3",
            value: value.toArray()
          };
        } else if (value && value.isVector4) {
          data.uniforms[name] = {
            type: "v4",
            value: value.toArray()
          };
        } else if (value && value.isMatrix3) {
          data.uniforms[name] = {
            type: "m3",
            value: value.toArray()
          };
        } else if (value && value.isMatrix4) {
          data.uniforms[name] = {
            type: "m4",
            value: value.toArray()
          };
        } else {
          data.uniforms[name] = {
            value
          };
        }
      }
      if (Object.keys(this.defines).length > 0) data.defines = this.defines;
      data.vertexShader = this.vertexShader;
      data.fragmentShader = this.fragmentShader;
      data.lights = this.lights;
      data.clipping = this.clipping;
      const extensions = {};
      for (const key in this.extensions) {
        if (this.extensions[key] === true) extensions[key] = true;
      }
      if (Object.keys(extensions).length > 0) data.extensions = extensions;
      return data;
    }
  };
  var Group = class extends Object3D {
    constructor() {
      super();
      this.isGroup = true;
      this.type = "Group";
    }
  };
  var InterleavedBuffer = class {
    /**
     * Constructs a new interleaved buffer.
     *
     * @param {TypedArray} array - A typed array with a shared buffer storing attribute data.
     * @param {number} stride - The number of typed-array elements per vertex.
     */
    constructor(array, stride) {
      this.isInterleavedBuffer = true;
      this.array = array;
      this.stride = stride;
      this.count = array !== void 0 ? array.length / stride : 0;
      this.usage = StaticDrawUsage;
      this.updateRanges = [];
      this.version = 0;
      this.uuid = generateUUID();
    }
    /**
     * A callback function that is executed after the renderer has transferred the attribute array
     * data to the GPU.
     */
    onUploadCallback() {
    }
    /**
     * Flag to indicate that this attribute has changed and should be re-sent to
     * the GPU. Set this to `true` when you modify the value of the array.
     *
     * @type {number}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value) {
      if (value === true) this.version++;
    }
    /**
     * Sets the usage of this interleaved buffer.
     *
     * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
     * @return {InterleavedBuffer} A reference to this interleaved buffer.
     */
    setUsage(value) {
      this.usage = value;
      return this;
    }
    /**
     * Adds a range of data in the data array to be updated on the GPU.
     *
     * @param {number} start - Position at which to start update.
     * @param {number} count - The number of components to update.
     */
    addUpdateRange(start, count) {
      this.updateRanges.push({ start, count });
    }
    /**
     * Clears the update ranges.
     */
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    /**
     * Copies the values of the given interleaved buffer to this instance.
     *
     * @param {InterleavedBuffer} source - The interleaved buffer to copy.
     * @return {InterleavedBuffer} A reference to this instance.
     */
    copy(source) {
      this.array = new source.array.constructor(source.array);
      this.count = source.count;
      this.stride = source.stride;
      this.usage = source.usage;
      return this;
    }
    /**
     * Copies a vector from the given interleaved buffer to this one. The start
     * and destination position in the attribute buffers are represented by the
     * given indices.
     *
     * @param {number} index1 - The destination index into this interleaved buffer.
     * @param {InterleavedBuffer} interleavedBuffer - The interleaved buffer to copy from.
     * @param {number} index2 - The source index into the given interleaved buffer.
     * @return {InterleavedBuffer} A reference to this instance.
     */
    copyAt(index1, interleavedBuffer, index2) {
      index1 *= this.stride;
      index2 *= interleavedBuffer.stride;
      for (let i = 0, l = this.stride; i < l; i++) {
        this.array[index1 + i] = interleavedBuffer.array[index2 + i];
      }
      return this;
    }
    /**
     * Sets the given array data in the interleaved buffer.
     *
     * @param {(TypedArray|Array)} value - The array data to set.
     * @param {number} [offset=0] - The offset in this interleaved buffer's array.
     * @return {InterleavedBuffer} A reference to this instance.
     */
    set(value, offset = 0) {
      this.array.set(value, offset);
      return this;
    }
    /**
     * Returns a new interleaved buffer with copied values from this instance.
     *
     * @param {Object} [data] - An object with shared array buffers that allows to retain shared structures.
     * @return {InterleavedBuffer} A clone of this instance.
     */
    clone(data) {
      if (data.arrayBuffers === void 0) {
        data.arrayBuffers = {};
      }
      if (this.array.buffer._uuid === void 0) {
        this.array.buffer._uuid = generateUUID();
      }
      if (data.arrayBuffers[this.array.buffer._uuid] === void 0) {
        data.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer;
      }
      const array = new this.array.constructor(data.arrayBuffers[this.array.buffer._uuid]);
      const ib = new this.constructor(array, this.stride);
      ib.setUsage(this.usage);
      return ib;
    }
    /**
     * Sets the given callback function that is executed after the Renderer has transferred
     * the array data to the GPU. Can be used to perform clean-up operations after
     * the upload when data are not needed anymore on the CPU side.
     *
     * @param {Function} callback - The `onUpload()` callback.
     * @return {InterleavedBuffer} A reference to this instance.
     */
    onUpload(callback) {
      this.onUploadCallback = callback;
      return this;
    }
    /**
     * Serializes the interleaved buffer into JSON.
     *
     * @param {Object} [data] - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized interleaved buffer.
     */
    toJSON(data) {
      if (data.arrayBuffers === void 0) {
        data.arrayBuffers = {};
      }
      if (this.array.buffer._uuid === void 0) {
        this.array.buffer._uuid = generateUUID();
      }
      if (data.arrayBuffers[this.array.buffer._uuid] === void 0) {
        data.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer));
      }
      return {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride
      };
    }
  };
  var _vector$7 = /* @__PURE__ */ new Vector3();
  var InterleavedBufferAttribute = class _InterleavedBufferAttribute {
    /**
     * Constructs a new interleaved buffer attribute.
     *
     * @param {InterleavedBuffer} interleavedBuffer - The buffer holding the interleaved data.
     * @param {number} itemSize - The item size.
     * @param {number} offset - The attribute offset into the buffer.
     * @param {boolean} [normalized=false] - Whether the data are normalized or not.
     */
    constructor(interleavedBuffer, itemSize, offset, normalized = false) {
      this.isInterleavedBufferAttribute = true;
      this.name = "";
      this.data = interleavedBuffer;
      this.itemSize = itemSize;
      this.offset = offset;
      this.normalized = normalized;
    }
    /**
     * The item count of this buffer attribute.
     *
     * @type {number}
     * @readonly
     */
    get count() {
      return this.data.count;
    }
    /**
     * The array holding the interleaved buffer attribute data.
     *
     * @type {TypedArray}
     */
    get array() {
      return this.data.array;
    }
    /**
     * Flag to indicate that this attribute has changed and should be re-sent to
     * the GPU. Set this to `true` when you modify the value of the array.
     *
     * @type {number}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value) {
      this.data.needsUpdate = value;
    }
    /**
     * Applies the given 4x4 matrix to the given attribute. Only works with
     * item size `3`.
     *
     * @param {Matrix4} m - The matrix to apply.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    applyMatrix4(m2) {
      for (let i = 0, l = this.data.count; i < l; i++) {
        _vector$7.fromBufferAttribute(this, i);
        _vector$7.applyMatrix4(m2);
        this.setXYZ(i, _vector$7.x, _vector$7.y, _vector$7.z);
      }
      return this;
    }
    /**
     * Applies the given 3x3 normal matrix to the given attribute. Only works with
     * item size `3`.
     *
     * @param {Matrix3} m - The normal matrix to apply.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    applyNormalMatrix(m2) {
      for (let i = 0, l = this.count; i < l; i++) {
        _vector$7.fromBufferAttribute(this, i);
        _vector$7.applyNormalMatrix(m2);
        this.setXYZ(i, _vector$7.x, _vector$7.y, _vector$7.z);
      }
      return this;
    }
    /**
     * Applies the given 4x4 matrix to the given attribute. Only works with
     * item size `3` and with direction vectors.
     *
     * @param {Matrix4} m - The matrix to apply.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    transformDirection(m2) {
      for (let i = 0, l = this.count; i < l; i++) {
        _vector$7.fromBufferAttribute(this, i);
        _vector$7.transformDirection(m2);
        this.setXYZ(i, _vector$7.x, _vector$7.y, _vector$7.z);
      }
      return this;
    }
    /**
     * Returns the given component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} component - The component index.
     * @return {number} The returned value.
     */
    getComponent(index, component) {
      let value = this.array[index * this.data.stride + this.offset + component];
      if (this.normalized) value = denormalize(value, this.array);
      return value;
    }
    /**
     * Sets the given value to the given component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} component - The component index.
     * @param {number} value - The value to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setComponent(index, component, value) {
      if (this.normalized) value = normalize(value, this.array);
      this.data.array[index * this.data.stride + this.offset + component] = value;
      return this;
    }
    /**
     * Sets the x component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setX(index, x) {
      if (this.normalized) x = normalize(x, this.array);
      this.data.array[index * this.data.stride + this.offset] = x;
      return this;
    }
    /**
     * Sets the y component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} y - The value to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setY(index, y) {
      if (this.normalized) y = normalize(y, this.array);
      this.data.array[index * this.data.stride + this.offset + 1] = y;
      return this;
    }
    /**
     * Sets the z component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} z - The value to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setZ(index, z) {
      if (this.normalized) z = normalize(z, this.array);
      this.data.array[index * this.data.stride + this.offset + 2] = z;
      return this;
    }
    /**
     * Sets the w component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} w - The value to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setW(index, w2) {
      if (this.normalized) w2 = normalize(w2, this.array);
      this.data.array[index * this.data.stride + this.offset + 3] = w2;
      return this;
    }
    /**
     * Returns the x component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The x component.
     */
    getX(index) {
      let x = this.data.array[index * this.data.stride + this.offset];
      if (this.normalized) x = denormalize(x, this.array);
      return x;
    }
    /**
     * Returns the y component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The y component.
     */
    getY(index) {
      let y = this.data.array[index * this.data.stride + this.offset + 1];
      if (this.normalized) y = denormalize(y, this.array);
      return y;
    }
    /**
     * Returns the z component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The z component.
     */
    getZ(index) {
      let z = this.data.array[index * this.data.stride + this.offset + 2];
      if (this.normalized) z = denormalize(z, this.array);
      return z;
    }
    /**
     * Returns the w component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @return {number} The w component.
     */
    getW(index) {
      let w2 = this.data.array[index * this.data.stride + this.offset + 3];
      if (this.normalized) w2 = denormalize(w2, this.array);
      return w2;
    }
    /**
     * Sets the x and y component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value for the x component to set.
     * @param {number} y - The value for the y component to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setXY(index, x, y) {
      index = index * this.data.stride + this.offset;
      if (this.normalized) {
        x = normalize(x, this.array);
        y = normalize(y, this.array);
      }
      this.data.array[index + 0] = x;
      this.data.array[index + 1] = y;
      return this;
    }
    /**
     * Sets the x, y and z component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value for the x component to set.
     * @param {number} y - The value for the y component to set.
     * @param {number} z - The value for the z component to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setXYZ(index, x, y, z) {
      index = index * this.data.stride + this.offset;
      if (this.normalized) {
        x = normalize(x, this.array);
        y = normalize(y, this.array);
        z = normalize(z, this.array);
      }
      this.data.array[index + 0] = x;
      this.data.array[index + 1] = y;
      this.data.array[index + 2] = z;
      return this;
    }
    /**
     * Sets the x, y, z and w component of the vector at the given index.
     *
     * @param {number} index - The index into the buffer attribute.
     * @param {number} x - The value for the x component to set.
     * @param {number} y - The value for the y component to set.
     * @param {number} z - The value for the z component to set.
     * @param {number} w - The value for the w component to set.
     * @return {InterleavedBufferAttribute} A reference to this instance.
     */
    setXYZW(index, x, y, z, w2) {
      index = index * this.data.stride + this.offset;
      if (this.normalized) {
        x = normalize(x, this.array);
        y = normalize(y, this.array);
        z = normalize(z, this.array);
        w2 = normalize(w2, this.array);
      }
      this.data.array[index + 0] = x;
      this.data.array[index + 1] = y;
      this.data.array[index + 2] = z;
      this.data.array[index + 3] = w2;
      return this;
    }
    /**
     * Returns a new buffer attribute with copied values from this instance.
     *
     * If no parameter is provided, cloning an interleaved buffer attribute will de-interleave buffer data.
     *
     * @param {Object} [data] - An object with interleaved buffers that allows to retain the interleaved property.
     * @return {BufferAttribute|InterleavedBufferAttribute} A clone of this instance.
     */
    clone(data) {
      if (data === void 0) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        const array = [];
        for (let i = 0; i < this.count; i++) {
          const index = i * this.data.stride + this.offset;
          for (let j = 0; j < this.itemSize; j++) {
            array.push(this.data.array[index + j]);
          }
        }
        return new BufferAttribute(new this.array.constructor(array), this.itemSize, this.normalized);
      } else {
        if (data.interleavedBuffers === void 0) {
          data.interleavedBuffers = {};
        }
        if (data.interleavedBuffers[this.data.uuid] === void 0) {
          data.interleavedBuffers[this.data.uuid] = this.data.clone(data);
        }
        return new _InterleavedBufferAttribute(data.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
      }
    }
    /**
     * Serializes the buffer attribute into JSON.
     *
     * If no parameter is provided, cloning an interleaved buffer attribute will de-interleave buffer data.
     *
     * @param {Object} [data] - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized buffer attribute.
     */
    toJSON(data) {
      if (data === void 0) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        const array = [];
        for (let i = 0; i < this.count; i++) {
          const index = i * this.data.stride + this.offset;
          for (let j = 0; j < this.itemSize; j++) {
            array.push(this.data.array[index + j]);
          }
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array,
          normalized: this.normalized
        };
      } else {
        if (data.interleavedBuffers === void 0) {
          data.interleavedBuffers = {};
        }
        if (data.interleavedBuffers[this.data.uuid] === void 0) {
          data.interleavedBuffers[this.data.uuid] = this.data.toJSON(data);
        }
        return {
          isInterleavedBufferAttribute: true,
          itemSize: this.itemSize,
          data: this.data.uuid,
          offset: this.offset,
          normalized: this.normalized
        };
      }
    }
  };
  var DataTexture = class extends Texture {
    /**
     * Constructs a new data texture.
     *
     * @param {?TypedArray} [data=null] - The buffer data.
     * @param {number} [width=1] - The width of the texture.
     * @param {number} [height=1] - The height of the texture.
     * @param {number} [format=RGBAFormat] - The texture format.
     * @param {number} [type=UnsignedByteType] - The texture type.
     * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
     * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
     * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
     * @param {number} [magFilter=NearestFilter] - The mag filter value.
     * @param {number} [minFilter=NearestFilter] - The min filter value.
     * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
     * @param {string} [colorSpace=NoColorSpace] - The color space.
     */
    constructor(data = null, width = 1, height = 1, format, type, mapping, wrapS, wrapT, magFilter = NearestFilter, minFilter = NearestFilter, anisotropy, colorSpace) {
      super(null, mapping, wrapS, wrapT, magFilter, minFilter, format, type, anisotropy, colorSpace);
      this.isDataTexture = true;
      this.image = { data, width, height };
      this.generateMipmaps = false;
      this.flipY = false;
      this.unpackAlignment = 1;
    }
  };
  var InstancedBufferAttribute = class extends BufferAttribute {
    /**
     * Constructs a new instanced buffer attribute.
     *
     * @param {TypedArray} array - The array holding the attribute data.
     * @param {number} itemSize - The item size.
     * @param {boolean} [normalized=false] - Whether the data are normalized or not.
     * @param {number} [meshPerAttribute=1] - How often a value of this buffer attribute should be repeated.
     */
    constructor(array, itemSize, normalized, meshPerAttribute = 1) {
      super(array, itemSize, normalized);
      this.isInstancedBufferAttribute = true;
      this.meshPerAttribute = meshPerAttribute;
    }
    copy(source) {
      super.copy(source);
      this.meshPerAttribute = source.meshPerAttribute;
      return this;
    }
    toJSON() {
      const data = super.toJSON();
      data.meshPerAttribute = this.meshPerAttribute;
      data.isInstancedBufferAttribute = true;
      return data;
    }
  };
  var _instanceLocalMatrix = /* @__PURE__ */ new Matrix4();
  var _instanceWorldMatrix = /* @__PURE__ */ new Matrix4();
  var _instanceIntersects = [];
  var _box3 = /* @__PURE__ */ new Box3();
  var _identity = /* @__PURE__ */ new Matrix4();
  var _mesh$1 = /* @__PURE__ */ new Mesh();
  var _sphere$4 = /* @__PURE__ */ new Sphere();
  var InstancedMesh = class extends Mesh {
    /**
     * Constructs a new instanced mesh.
     *
     * @param {BufferGeometry} [geometry] - The mesh geometry.
     * @param {Material|Array<Material>} [material] - The mesh material.
     * @param {number} count - The number of instances.
     */
    constructor(geometry, material, count) {
      super(geometry, material);
      this.isInstancedMesh = true;
      this.instanceMatrix = new InstancedBufferAttribute(new Float32Array(count * 16), 16);
      this.instanceColor = null;
      this.morphTexture = null;
      this.count = count;
      this.boundingBox = null;
      this.boundingSphere = null;
      for (let i = 0; i < count; i++) {
        this.setMatrixAt(i, _identity);
      }
    }
    /**
     * Computes the bounding box of the instanced mesh, and updates {@link InstancedMesh#boundingBox}.
     * The bounding box is not automatically computed by the engine; this method must be called by your app.
     * You may need to recompute the bounding box if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
     */
    computeBoundingBox() {
      const geometry = this.geometry;
      const count = this.count;
      if (this.boundingBox === null) {
        this.boundingBox = new Box3();
      }
      if (geometry.boundingBox === null) {
        geometry.computeBoundingBox();
      }
      this.boundingBox.makeEmpty();
      for (let i = 0; i < count; i++) {
        this.getMatrixAt(i, _instanceLocalMatrix);
        _box3.copy(geometry.boundingBox).applyMatrix4(_instanceLocalMatrix);
        this.boundingBox.union(_box3);
      }
    }
    /**
     * Computes the bounding sphere of the instanced mesh, and updates {@link InstancedMesh#boundingSphere}
     * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
     * You may need to recompute the bounding sphere if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
     */
    computeBoundingSphere() {
      const geometry = this.geometry;
      const count = this.count;
      if (this.boundingSphere === null) {
        this.boundingSphere = new Sphere();
      }
      if (geometry.boundingSphere === null) {
        geometry.computeBoundingSphere();
      }
      this.boundingSphere.makeEmpty();
      for (let i = 0; i < count; i++) {
        this.getMatrixAt(i, _instanceLocalMatrix);
        _sphere$4.copy(geometry.boundingSphere).applyMatrix4(_instanceLocalMatrix);
        this.boundingSphere.union(_sphere$4);
      }
    }
    copy(source, recursive) {
      super.copy(source, recursive);
      this.instanceMatrix.copy(source.instanceMatrix);
      if (source.morphTexture !== null) this.morphTexture = source.morphTexture.clone();
      if (source.instanceColor !== null) this.instanceColor = source.instanceColor.clone();
      this.count = source.count;
      if (source.boundingBox !== null) this.boundingBox = source.boundingBox.clone();
      if (source.boundingSphere !== null) this.boundingSphere = source.boundingSphere.clone();
      return this;
    }
    /**
     * Gets the color of the defined instance.
     *
     * @param {number} index - The instance index.
     * @param {Color} color - The target object that is used to store the method's result.
     */
    getColorAt(index, color) {
      color.fromArray(this.instanceColor.array, index * 3);
    }
    /**
     * Gets the local transformation matrix of the defined instance.
     *
     * @param {number} index - The instance index.
     * @param {Matrix4} matrix - The target object that is used to store the method's result.
     */
    getMatrixAt(index, matrix) {
      matrix.fromArray(this.instanceMatrix.array, index * 16);
    }
    /**
     * Gets the morph target weights of the defined instance.
     *
     * @param {number} index - The instance index.
     * @param {Mesh} object - The target object that is used to store the method's result.
     */
    getMorphAt(index, object) {
      const objectInfluences = object.morphTargetInfluences;
      const array = this.morphTexture.source.data.data;
      const len = objectInfluences.length + 1;
      const dataIndex = index * len + 1;
      for (let i = 0; i < objectInfluences.length; i++) {
        objectInfluences[i] = array[dataIndex + i];
      }
    }
    raycast(raycaster, intersects2) {
      const matrixWorld = this.matrixWorld;
      const raycastTimes = this.count;
      _mesh$1.geometry = this.geometry;
      _mesh$1.material = this.material;
      if (_mesh$1.material === void 0) return;
      if (this.boundingSphere === null) this.computeBoundingSphere();
      _sphere$4.copy(this.boundingSphere);
      _sphere$4.applyMatrix4(matrixWorld);
      if (raycaster.ray.intersectsSphere(_sphere$4) === false) return;
      for (let instanceId = 0; instanceId < raycastTimes; instanceId++) {
        this.getMatrixAt(instanceId, _instanceLocalMatrix);
        _instanceWorldMatrix.multiplyMatrices(matrixWorld, _instanceLocalMatrix);
        _mesh$1.matrixWorld = _instanceWorldMatrix;
        _mesh$1.raycast(raycaster, _instanceIntersects);
        for (let i = 0, l = _instanceIntersects.length; i < l; i++) {
          const intersect = _instanceIntersects[i];
          intersect.instanceId = instanceId;
          intersect.object = this;
          intersects2.push(intersect);
        }
        _instanceIntersects.length = 0;
      }
    }
    /**
     * Sets the given color to the defined instance. Make sure you set the `needsUpdate` flag of
     * {@link InstancedMesh#instanceColor} to `true` after updating all the colors.
     *
     * @param {number} index - The instance index.
     * @param {Color} color - The instance color.
     */
    setColorAt(index, color) {
      if (this.instanceColor === null) {
        this.instanceColor = new InstancedBufferAttribute(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3);
      }
      color.toArray(this.instanceColor.array, index * 3);
    }
    /**
     * Sets the given local transformation matrix to the defined instance. Make sure you set the `needsUpdate` flag of
     * {@link InstancedMesh#instanceMatrix} to `true` after updating all the colors.
     *
     * @param {number} index - The instance index.
     * @param {Matrix4} matrix - The local transformation.
     */
    setMatrixAt(index, matrix) {
      matrix.toArray(this.instanceMatrix.array, index * 16);
    }
    /**
     * Sets the morph target weights to the defined instance. Make sure you set the `needsUpdate` flag of
     * {@link InstancedMesh#morphTexture} to `true` after updating all the influences.
     *
     * @param {number} index - The instance index.
     * @param {Mesh} object -  A mesh which `morphTargetInfluences` property containing the morph target weights
     * of a single instance.
     */
    setMorphAt(index, object) {
      const objectInfluences = object.morphTargetInfluences;
      const len = objectInfluences.length + 1;
      if (this.morphTexture === null) {
        this.morphTexture = new DataTexture(new Float32Array(len * this.count), len, this.count, RedFormat, FloatType);
      }
      const array = this.morphTexture.source.data.data;
      let morphInfluencesSum = 0;
      for (let i = 0; i < objectInfluences.length; i++) {
        morphInfluencesSum += objectInfluences[i];
      }
      const morphBaseInfluence = this.geometry.morphTargetsRelative ? 1 : 1 - morphInfluencesSum;
      const dataIndex = len * index;
      array[dataIndex] = morphBaseInfluence;
      array.set(objectInfluences, dataIndex + 1);
    }
    updateMorphTargets() {
    }
    /**
     * Frees the GPU-related resources allocated by this instance. Call this
     * method whenever this instance is no longer used in your app.
     */
    dispose() {
      this.dispatchEvent({ type: "dispose" });
      if (this.morphTexture !== null) {
        this.morphTexture.dispose();
        this.morphTexture = null;
      }
    }
  };
  var _vector1 = /* @__PURE__ */ new Vector3();
  var _vector2 = /* @__PURE__ */ new Vector3();
  var _normalMatrix = /* @__PURE__ */ new Matrix3();
  var Plane = class {
    /**
     * Constructs a new plane.
     *
     * @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
     * @param {number} [constant=0] - The signed distance from the origin to the plane.
     */
    constructor(normal = new Vector3(1, 0, 0), constant = 0) {
      this.isPlane = true;
      this.normal = normal;
      this.constant = constant;
    }
    /**
     * Sets the plane components by copying the given values.
     *
     * @param {Vector3} normal - The normal.
     * @param {number} constant - The constant.
     * @return {Plane} A reference to this plane.
     */
    set(normal, constant) {
      this.normal.copy(normal);
      this.constant = constant;
      return this;
    }
    /**
     * Sets the plane components by defining `x`, `y`, `z` as the
     * plane normal and `w` as the constant.
     *
     * @param {number} x - The value for the normal's x component.
     * @param {number} y - The value for the normal's y component.
     * @param {number} z - The value for the normal's z component.
     * @param {number} w - The constant value.
     * @return {Plane} A reference to this plane.
     */
    setComponents(x, y, z, w2) {
      this.normal.set(x, y, z);
      this.constant = w2;
      return this;
    }
    /**
     * Sets the plane from the given normal and coplanar point (that is a point
     * that lies onto the plane).
     *
     * @param {Vector3} normal - The normal.
     * @param {Vector3} point - A coplanar point.
     * @return {Plane} A reference to this plane.
     */
    setFromNormalAndCoplanarPoint(normal, point) {
      this.normal.copy(normal);
      this.constant = -point.dot(this.normal);
      return this;
    }
    /**
     * Sets the plane from three coplanar points. The winding order is
     * assumed to be counter-clockwise, and determines the direction of
     * the plane normal.
     *
     * @param {Vector3} a - The first coplanar point.
     * @param {Vector3} b - The second coplanar point.
     * @param {Vector3} c - The third coplanar point.
     * @return {Plane} A reference to this plane.
     */
    setFromCoplanarPoints(a, b, c) {
      const normal = _vector1.subVectors(c, b).cross(_vector2.subVectors(a, b)).normalize();
      this.setFromNormalAndCoplanarPoint(normal, a);
      return this;
    }
    /**
     * Copies the values of the given plane to this instance.
     *
     * @param {Plane} plane - The plane to copy.
     * @return {Plane} A reference to this plane.
     */
    copy(plane) {
      this.normal.copy(plane.normal);
      this.constant = plane.constant;
      return this;
    }
    /**
     * Normalizes the plane normal and adjusts the constant accordingly.
     *
     * @return {Plane} A reference to this plane.
     */
    normalize() {
      const inverseNormalLength = 1 / this.normal.length();
      this.normal.multiplyScalar(inverseNormalLength);
      this.constant *= inverseNormalLength;
      return this;
    }
    /**
     * Negates both the plane normal and the constant.
     *
     * @return {Plane} A reference to this plane.
     */
    negate() {
      this.constant *= -1;
      this.normal.negate();
      return this;
    }
    /**
     * Returns the signed distance from the given point to this plane.
     *
     * @param {Vector3} point - The point to compute the distance for.
     * @return {number} The signed distance.
     */
    distanceToPoint(point) {
      return this.normal.dot(point) + this.constant;
    }
    /**
     * Returns the signed distance from the given sphere to this plane.
     *
     * @param {Sphere} sphere - The sphere to compute the distance for.
     * @return {number} The signed distance.
     */
    distanceToSphere(sphere) {
      return this.distanceToPoint(sphere.center) - sphere.radius;
    }
    /**
     * Projects a the given point onto the plane.
     *
     * @param {Vector3} point - The point to project.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The projected point on the plane.
     */
    projectPoint(point, target) {
      return target.copy(point).addScaledVector(this.normal, -this.distanceToPoint(point));
    }
    /**
     * Returns the intersection point of the passed line and the plane. Returns
     * `null` if the line does not intersect. Returns the line's starting point if
     * the line is coplanar with the plane.
     *
     * @param {Line3} line - The line to compute the intersection for.
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {?Vector3} The intersection point.
     */
    intersectLine(line, target) {
      const direction = line.delta(_vector1);
      const denominator = this.normal.dot(direction);
      if (denominator === 0) {
        if (this.distanceToPoint(line.start) === 0) {
          return target.copy(line.start);
        }
        return null;
      }
      const t = -(line.start.dot(this.normal) + this.constant) / denominator;
      if (t < 0 || t > 1) {
        return null;
      }
      return target.copy(line.start).addScaledVector(direction, t);
    }
    /**
     * Returns `true` if the given line segment intersects with (passes through) the plane.
     *
     * @param {Line3} line - The line to test.
     * @return {boolean} Whether the given line segment intersects with the plane or not.
     */
    intersectsLine(line) {
      const startSign = this.distanceToPoint(line.start);
      const endSign = this.distanceToPoint(line.end);
      return startSign < 0 && endSign > 0 || endSign < 0 && startSign > 0;
    }
    /**
     * Returns `true` if the given bounding box intersects with the plane.
     *
     * @param {Box3} box - The bounding box to test.
     * @return {boolean} Whether the given bounding box intersects with the plane or not.
     */
    intersectsBox(box) {
      return box.intersectsPlane(this);
    }
    /**
     * Returns `true` if the given bounding sphere intersects with the plane.
     *
     * @param {Sphere} sphere - The bounding sphere to test.
     * @return {boolean} Whether the given bounding sphere intersects with the plane or not.
     */
    intersectsSphere(sphere) {
      return sphere.intersectsPlane(this);
    }
    /**
     * Returns a coplanar vector to the plane, by calculating the
     * projection of the normal at the origin onto the plane.
     *
     * @param {Vector3} target - The target vector that is used to store the method's result.
     * @return {Vector3} The coplanar point.
     */
    coplanarPoint(target) {
      return target.copy(this.normal).multiplyScalar(-this.constant);
    }
    /**
     * Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
     *
     * The optional normal matrix can be pre-computed like so:
     * ```js
     * const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
     * ```
     *
     * @param {Matrix4} matrix - The transformation matrix.
     * @param {Matrix4} [optionalNormalMatrix] - A pre-computed normal matrix.
     * @return {Plane} A reference to this plane.
     */
    applyMatrix4(matrix, optionalNormalMatrix) {
      const normalMatrix = optionalNormalMatrix || _normalMatrix.getNormalMatrix(matrix);
      const referencePoint = this.coplanarPoint(_vector1).applyMatrix4(matrix);
      const normal = this.normal.applyMatrix3(normalMatrix).normalize();
      this.constant = -referencePoint.dot(normal);
      return this;
    }
    /**
     * Translates the plane by the distance defined by the given offset vector.
     * Note that this only affects the plane constant and will not affect the normal vector.
     *
     * @param {Vector3} offset - The offset vector.
     * @return {Plane} A reference to this plane.
     */
    translate(offset) {
      this.constant -= offset.dot(this.normal);
      return this;
    }
    /**
     * Returns `true` if this plane is equal with the given one.
     *
     * @param {Plane} plane - The plane to test for equality.
     * @return {boolean} Whether this plane is equal with the given one.
     */
    equals(plane) {
      return plane.normal.equals(this.normal) && plane.constant === this.constant;
    }
    /**
     * Returns a new plane with copied values from this instance.
     *
     * @return {Plane} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var _sphere$3 = /* @__PURE__ */ new Sphere();
  var _defaultSpriteCenter = /* @__PURE__ */ new Vector2(0.5, 0.5);
  var _vector$6 = /* @__PURE__ */ new Vector3();
  var Frustum = class {
    /**
     * Constructs a new frustum.
     *
     * @param {Plane} [p0] - The first plane that encloses the frustum.
     * @param {Plane} [p1] - The second plane that encloses the frustum.
     * @param {Plane} [p2] - The third plane that encloses the frustum.
     * @param {Plane} [p3] - The fourth plane that encloses the frustum.
     * @param {Plane} [p4] - The fifth plane that encloses the frustum.
     * @param {Plane} [p5] - The sixth plane that encloses the frustum.
     */
    constructor(p0 = new Plane(), p1 = new Plane(), p2 = new Plane(), p3 = new Plane(), p4 = new Plane(), p5 = new Plane()) {
      this.planes = [p0, p1, p2, p3, p4, p5];
    }
    /**
     * Sets the frustum planes by copying the given planes.
     *
     * @param {Plane} [p0] - The first plane that encloses the frustum.
     * @param {Plane} [p1] - The second plane that encloses the frustum.
     * @param {Plane} [p2] - The third plane that encloses the frustum.
     * @param {Plane} [p3] - The fourth plane that encloses the frustum.
     * @param {Plane} [p4] - The fifth plane that encloses the frustum.
     * @param {Plane} [p5] - The sixth plane that encloses the frustum.
     * @return {Frustum} A reference to this frustum.
     */
    set(p0, p1, p2, p3, p4, p5) {
      const planes = this.planes;
      planes[0].copy(p0);
      planes[1].copy(p1);
      planes[2].copy(p2);
      planes[3].copy(p3);
      planes[4].copy(p4);
      planes[5].copy(p5);
      return this;
    }
    /**
     * Copies the values of the given frustum to this instance.
     *
     * @param {Frustum} frustum - The frustum to copy.
     * @return {Frustum} A reference to this frustum.
     */
    copy(frustum) {
      const planes = this.planes;
      for (let i = 0; i < 6; i++) {
        planes[i].copy(frustum.planes[i]);
      }
      return this;
    }
    /**
     * Sets the frustum planes from the given projection matrix.
     *
     * @param {Matrix4} m - The projection matrix.
     * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} coordinateSystem - The coordinate system.
     * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
     * @return {Frustum} A reference to this frustum.
     */
    setFromProjectionMatrix(m2, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
      const planes = this.planes;
      const me = m2.elements;
      const me0 = me[0], me1 = me[1], me2 = me[2], me3 = me[3];
      const me4 = me[4], me5 = me[5], me6 = me[6], me7 = me[7];
      const me8 = me[8], me9 = me[9], me10 = me[10], me11 = me[11];
      const me12 = me[12], me13 = me[13], me14 = me[14], me15 = me[15];
      planes[0].setComponents(me3 - me0, me7 - me4, me11 - me8, me15 - me12).normalize();
      planes[1].setComponents(me3 + me0, me7 + me4, me11 + me8, me15 + me12).normalize();
      planes[2].setComponents(me3 + me1, me7 + me5, me11 + me9, me15 + me13).normalize();
      planes[3].setComponents(me3 - me1, me7 - me5, me11 - me9, me15 - me13).normalize();
      if (reversedDepth) {
        planes[4].setComponents(me2, me6, me10, me14).normalize();
        planes[5].setComponents(me3 - me2, me7 - me6, me11 - me10, me15 - me14).normalize();
      } else {
        planes[4].setComponents(me3 - me2, me7 - me6, me11 - me10, me15 - me14).normalize();
        if (coordinateSystem === WebGLCoordinateSystem) {
          planes[5].setComponents(me3 + me2, me7 + me6, me11 + me10, me15 + me14).normalize();
        } else if (coordinateSystem === WebGPUCoordinateSystem) {
          planes[5].setComponents(me2, me6, me10, me14).normalize();
        } else {
          throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + coordinateSystem);
        }
      }
      return this;
    }
    /**
     * Returns `true` if the 3D object's bounding sphere is intersecting this frustum.
     *
     * Note that the 3D object must have a geometry so that the bounding sphere can be calculated.
     *
     * @param {Object3D} object - The 3D object to test.
     * @return {boolean} Whether the 3D object's bounding sphere is intersecting this frustum or not.
     */
    intersectsObject(object) {
      if (object.boundingSphere !== void 0) {
        if (object.boundingSphere === null) object.computeBoundingSphere();
        _sphere$3.copy(object.boundingSphere).applyMatrix4(object.matrixWorld);
      } else {
        const geometry = object.geometry;
        if (geometry.boundingSphere === null) geometry.computeBoundingSphere();
        _sphere$3.copy(geometry.boundingSphere).applyMatrix4(object.matrixWorld);
      }
      return this.intersectsSphere(_sphere$3);
    }
    /**
     * Returns `true` if the given sprite is intersecting this frustum.
     *
     * @param {Sprite} sprite - The sprite to test.
     * @return {boolean} Whether the sprite is intersecting this frustum or not.
     */
    intersectsSprite(sprite) {
      _sphere$3.center.set(0, 0, 0);
      const offset = _defaultSpriteCenter.distanceTo(sprite.center);
      _sphere$3.radius = 0.7071067811865476 + offset;
      _sphere$3.applyMatrix4(sprite.matrixWorld);
      return this.intersectsSphere(_sphere$3);
    }
    /**
     * Returns `true` if the given bounding sphere is intersecting this frustum.
     *
     * @param {Sphere} sphere - The bounding sphere to test.
     * @return {boolean} Whether the bounding sphere is intersecting this frustum or not.
     */
    intersectsSphere(sphere) {
      const planes = this.planes;
      const center = sphere.center;
      const negRadius = -sphere.radius;
      for (let i = 0; i < 6; i++) {
        const distance = planes[i].distanceToPoint(center);
        if (distance < negRadius) {
          return false;
        }
      }
      return true;
    }
    /**
     * Returns `true` if the given bounding box is intersecting this frustum.
     *
     * @param {Box3} box - The bounding box to test.
     * @return {boolean} Whether the bounding box is intersecting this frustum or not.
     */
    intersectsBox(box) {
      const planes = this.planes;
      for (let i = 0; i < 6; i++) {
        const plane = planes[i];
        _vector$6.x = plane.normal.x > 0 ? box.max.x : box.min.x;
        _vector$6.y = plane.normal.y > 0 ? box.max.y : box.min.y;
        _vector$6.z = plane.normal.z > 0 ? box.max.z : box.min.z;
        if (plane.distanceToPoint(_vector$6) < 0) {
          return false;
        }
      }
      return true;
    }
    /**
     * Returns `true` if the given point lies within the frustum.
     *
     * @param {Vector3} point - The point to test.
     * @return {boolean} Whether the point lies within this frustum or not.
     */
    containsPoint(point) {
      const planes = this.planes;
      for (let i = 0; i < 6; i++) {
        if (planes[i].distanceToPoint(point) < 0) {
          return false;
        }
      }
      return true;
    }
    /**
     * Returns a new frustum with copied values from this instance.
     *
     * @return {Frustum} A clone of this instance.
     */
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var CanvasTexture = class extends Texture {
    /**
     * Constructs a new texture.
     *
     * @param {HTMLCanvasElement} [canvas] - The HTML canvas element.
     * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
     * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
     * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
     * @param {number} [magFilter=LinearFilter] - The mag filter value.
     * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
     * @param {number} [format=RGBAFormat] - The texture format.
     * @param {number} [type=UnsignedByteType] - The texture type.
     * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
     */
    constructor(canvas, mapping, wrapS, wrapT, magFilter, minFilter, format, type, anisotropy) {
      super(canvas, mapping, wrapS, wrapT, magFilter, minFilter, format, type, anisotropy);
      this.isCanvasTexture = true;
      this.needsUpdate = true;
    }
  };
  function earcut(data, holeIndices, dim = 2) {
    const hasHoles = holeIndices && holeIndices.length;
    const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
    let outerNode = linkedList(data, 0, outerLen, dim, true);
    const triangles = [];
    if (!outerNode || outerNode.next === outerNode.prev) return triangles;
    let minX, minY, invSize;
    if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
    if (data.length > 80 * dim) {
      minX = Infinity;
      minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (let i = dim; i < outerLen; i += dim) {
        const x = data[i];
        const y = data[i + 1];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      invSize = Math.max(maxX - minX, maxY - minY);
      invSize = invSize !== 0 ? 32767 / invSize : 0;
    }
    earcutLinked(outerNode, triangles, dim, minX, minY, invSize, 0);
    return triangles;
  }
  function linkedList(data, start, end, dim, clockwise) {
    let last;
    if (clockwise === signedArea(data, start, end, dim) > 0) {
      for (let i = start; i < end; i += dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
    } else {
      for (let i = end - dim; i >= start; i -= dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
    }
    if (last && equals(last, last.next)) {
      removeNode(last);
      last = last.next;
    }
    return last;
  }
  function filterPoints(start, end) {
    if (!start) return start;
    if (!end) end = start;
    let p = start, again2;
    do {
      again2 = false;
      if (!p.steiner && (equals(p, p.next) || area(p.prev, p, p.next) === 0)) {
        removeNode(p);
        p = end = p.prev;
        if (p === p.next) break;
        again2 = true;
      } else {
        p = p.next;
      }
    } while (again2 || p !== end);
    return end;
  }
  function earcutLinked(ear, triangles, dim, minX, minY, invSize, pass) {
    if (!ear) return;
    if (!pass && invSize) indexCurve(ear, minX, minY, invSize);
    let stop = ear;
    while (ear.prev !== ear.next) {
      const prev = ear.prev;
      const next = ear.next;
      if (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)) {
        triangles.push(prev.i, ear.i, next.i);
        removeNode(ear);
        ear = next.next;
        stop = next.next;
        continue;
      }
      ear = next;
      if (ear === stop) {
        if (!pass) {
          earcutLinked(filterPoints(ear), triangles, dim, minX, minY, invSize, 1);
        } else if (pass === 1) {
          ear = cureLocalIntersections(filterPoints(ear), triangles);
          earcutLinked(ear, triangles, dim, minX, minY, invSize, 2);
        } else if (pass === 2) {
          splitEarcut(ear, triangles, dim, minX, minY, invSize);
        }
        break;
      }
    }
  }
  function isEar(ear) {
    const a = ear.prev, b = ear, c = ear.next;
    if (area(a, b, c) >= 0) return false;
    const ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y;
    const x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
    let p = c.next;
    while (p !== a) {
      if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
      p = p.next;
    }
    return true;
  }
  function isEarHashed(ear, minX, minY, invSize) {
    const a = ear.prev, b = ear, c = ear.next;
    if (area(a, b, c) >= 0) return false;
    const ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y;
    const x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
    const minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
    let p = ear.prevZ, n2 = ear.nextZ;
    while (p && p.z >= minZ && n2 && n2.z <= maxZ) {
      if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== a && p !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
      p = p.prevZ;
      if (n2.x >= x0 && n2.x <= x1 && n2.y >= y0 && n2.y <= y1 && n2 !== a && n2 !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, n2.x, n2.y) && area(n2.prev, n2, n2.next) >= 0) return false;
      n2 = n2.nextZ;
    }
    while (p && p.z >= minZ) {
      if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== a && p !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
      p = p.prevZ;
    }
    while (n2 && n2.z <= maxZ) {
      if (n2.x >= x0 && n2.x <= x1 && n2.y >= y0 && n2.y <= y1 && n2 !== a && n2 !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, n2.x, n2.y) && area(n2.prev, n2, n2.next) >= 0) return false;
      n2 = n2.nextZ;
    }
    return true;
  }
  function cureLocalIntersections(start, triangles) {
    let p = start;
    do {
      const a = p.prev, b = p.next.next;
      if (!equals(a, b) && intersects(a, p, p.next, b) && locallyInside(a, b) && locallyInside(b, a)) {
        triangles.push(a.i, p.i, b.i);
        removeNode(p);
        removeNode(p.next);
        p = start = b;
      }
      p = p.next;
    } while (p !== start);
    return filterPoints(p);
  }
  function splitEarcut(start, triangles, dim, minX, minY, invSize) {
    let a = start;
    do {
      let b = a.next.next;
      while (b !== a.prev) {
        if (a.i !== b.i && isValidDiagonal(a, b)) {
          let c = splitPolygon(a, b);
          a = filterPoints(a, a.next);
          c = filterPoints(c, c.next);
          earcutLinked(a, triangles, dim, minX, minY, invSize, 0);
          earcutLinked(c, triangles, dim, minX, minY, invSize, 0);
          return;
        }
        b = b.next;
      }
      a = a.next;
    } while (a !== start);
  }
  function eliminateHoles(data, holeIndices, outerNode, dim) {
    const queue = [];
    for (let i = 0, len = holeIndices.length; i < len; i++) {
      const start = holeIndices[i] * dim;
      const end = i < len - 1 ? holeIndices[i + 1] * dim : data.length;
      const list = linkedList(data, start, end, dim, false);
      if (list === list.next) list.steiner = true;
      queue.push(getLeftmost(list));
    }
    queue.sort(compareXYSlope);
    for (let i = 0; i < queue.length; i++) {
      outerNode = eliminateHole(queue[i], outerNode);
    }
    return outerNode;
  }
  function compareXYSlope(a, b) {
    let result = a.x - b.x;
    if (result === 0) {
      result = a.y - b.y;
      if (result === 0) {
        const aSlope = (a.next.y - a.y) / (a.next.x - a.x);
        const bSlope = (b.next.y - b.y) / (b.next.x - b.x);
        result = aSlope - bSlope;
      }
    }
    return result;
  }
  function eliminateHole(hole, outerNode) {
    const bridge = findHoleBridge(hole, outerNode);
    if (!bridge) {
      return outerNode;
    }
    const bridgeReverse = splitPolygon(bridge, hole);
    filterPoints(bridgeReverse, bridgeReverse.next);
    return filterPoints(bridge, bridge.next);
  }
  function findHoleBridge(hole, outerNode) {
    let p = outerNode;
    const hx = hole.x;
    const hy = hole.y;
    let qx = -Infinity;
    let m2;
    if (equals(hole, p)) return p;
    do {
      if (equals(hole, p.next)) return p.next;
      else if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
        const x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
        if (x <= hx && x > qx) {
          qx = x;
          m2 = p.x < p.next.x ? p : p.next;
          if (x === hx) return m2;
        }
      }
      p = p.next;
    } while (p !== outerNode);
    if (!m2) return null;
    const stop = m2;
    const mx = m2.x;
    const my = m2.y;
    let tanMin = Infinity;
    p = m2;
    do {
      if (hx >= p.x && p.x >= mx && hx !== p.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
        const tan = Math.abs(hy - p.y) / (hx - p.x);
        if (locallyInside(p, hole) && (tan < tanMin || tan === tanMin && (p.x > m2.x || p.x === m2.x && sectorContainsSector(m2, p)))) {
          m2 = p;
          tanMin = tan;
        }
      }
      p = p.next;
    } while (p !== stop);
    return m2;
  }
  function sectorContainsSector(m2, p) {
    return area(m2.prev, m2, p.prev) < 0 && area(p.next, m2, m2.next) < 0;
  }
  function indexCurve(start, minX, minY, invSize) {
    let p = start;
    do {
      if (p.z === 0) p.z = zOrder(p.x, p.y, minX, minY, invSize);
      p.prevZ = p.prev;
      p.nextZ = p.next;
      p = p.next;
    } while (p !== start);
    p.prevZ.nextZ = null;
    p.prevZ = null;
    sortLinked(p);
  }
  function sortLinked(list) {
    let numMerges;
    let inSize = 1;
    do {
      let p = list;
      let e;
      list = null;
      let tail = null;
      numMerges = 0;
      while (p) {
        numMerges++;
        let q = p;
        let pSize = 0;
        for (let i = 0; i < inSize; i++) {
          pSize++;
          q = q.nextZ;
          if (!q) break;
        }
        let qSize = inSize;
        while (pSize > 0 || qSize > 0 && q) {
          if (pSize !== 0 && (qSize === 0 || !q || p.z <= q.z)) {
            e = p;
            p = p.nextZ;
            pSize--;
          } else {
            e = q;
            q = q.nextZ;
            qSize--;
          }
          if (tail) tail.nextZ = e;
          else list = e;
          e.prevZ = tail;
          tail = e;
        }
        p = q;
      }
      tail.nextZ = null;
      inSize *= 2;
    } while (numMerges > 1);
    return list;
  }
  function zOrder(x, y, minX, minY, invSize) {
    x = (x - minX) * invSize | 0;
    y = (y - minY) * invSize | 0;
    x = (x | x << 8) & 16711935;
    x = (x | x << 4) & 252645135;
    x = (x | x << 2) & 858993459;
    x = (x | x << 1) & 1431655765;
    y = (y | y << 8) & 16711935;
    y = (y | y << 4) & 252645135;
    y = (y | y << 2) & 858993459;
    y = (y | y << 1) & 1431655765;
    return x | y << 1;
  }
  function getLeftmost(start) {
    let p = start, leftmost = start;
    do {
      if (p.x < leftmost.x || p.x === leftmost.x && p.y < leftmost.y) leftmost = p;
      p = p.next;
    } while (p !== start);
    return leftmost;
  }
  function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
    return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
  }
  function pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, px, py) {
    return !(ax === px && ay === py) && pointInTriangle(ax, ay, bx, by, cx, cy, px, py);
  }
  function isValidDiagonal(a, b) {
    return a.next.i !== b.i && a.prev.i !== b.i && !intersectsPolygon(a, b) && // doesn't intersect other edges
    (locallyInside(a, b) && locallyInside(b, a) && middleInside(a, b) && // locally visible
    (area(a.prev, a, b.prev) || area(a, b.prev, b)) || // does not create opposite-facing sectors
    equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0);
  }
  function area(p, q, r) {
    return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
  }
  function equals(p1, p2) {
    return p1.x === p2.x && p1.y === p2.y;
  }
  function intersects(p1, q1, p2, q2) {
    const o1 = sign(area(p1, q1, p2));
    const o2 = sign(area(p1, q1, q2));
    const o3 = sign(area(p2, q2, p1));
    const o4 = sign(area(p2, q2, q1));
    if (o1 !== o2 && o3 !== o4) return true;
    if (o1 === 0 && onSegment(p1, p2, q1)) return true;
    if (o2 === 0 && onSegment(p1, q2, q1)) return true;
    if (o3 === 0 && onSegment(p2, p1, q2)) return true;
    if (o4 === 0 && onSegment(p2, q1, q2)) return true;
    return false;
  }
  function onSegment(p, q, r) {
    return q.x <= Math.max(p.x, r.x) && q.x >= Math.min(p.x, r.x) && q.y <= Math.max(p.y, r.y) && q.y >= Math.min(p.y, r.y);
  }
  function sign(num) {
    return num > 0 ? 1 : num < 0 ? -1 : 0;
  }
  function intersectsPolygon(a, b) {
    let p = a;
    do {
      if (p.i !== a.i && p.next.i !== a.i && p.i !== b.i && p.next.i !== b.i && intersects(p, p.next, a, b)) return true;
      p = p.next;
    } while (p !== a);
    return false;
  }
  function locallyInside(a, b) {
    return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
  }
  function middleInside(a, b) {
    let p = a;
    let inside4 = false;
    const px = (a.x + b.x) / 2;
    const py = (a.y + b.y) / 2;
    do {
      if (p.y > py !== p.next.y > py && p.next.y !== p.y && px < (p.next.x - p.x) * (py - p.y) / (p.next.y - p.y) + p.x)
        inside4 = !inside4;
      p = p.next;
    } while (p !== a);
    return inside4;
  }
  function splitPolygon(a, b) {
    const a2 = createNode(a.i, a.x, a.y), b2 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
    a.next = b;
    b.prev = a;
    a2.next = an;
    an.prev = a2;
    b2.next = a2;
    a2.prev = b2;
    bp.next = b2;
    b2.prev = bp;
    return b2;
  }
  function insertNode(i, x, y, last) {
    const p = createNode(i, x, y);
    if (!last) {
      p.prev = p;
      p.next = p;
    } else {
      p.next = last.next;
      p.prev = last;
      last.next.prev = p;
      last.next = p;
    }
    return p;
  }
  function removeNode(p) {
    p.next.prev = p.prev;
    p.prev.next = p.next;
    if (p.prevZ) p.prevZ.nextZ = p.nextZ;
    if (p.nextZ) p.nextZ.prevZ = p.prevZ;
  }
  function createNode(i, x, y) {
    return {
      i,
      // vertex index in coordinates array
      x,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null,
      steiner: false
      // indicates whether this is a steiner point
    };
  }
  function signedArea(data, start, end, dim) {
    let sum = 0;
    for (let i = start, j = end - dim; i < end; i += dim) {
      sum += (data[j] - data[i]) * (data[i + 1] + data[j + 1]);
      j = i;
    }
    return sum;
  }
  var Earcut = class {
    /**
     * Triangulates the given shape definition by returning an array of triangles.
     *
     * @param {Array<number>} data - An array with 2D points.
     * @param {Array<number>} holeIndices - An array with indices defining holes.
     * @param {number} [dim=2] - The number of coordinates per vertex in the input array.
     * @return {Array<number>} An array representing the triangulated faces. Each face is defined by three consecutive numbers
     * representing vertex indices.
     */
    static triangulate(data, holeIndices, dim = 2) {
      return earcut(data, holeIndices, dim);
    }
  };
  var ShapeUtils = class _ShapeUtils {
    /**
     * Calculate area of a ( 2D ) contour polygon.
     *
     * @param {Array<Vector2>} contour - An array of 2D points.
     * @return {number} The area.
     */
    static area(contour) {
      const n2 = contour.length;
      let a = 0;
      for (let p = n2 - 1, q = 0; q < n2; p = q++) {
        a += contour[p].x * contour[q].y - contour[q].x * contour[p].y;
      }
      return a * 0.5;
    }
    /**
     * Returns `true` if the given contour uses a clockwise winding order.
     *
     * @param {Array<Vector2>} pts - An array of 2D points defining a polygon.
     * @return {boolean} Whether the given contour uses a clockwise winding order or not.
     */
    static isClockWise(pts) {
      return _ShapeUtils.area(pts) < 0;
    }
    /**
     * Triangulates the given shape definition.
     *
     * @param {Array<Vector2>} contour - An array of 2D points defining the contour.
     * @param {Array<Array<Vector2>>} holes - An array that holds arrays of 2D points defining the holes.
     * @return {Array<Array<number>>} An array that holds for each face definition an array with three indices.
     */
    static triangulateShape(contour, holes) {
      const vertices = [];
      const holeIndices = [];
      const faces = [];
      removeDupEndPts(contour);
      addContour(vertices, contour);
      let holeIndex = contour.length;
      holes.forEach(removeDupEndPts);
      for (let i = 0; i < holes.length; i++) {
        holeIndices.push(holeIndex);
        holeIndex += holes[i].length;
        addContour(vertices, holes[i]);
      }
      const triangles = Earcut.triangulate(vertices, holeIndices);
      for (let i = 0; i < triangles.length; i += 3) {
        faces.push(triangles.slice(i, i + 3));
      }
      return faces;
    }
  };
  function removeDupEndPts(points) {
    const l = points.length;
    if (l > 2 && points[l - 1].equals(points[0])) {
      points.pop();
    }
  }
  function addContour(vertices, contour) {
    for (let i = 0; i < contour.length; i++) {
      vertices.push(contour[i].x);
      vertices.push(contour[i].y);
    }
  }
  function convertArray(array, type) {
    if (!array || array.constructor === type) return array;
    if (typeof type.BYTES_PER_ELEMENT === "number") {
      return new type(array);
    }
    return Array.prototype.slice.call(array);
  }
  function isTypedArray(object) {
    return ArrayBuffer.isView(object) && !(object instanceof DataView);
  }
  var Interpolant = class {
    /**
     * Constructs a new interpolant.
     *
     * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
     * @param {TypedArray} sampleValues - The sample values.
     * @param {number} sampleSize - The sample size
     * @param {TypedArray} [resultBuffer] - The result buffer.
     */
    constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
      this.parameterPositions = parameterPositions;
      this._cachedIndex = 0;
      this.resultBuffer = resultBuffer !== void 0 ? resultBuffer : new sampleValues.constructor(sampleSize);
      this.sampleValues = sampleValues;
      this.valueSize = sampleSize;
      this.settings = null;
      this.DefaultSettings_ = {};
    }
    /**
     * Evaluate the interpolant at position `t`.
     *
     * @param {number} t - The interpolation factor.
     * @return {TypedArray} The result buffer.
     */
    evaluate(t) {
      const pp = this.parameterPositions;
      let i1 = this._cachedIndex, t1 = pp[i1], t0 = pp[i1 - 1];
      validate_interval: {
        seek: {
          let right;
          linear_scan: {
            forward_scan: if (!(t < t1)) {
              for (let giveUpAt = i1 + 2; ; ) {
                if (t1 === void 0) {
                  if (t < t0) break forward_scan;
                  i1 = pp.length;
                  this._cachedIndex = i1;
                  return this.copySampleValue_(i1 - 1);
                }
                if (i1 === giveUpAt) break;
                t0 = t1;
                t1 = pp[++i1];
                if (t < t1) {
                  break seek;
                }
              }
              right = pp.length;
              break linear_scan;
            }
            if (!(t >= t0)) {
              const t1global = pp[1];
              if (t < t1global) {
                i1 = 2;
                t0 = t1global;
              }
              for (let giveUpAt = i1 - 2; ; ) {
                if (t0 === void 0) {
                  this._cachedIndex = 0;
                  return this.copySampleValue_(0);
                }
                if (i1 === giveUpAt) break;
                t1 = t0;
                t0 = pp[--i1 - 1];
                if (t >= t0) {
                  break seek;
                }
              }
              right = i1;
              i1 = 0;
              break linear_scan;
            }
            break validate_interval;
          }
          while (i1 < right) {
            const mid2 = i1 + right >>> 1;
            if (t < pp[mid2]) {
              right = mid2;
            } else {
              i1 = mid2 + 1;
            }
          }
          t1 = pp[i1];
          t0 = pp[i1 - 1];
          if (t0 === void 0) {
            this._cachedIndex = 0;
            return this.copySampleValue_(0);
          }
          if (t1 === void 0) {
            i1 = pp.length;
            this._cachedIndex = i1;
            return this.copySampleValue_(i1 - 1);
          }
        }
        this._cachedIndex = i1;
        this.intervalChanged_(i1, t0, t1);
      }
      return this.interpolate_(i1, t0, t, t1);
    }
    /**
     * Returns the interpolation settings.
     *
     * @return {Object} The interpolation settings.
     */
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    /**
     * Copies a sample value to the result buffer.
     *
     * @param {number} index - An index into the sample value buffer.
     * @return {TypedArray} The result buffer.
     */
    copySampleValue_(index) {
      const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset = index * stride;
      for (let i = 0; i !== stride; ++i) {
        result[i] = values[offset + i];
      }
      return result;
    }
    /**
     * Copies a sample value to the result buffer.
     *
     * @abstract
     * @param {number} i1 - An index into the sample value buffer.
     * @param {number} t0 - The previous interpolation factor.
     * @param {number} t - The current interpolation factor.
     * @param {number} t1 - The next interpolation factor.
     * @return {TypedArray} The result buffer.
     */
    interpolate_() {
      throw new Error("call to abstract method");
    }
    /**
     * Optional method that is executed when the interval has changed.
     *
     * @param {number} i1 - An index into the sample value buffer.
     * @param {number} t0 - The previous interpolation factor.
     * @param {number} t - The current interpolation factor.
     */
    intervalChanged_() {
    }
  };
  var CubicInterpolant = class extends Interpolant {
    /**
     * Constructs a new cubic interpolant.
     *
     * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
     * @param {TypedArray} sampleValues - The sample values.
     * @param {number} sampleSize - The sample size
     * @param {TypedArray} [resultBuffer] - The result buffer.
     */
    constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
      super(parameterPositions, sampleValues, sampleSize, resultBuffer);
      this._weightPrev = -0;
      this._offsetPrev = -0;
      this._weightNext = -0;
      this._offsetNext = -0;
      this.DefaultSettings_ = {
        endingStart: ZeroCurvatureEnding,
        endingEnd: ZeroCurvatureEnding
      };
    }
    intervalChanged_(i1, t0, t1) {
      const pp = this.parameterPositions;
      let iPrev = i1 - 2, iNext = i1 + 1, tPrev = pp[iPrev], tNext = pp[iNext];
      if (tPrev === void 0) {
        switch (this.getSettings_().endingStart) {
          case ZeroSlopeEnding:
            iPrev = i1;
            tPrev = 2 * t0 - t1;
            break;
          case WrapAroundEnding:
            iPrev = pp.length - 2;
            tPrev = t0 + pp[iPrev] - pp[iPrev + 1];
            break;
          default:
            iPrev = i1;
            tPrev = t1;
        }
      }
      if (tNext === void 0) {
        switch (this.getSettings_().endingEnd) {
          case ZeroSlopeEnding:
            iNext = i1;
            tNext = 2 * t1 - t0;
            break;
          case WrapAroundEnding:
            iNext = 1;
            tNext = t1 + pp[1] - pp[0];
            break;
          default:
            iNext = i1 - 1;
            tNext = t0;
        }
      }
      const halfDt = (t1 - t0) * 0.5, stride = this.valueSize;
      this._weightPrev = halfDt / (t0 - tPrev);
      this._weightNext = halfDt / (tNext - t1);
      this._offsetPrev = iPrev * stride;
      this._offsetNext = iNext * stride;
    }
    interpolate_(i1, t0, t, t1) {
      const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, o1 = i1 * stride, o0 = o1 - stride, oP = this._offsetPrev, oN = this._offsetNext, wP = this._weightPrev, wN = this._weightNext, p = (t - t0) / (t1 - t0), pp = p * p, ppp = pp * p;
      const sP = -wP * ppp + 2 * wP * pp - wP * p;
      const s0 = (1 + wP) * ppp + (-1.5 - 2 * wP) * pp + (-0.5 + wP) * p + 1;
      const s1 = (-1 - wN) * ppp + (1.5 + wN) * pp + 0.5 * p;
      const sN = wN * ppp - wN * pp;
      for (let i = 0; i !== stride; ++i) {
        result[i] = sP * values[oP + i] + s0 * values[o0 + i] + s1 * values[o1 + i] + sN * values[oN + i];
      }
      return result;
    }
  };
  var LinearInterpolant = class extends Interpolant {
    /**
     * Constructs a new linear interpolant.
     *
     * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
     * @param {TypedArray} sampleValues - The sample values.
     * @param {number} sampleSize - The sample size
     * @param {TypedArray} [resultBuffer] - The result buffer.
     */
    constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
      super(parameterPositions, sampleValues, sampleSize, resultBuffer);
    }
    interpolate_(i1, t0, t, t1) {
      const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset1 = i1 * stride, offset0 = offset1 - stride, weight1 = (t - t0) / (t1 - t0), weight0 = 1 - weight1;
      for (let i = 0; i !== stride; ++i) {
        result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
      }
      return result;
    }
  };
  var DiscreteInterpolant = class extends Interpolant {
    /**
     * Constructs a new discrete interpolant.
     *
     * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
     * @param {TypedArray} sampleValues - The sample values.
     * @param {number} sampleSize - The sample size
     * @param {TypedArray} [resultBuffer] - The result buffer.
     */
    constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
      super(parameterPositions, sampleValues, sampleSize, resultBuffer);
    }
    interpolate_(i1) {
      return this.copySampleValue_(i1 - 1);
    }
  };
  var KeyframeTrack = class {
    /**
     * Constructs a new keyframe track.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<number|string|boolean>} values - A list of keyframe values.
     * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
     */
    constructor(name, times, values, interpolation) {
      if (name === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (times === void 0 || times.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + name);
      this.name = name;
      this.times = convertArray(times, this.TimeBufferType);
      this.values = convertArray(values, this.ValueBufferType);
      this.setInterpolation(interpolation || this.DefaultInterpolation);
    }
    /**
     * Converts the keyframe track to JSON.
     *
     * @static
     * @param {KeyframeTrack} track - The keyframe track to serialize.
     * @return {Object} The serialized keyframe track as JSON.
     */
    static toJSON(track) {
      const trackType = track.constructor;
      let json;
      if (trackType.toJSON !== this.toJSON) {
        json = trackType.toJSON(track);
      } else {
        json = {
          "name": track.name,
          "times": convertArray(track.times, Array),
          "values": convertArray(track.values, Array)
        };
        const interpolation = track.getInterpolation();
        if (interpolation !== track.DefaultInterpolation) {
          json.interpolation = interpolation;
        }
      }
      json.type = track.ValueTypeName;
      return json;
    }
    /**
     * Factory method for creating a new discrete interpolant.
     *
     * @static
     * @param {TypedArray} [result] - The result buffer.
     * @return {DiscreteInterpolant} The new interpolant.
     */
    InterpolantFactoryMethodDiscrete(result) {
      return new DiscreteInterpolant(this.times, this.values, this.getValueSize(), result);
    }
    /**
     * Factory method for creating a new linear interpolant.
     *
     * @static
     * @param {TypedArray} [result] - The result buffer.
     * @return {LinearInterpolant} The new interpolant.
     */
    InterpolantFactoryMethodLinear(result) {
      return new LinearInterpolant(this.times, this.values, this.getValueSize(), result);
    }
    /**
     * Factory method for creating a new smooth interpolant.
     *
     * @static
     * @param {TypedArray} [result] - The result buffer.
     * @return {CubicInterpolant} The new interpolant.
     */
    InterpolantFactoryMethodSmooth(result) {
      return new CubicInterpolant(this.times, this.values, this.getValueSize(), result);
    }
    /**
     * Defines the interpolation factor method for this keyframe track.
     *
     * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} interpolation - The interpolation type.
     * @return {KeyframeTrack} A reference to this keyframe track.
     */
    setInterpolation(interpolation) {
      let factoryMethod;
      switch (interpolation) {
        case InterpolateDiscrete:
          factoryMethod = this.InterpolantFactoryMethodDiscrete;
          break;
        case InterpolateLinear:
          factoryMethod = this.InterpolantFactoryMethodLinear;
          break;
        case InterpolateSmooth:
          factoryMethod = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (factoryMethod === void 0) {
        const message = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0) {
          if (interpolation !== this.DefaultInterpolation) {
            this.setInterpolation(this.DefaultInterpolation);
          } else {
            throw new Error(message);
          }
        }
        console.warn("THREE.KeyframeTrack:", message);
        return this;
      }
      this.createInterpolant = factoryMethod;
      return this;
    }
    /**
     * Returns the current interpolation type.
     *
     * @return {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} The interpolation type.
     */
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return InterpolateDiscrete;
        case this.InterpolantFactoryMethodLinear:
          return InterpolateLinear;
        case this.InterpolantFactoryMethodSmooth:
          return InterpolateSmooth;
      }
    }
    /**
     * Returns the value size.
     *
     * @return {number} The value size.
     */
    getValueSize() {
      return this.values.length / this.times.length;
    }
    /**
     * Moves all keyframes either forward or backward in time.
     *
     * @param {number} timeOffset - The offset to move the time values.
     * @return {KeyframeTrack} A reference to this keyframe track.
     */
    shift(timeOffset) {
      if (timeOffset !== 0) {
        const times = this.times;
        for (let i = 0, n2 = times.length; i !== n2; ++i) {
          times[i] += timeOffset;
        }
      }
      return this;
    }
    /**
     * Scale all keyframe times by a factor (useful for frame - seconds conversions).
     *
     * @param {number} timeScale - The time scale.
     * @return {KeyframeTrack} A reference to this keyframe track.
     */
    scale(timeScale) {
      if (timeScale !== 1) {
        const times = this.times;
        for (let i = 0, n2 = times.length; i !== n2; ++i) {
          times[i] *= timeScale;
        }
      }
      return this;
    }
    /**
     * Removes keyframes before and after animation without changing any values within the defined time range.
     *
     * Note: The method does not shift around keys to the start of the track time, because for interpolated
     * keys this will change their values
     *
     * @param {number} startTime - The start time.
     * @param {number} endTime - The end time.
     * @return {KeyframeTrack} A reference to this keyframe track.
     */
    trim(startTime, endTime) {
      const times = this.times, nKeys = times.length;
      let from = 0, to = nKeys - 1;
      while (from !== nKeys && times[from] < startTime) {
        ++from;
      }
      while (to !== -1 && times[to] > endTime) {
        --to;
      }
      ++to;
      if (from !== 0 || to !== nKeys) {
        if (from >= to) {
          to = Math.max(to, 1);
          from = to - 1;
        }
        const stride = this.getValueSize();
        this.times = times.slice(from, to);
        this.values = this.values.slice(from * stride, to * stride);
      }
      return this;
    }
    /**
     * Performs minimal validation on the keyframe track. Returns `true` if the values
     * are valid.
     *
     * @return {boolean} Whether the keyframes are valid or not.
     */
    validate() {
      let valid = true;
      const valueSize = this.getValueSize();
      if (valueSize - Math.floor(valueSize) !== 0) {
        console.error("THREE.KeyframeTrack: Invalid value size in track.", this);
        valid = false;
      }
      const times = this.times, values = this.values, nKeys = times.length;
      if (nKeys === 0) {
        console.error("THREE.KeyframeTrack: Track is empty.", this);
        valid = false;
      }
      let prevTime = null;
      for (let i = 0; i !== nKeys; i++) {
        const currTime = times[i];
        if (typeof currTime === "number" && isNaN(currTime)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, i, currTime);
          valid = false;
          break;
        }
        if (prevTime !== null && prevTime > currTime) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, i, currTime, prevTime);
          valid = false;
          break;
        }
        prevTime = currTime;
      }
      if (values !== void 0) {
        if (isTypedArray(values)) {
          for (let i = 0, n2 = values.length; i !== n2; ++i) {
            const value = values[i];
            if (isNaN(value)) {
              console.error("THREE.KeyframeTrack: Value is not a valid number.", this, i, value);
              valid = false;
              break;
            }
          }
        }
      }
      return valid;
    }
    /**
     * Optimizes this keyframe track by removing equivalent sequential keys (which are
     * common in morph target sequences).
     *
     * @return {AnimationClip} A reference to this animation clip.
     */
    optimize() {
      const times = this.times.slice(), values = this.values.slice(), stride = this.getValueSize(), smoothInterpolation = this.getInterpolation() === InterpolateSmooth, lastIndex = times.length - 1;
      let writeIndex = 1;
      for (let i = 1; i < lastIndex; ++i) {
        let keep = false;
        const time = times[i];
        const timeNext = times[i + 1];
        if (time !== timeNext && (i !== 1 || time !== times[0])) {
          if (!smoothInterpolation) {
            const offset = i * stride, offsetP = offset - stride, offsetN = offset + stride;
            for (let j = 0; j !== stride; ++j) {
              const value = values[offset + j];
              if (value !== values[offsetP + j] || value !== values[offsetN + j]) {
                keep = true;
                break;
              }
            }
          } else {
            keep = true;
          }
        }
        if (keep) {
          if (i !== writeIndex) {
            times[writeIndex] = times[i];
            const readOffset = i * stride, writeOffset = writeIndex * stride;
            for (let j = 0; j !== stride; ++j) {
              values[writeOffset + j] = values[readOffset + j];
            }
          }
          ++writeIndex;
        }
      }
      if (lastIndex > 0) {
        times[writeIndex] = times[lastIndex];
        for (let readOffset = lastIndex * stride, writeOffset = writeIndex * stride, j = 0; j !== stride; ++j) {
          values[writeOffset + j] = values[readOffset + j];
        }
        ++writeIndex;
      }
      if (writeIndex !== times.length) {
        this.times = times.slice(0, writeIndex);
        this.values = values.slice(0, writeIndex * stride);
      } else {
        this.times = times;
        this.values = values;
      }
      return this;
    }
    /**
     * Returns a new keyframe track with copied values from this instance.
     *
     * @return {KeyframeTrack} A clone of this instance.
     */
    clone() {
      const times = this.times.slice();
      const values = this.values.slice();
      const TypedKeyframeTrack = this.constructor;
      const track = new TypedKeyframeTrack(this.name, times, values);
      track.createInterpolant = this.createInterpolant;
      return track;
    }
  };
  KeyframeTrack.prototype.ValueTypeName = "";
  KeyframeTrack.prototype.TimeBufferType = Float32Array;
  KeyframeTrack.prototype.ValueBufferType = Float32Array;
  KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
  var BooleanKeyframeTrack = class extends KeyframeTrack {
    /**
     * Constructs a new boolean keyframe track.
     *
     * This keyframe track type has no `interpolation` parameter because the
     * interpolation is always discrete.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<boolean>} values - A list of keyframe values.
     */
    constructor(name, times, values) {
      super(name, times, values);
    }
  };
  BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
  BooleanKeyframeTrack.prototype.ValueBufferType = Array;
  BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
  BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
  BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ColorKeyframeTrack = class extends KeyframeTrack {
    /**
     * Constructs a new color keyframe track.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<number>} values - A list of keyframe values.
     * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
     */
    constructor(name, times, values, interpolation) {
      super(name, times, values, interpolation);
    }
  };
  ColorKeyframeTrack.prototype.ValueTypeName = "color";
  var NumberKeyframeTrack = class extends KeyframeTrack {
    /**
     * Constructs a new number keyframe track.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<number>} values - A list of keyframe values.
     * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
     */
    constructor(name, times, values, interpolation) {
      super(name, times, values, interpolation);
    }
  };
  NumberKeyframeTrack.prototype.ValueTypeName = "number";
  var QuaternionLinearInterpolant = class extends Interpolant {
    /**
     * Constructs a new SLERP interpolant.
     *
     * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
     * @param {TypedArray} sampleValues - The sample values.
     * @param {number} sampleSize - The sample size
     * @param {TypedArray} [resultBuffer] - The result buffer.
     */
    constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
      super(parameterPositions, sampleValues, sampleSize, resultBuffer);
    }
    interpolate_(i1, t0, t, t1) {
      const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, alpha = (t - t0) / (t1 - t0);
      let offset = i1 * stride;
      for (let end = offset + stride; offset !== end; offset += 4) {
        Quaternion.slerpFlat(result, 0, values, offset - stride, values, offset, alpha);
      }
      return result;
    }
  };
  var QuaternionKeyframeTrack = class extends KeyframeTrack {
    /**
     * Constructs a new Quaternion keyframe track.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<number>} values - A list of keyframe values.
     * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
     */
    constructor(name, times, values, interpolation) {
      super(name, times, values, interpolation);
    }
    /**
     * Overwritten so the method returns Quaternion based interpolant.
     *
     * @static
     * @param {TypedArray} [result] - The result buffer.
     * @return {QuaternionLinearInterpolant} The new interpolant.
     */
    InterpolantFactoryMethodLinear(result) {
      return new QuaternionLinearInterpolant(this.times, this.values, this.getValueSize(), result);
    }
  };
  QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
  QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
  var StringKeyframeTrack = class extends KeyframeTrack {
    /**
     * Constructs a new string keyframe track.
     *
     * This keyframe track type has no `interpolation` parameter because the
     * interpolation is always discrete.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<string>} values - A list of keyframe values.
     */
    constructor(name, times, values) {
      super(name, times, values);
    }
  };
  StringKeyframeTrack.prototype.ValueTypeName = "string";
  StringKeyframeTrack.prototype.ValueBufferType = Array;
  StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
  StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
  StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
  var VectorKeyframeTrack = class extends KeyframeTrack {
    /**
     * Constructs a new vector keyframe track.
     *
     * @param {string} name - The keyframe track's name.
     * @param {Array<number>} times - A list of keyframe times.
     * @param {Array<number>} values - A list of keyframe values.
     * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
     */
    constructor(name, times, values, interpolation) {
      super(name, times, values, interpolation);
    }
  };
  VectorKeyframeTrack.prototype.ValueTypeName = "vector";
  var LoadingManager = class {
    /**
     * Constructs a new loading manager.
     *
     * @param {Function} [onLoad] - Executes when all items have been loaded.
     * @param {Function} [onProgress] - Executes when single items have been loaded.
     * @param {Function} [onError] - Executes when an error occurs.
     */
    constructor(onLoad, onProgress, onError) {
      const scope = this;
      let isLoading = false;
      let itemsLoaded = 0;
      let itemsTotal = 0;
      let urlModifier = void 0;
      const handlers = [];
      this.onStart = void 0;
      this.onLoad = onLoad;
      this.onProgress = onProgress;
      this.onError = onError;
      this.abortController = new AbortController();
      this.itemStart = function(url) {
        itemsTotal++;
        if (isLoading === false) {
          if (scope.onStart !== void 0) {
            scope.onStart(url, itemsLoaded, itemsTotal);
          }
        }
        isLoading = true;
      };
      this.itemEnd = function(url) {
        itemsLoaded++;
        if (scope.onProgress !== void 0) {
          scope.onProgress(url, itemsLoaded, itemsTotal);
        }
        if (itemsLoaded === itemsTotal) {
          isLoading = false;
          if (scope.onLoad !== void 0) {
            scope.onLoad();
          }
        }
      };
      this.itemError = function(url) {
        if (scope.onError !== void 0) {
          scope.onError(url);
        }
      };
      this.resolveURL = function(url) {
        if (urlModifier) {
          return urlModifier(url);
        }
        return url;
      };
      this.setURLModifier = function(transform) {
        urlModifier = transform;
        return this;
      };
      this.addHandler = function(regex, loader) {
        handlers.push(regex, loader);
        return this;
      };
      this.removeHandler = function(regex) {
        const index = handlers.indexOf(regex);
        if (index !== -1) {
          handlers.splice(index, 2);
        }
        return this;
      };
      this.getHandler = function(file) {
        for (let i = 0, l = handlers.length; i < l; i += 2) {
          const regex = handlers[i];
          const loader = handlers[i + 1];
          if (regex.global) regex.lastIndex = 0;
          if (regex.test(file)) {
            return loader;
          }
        }
        return null;
      };
      this.abort = function() {
        this.abortController.abort();
        this.abortController = new AbortController();
        return this;
      };
    }
  };
  var DefaultLoadingManager = /* @__PURE__ */ new LoadingManager();
  var Loader = class {
    /**
     * Constructs a new loader.
     *
     * @param {LoadingManager} [manager] - The loading manager.
     */
    constructor(manager) {
      this.manager = manager !== void 0 ? manager : DefaultLoadingManager;
      this.crossOrigin = "anonymous";
      this.withCredentials = false;
      this.path = "";
      this.resourcePath = "";
      this.requestHeader = {};
    }
    /**
     * This method needs to be implemented by all concrete loaders. It holds the
     * logic for loading assets from the backend.
     *
     * @abstract
     * @param {string} url - The path/URL of the file to be loaded.
     * @param {Function} onLoad - Executed when the loading process has been finished.
     * @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
     * @param {onErrorCallback} [onError] - Executed when errors occur.
     */
    load() {
    }
    /**
     * A async version of {@link Loader#load}.
     *
     * @param {string} url - The path/URL of the file to be loaded.
     * @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
     * @return {Promise} A Promise that resolves when the asset has been loaded.
     */
    loadAsync(url, onProgress) {
      const scope = this;
      return new Promise(function(resolve, reject) {
        scope.load(url, resolve, onProgress, reject);
      });
    }
    /**
     * This method needs to be implemented by all concrete loaders. It holds the
     * logic for parsing the asset into three.js entities.
     *
     * @abstract
     * @param {any} data - The data to parse.
     */
    parse() {
    }
    /**
     * Sets the `crossOrigin` String to implement CORS for loading the URL
     * from a different domain that allows CORS.
     *
     * @param {string} crossOrigin - The `crossOrigin` value.
     * @return {Loader} A reference to this instance.
     */
    setCrossOrigin(crossOrigin) {
      this.crossOrigin = crossOrigin;
      return this;
    }
    /**
     * Whether the XMLHttpRequest uses credentials such as cookies, authorization
     * headers or TLS client certificates, see [XMLHttpRequest.withCredentials]{@link https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/withCredentials}.
     *
     * Note: This setting has no effect if you are loading files locally or from the same domain.
     *
     * @param {boolean} value - The `withCredentials` value.
     * @return {Loader} A reference to this instance.
     */
    setWithCredentials(value) {
      this.withCredentials = value;
      return this;
    }
    /**
     * Sets the base path for the asset.
     *
     * @param {string} path - The base path.
     * @return {Loader} A reference to this instance.
     */
    setPath(path) {
      this.path = path;
      return this;
    }
    /**
     * Sets the base path for dependent resources like textures.
     *
     * @param {string} resourcePath - The resource path.
     * @return {Loader} A reference to this instance.
     */
    setResourcePath(resourcePath) {
      this.resourcePath = resourcePath;
      return this;
    }
    /**
     * Sets the given request header.
     *
     * @param {Object} requestHeader - A [request header]{@link https://developer.mozilla.org/en-US/docs/Glossary/Request_header}
     * for configuring the HTTP request.
     * @return {Loader} A reference to this instance.
     */
    setRequestHeader(requestHeader) {
      this.requestHeader = requestHeader;
      return this;
    }
    /**
     * This method can be implemented in loaders for aborting ongoing requests.
     *
     * @abstract
     * @return {Loader} A reference to this instance.
     */
    abort() {
      return this;
    }
  };
  Loader.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var _RESERVED_CHARS_RE = "\\[\\]\\.:\\/";
  var _reservedRe = new RegExp("[" + _RESERVED_CHARS_RE + "]", "g");
  var _wordChar = "[^" + _RESERVED_CHARS_RE + "]";
  var _wordCharOrDot = "[^" + _RESERVED_CHARS_RE.replace("\\.", "") + "]";
  var _directoryRe = /* @__PURE__ */ /((?:WC+[\/:])*)/.source.replace("WC", _wordChar);
  var _nodeRe = /* @__PURE__ */ /(WCOD+)?/.source.replace("WCOD", _wordCharOrDot);
  var _objectRe = /* @__PURE__ */ /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _wordChar);
  var _propertyRe = /* @__PURE__ */ /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _wordChar);
  var _trackRe = new RegExp(
    "^" + _directoryRe + _nodeRe + _objectRe + _propertyRe + "$"
  );
  var _supportedObjectNames = ["material", "materials", "bones", "map"];
  var Composite = class {
    constructor(targetGroup, path, optionalParsedPath) {
      const parsedPath = optionalParsedPath || PropertyBinding.parseTrackName(path);
      this._targetGroup = targetGroup;
      this._bindings = targetGroup.subscribe_(path, parsedPath);
    }
    getValue(array, offset) {
      this.bind();
      const firstValidIndex = this._targetGroup.nCachedObjects_, binding = this._bindings[firstValidIndex];
      if (binding !== void 0) binding.getValue(array, offset);
    }
    setValue(array, offset) {
      const bindings = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, n2 = bindings.length; i !== n2; ++i) {
        bindings[i].setValue(array, offset);
      }
    }
    bind() {
      const bindings = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, n2 = bindings.length; i !== n2; ++i) {
        bindings[i].bind();
      }
    }
    unbind() {
      const bindings = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, n2 = bindings.length; i !== n2; ++i) {
        bindings[i].unbind();
      }
    }
  };
  var PropertyBinding = class _PropertyBinding {
    /**
     * Constructs a new property binding.
     *
     * @param {Object} rootNode - The root node.
     * @param {string} path - The path.
     * @param {?Object} [parsedPath] - The parsed path.
     */
    constructor(rootNode, path, parsedPath) {
      this.path = path;
      this.parsedPath = parsedPath || _PropertyBinding.parseTrackName(path);
      this.node = _PropertyBinding.findNode(rootNode, this.parsedPath.nodeName);
      this.rootNode = rootNode;
      this.getValue = this._getValue_unbound;
      this.setValue = this._setValue_unbound;
    }
    /**
     * Factory method for creating a property binding from the given parameters.
     *
     * @static
     * @param {Object} root - The root node.
     * @param {string} path - The path.
     * @param {?Object} [parsedPath] - The parsed path.
     * @return {PropertyBinding|Composite} The created property binding or composite.
     */
    static create(root, path, parsedPath) {
      if (!(root && root.isAnimationObjectGroup)) {
        return new _PropertyBinding(root, path, parsedPath);
      } else {
        return new _PropertyBinding.Composite(root, path, parsedPath);
      }
    }
    /**
     * Replaces spaces with underscores and removes unsupported characters from
     * node names, to ensure compatibility with parseTrackName().
     *
     * @param {string} name - Node name to be sanitized.
     * @return {string} The sanitized node name.
     */
    static sanitizeNodeName(name) {
      return name.replace(/\s/g, "_").replace(_reservedRe, "");
    }
    /**
     * Parses the given track name (an object path to an animated property) and
     * returns an object with information about the path. Matches strings in the following forms:
     *
     * - nodeName.property
     * - nodeName.property[accessor]
     * - nodeName.material.property[accessor]
     * - uuid.property[accessor]
     * - uuid.objectName[objectIndex].propertyName[propertyIndex]
     * - parentName/nodeName.property
     * - parentName/parentName/nodeName.property[index]
     * - .bone[Armature.DEF_cog].position
     * - scene:helium_balloon_model:helium_balloon_model.position
     *
     * @static
     * @param {string} trackName - The track name to parse.
     * @return {Object} The parsed track name as an object.
     */
    static parseTrackName(trackName) {
      const matches = _trackRe.exec(trackName);
      if (matches === null) {
        throw new Error("PropertyBinding: Cannot parse trackName: " + trackName);
      }
      const results = {
        // directoryName: matches[ 1 ], // (tschw) currently unused
        nodeName: matches[2],
        objectName: matches[3],
        objectIndex: matches[4],
        propertyName: matches[5],
        // required
        propertyIndex: matches[6]
      };
      const lastDot = results.nodeName && results.nodeName.lastIndexOf(".");
      if (lastDot !== void 0 && lastDot !== -1) {
        const objectName = results.nodeName.substring(lastDot + 1);
        if (_supportedObjectNames.indexOf(objectName) !== -1) {
          results.nodeName = results.nodeName.substring(0, lastDot);
          results.objectName = objectName;
        }
      }
      if (results.propertyName === null || results.propertyName.length === 0) {
        throw new Error("PropertyBinding: can not parse propertyName from trackName: " + trackName);
      }
      return results;
    }
    /**
     * Searches for a node in the hierarchy of the given root object by the given
     * node name.
     *
     * @static
     * @param {Object} root - The root object.
     * @param {string|number} nodeName - The name of the node.
     * @return {?Object} The found node. Returns `null` if no object was found.
     */
    static findNode(root, nodeName) {
      if (nodeName === void 0 || nodeName === "" || nodeName === "." || nodeName === -1 || nodeName === root.name || nodeName === root.uuid) {
        return root;
      }
      if (root.skeleton) {
        const bone = root.skeleton.getBoneByName(nodeName);
        if (bone !== void 0) {
          return bone;
        }
      }
      if (root.children) {
        const searchNodeSubtree = function(children) {
          for (let i = 0; i < children.length; i++) {
            const childNode = children[i];
            if (childNode.name === nodeName || childNode.uuid === nodeName) {
              return childNode;
            }
            const result = searchNodeSubtree(childNode.children);
            if (result) return result;
          }
          return null;
        };
        const subTreeNode = searchNodeSubtree(root.children);
        if (subTreeNode) {
          return subTreeNode;
        }
      }
      return null;
    }
    // these are used to "bind" a nonexistent property
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    // Getters
    _getValue_direct(buffer, offset) {
      buffer[offset] = this.targetObject[this.propertyName];
    }
    _getValue_array(buffer, offset) {
      const source = this.resolvedProperty;
      for (let i = 0, n2 = source.length; i !== n2; ++i) {
        buffer[offset++] = source[i];
      }
    }
    _getValue_arrayElement(buffer, offset) {
      buffer[offset] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(buffer, offset) {
      this.resolvedProperty.toArray(buffer, offset);
    }
    // Direct
    _setValue_direct(buffer, offset) {
      this.targetObject[this.propertyName] = buffer[offset];
    }
    _setValue_direct_setNeedsUpdate(buffer, offset) {
      this.targetObject[this.propertyName] = buffer[offset];
      this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(buffer, offset) {
      this.targetObject[this.propertyName] = buffer[offset];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    // EntireArray
    _setValue_array(buffer, offset) {
      const dest = this.resolvedProperty;
      for (let i = 0, n2 = dest.length; i !== n2; ++i) {
        dest[i] = buffer[offset++];
      }
    }
    _setValue_array_setNeedsUpdate(buffer, offset) {
      const dest = this.resolvedProperty;
      for (let i = 0, n2 = dest.length; i !== n2; ++i) {
        dest[i] = buffer[offset++];
      }
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(buffer, offset) {
      const dest = this.resolvedProperty;
      for (let i = 0, n2 = dest.length; i !== n2; ++i) {
        dest[i] = buffer[offset++];
      }
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    // ArrayElement
    _setValue_arrayElement(buffer, offset) {
      this.resolvedProperty[this.propertyIndex] = buffer[offset];
    }
    _setValue_arrayElement_setNeedsUpdate(buffer, offset) {
      this.resolvedProperty[this.propertyIndex] = buffer[offset];
      this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(buffer, offset) {
      this.resolvedProperty[this.propertyIndex] = buffer[offset];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    // HasToFromArray
    _setValue_fromArray(buffer, offset) {
      this.resolvedProperty.fromArray(buffer, offset);
    }
    _setValue_fromArray_setNeedsUpdate(buffer, offset) {
      this.resolvedProperty.fromArray(buffer, offset);
      this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(buffer, offset) {
      this.resolvedProperty.fromArray(buffer, offset);
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(targetArray, offset) {
      this.bind();
      this.getValue(targetArray, offset);
    }
    _setValue_unbound(sourceArray, offset) {
      this.bind();
      this.setValue(sourceArray, offset);
    }
    /**
     * Creates a getter / setter pair for the property tracked by this binding.
     */
    bind() {
      let targetObject = this.node;
      const parsedPath = this.parsedPath;
      const objectName = parsedPath.objectName;
      const propertyName = parsedPath.propertyName;
      let propertyIndex = parsedPath.propertyIndex;
      if (!targetObject) {
        targetObject = _PropertyBinding.findNode(this.rootNode, parsedPath.nodeName);
        this.node = targetObject;
      }
      this.getValue = this._getValue_unavailable;
      this.setValue = this._setValue_unavailable;
      if (!targetObject) {
        console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (objectName) {
        let objectIndex = parsedPath.objectIndex;
        switch (objectName) {
          case "materials":
            if (!targetObject.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!targetObject.material.materials) {
              console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            targetObject = targetObject.material.materials;
            break;
          case "bones":
            if (!targetObject.skeleton) {
              console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            targetObject = targetObject.skeleton.bones;
            for (let i = 0; i < targetObject.length; i++) {
              if (targetObject[i].name === objectIndex) {
                objectIndex = i;
                break;
              }
            }
            break;
          case "map":
            if ("map" in targetObject) {
              targetObject = targetObject.map;
              break;
            }
            if (!targetObject.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!targetObject.material.map) {
              console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            targetObject = targetObject.material.map;
            break;
          default:
            if (targetObject[objectName] === void 0) {
              console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            targetObject = targetObject[objectName];
        }
        if (objectIndex !== void 0) {
          if (targetObject[objectIndex] === void 0) {
            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, targetObject);
            return;
          }
          targetObject = targetObject[objectIndex];
        }
      }
      const nodeProperty = targetObject[propertyName];
      if (nodeProperty === void 0) {
        const nodeName = parsedPath.nodeName;
        console.error("THREE.PropertyBinding: Trying to update property for track: " + nodeName + "." + propertyName + " but it wasn't found.", targetObject);
        return;
      }
      let versioning = this.Versioning.None;
      this.targetObject = targetObject;
      if (targetObject.isMaterial === true) {
        versioning = this.Versioning.NeedsUpdate;
      } else if (targetObject.isObject3D === true) {
        versioning = this.Versioning.MatrixWorldNeedsUpdate;
      }
      let bindingType = this.BindingType.Direct;
      if (propertyIndex !== void 0) {
        if (propertyName === "morphTargetInfluences") {
          if (!targetObject.geometry) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!targetObject.geometry.morphAttributes) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          if (targetObject.morphTargetDictionary[propertyIndex] !== void 0) {
            propertyIndex = targetObject.morphTargetDictionary[propertyIndex];
          }
        }
        bindingType = this.BindingType.ArrayElement;
        this.resolvedProperty = nodeProperty;
        this.propertyIndex = propertyIndex;
      } else if (nodeProperty.fromArray !== void 0 && nodeProperty.toArray !== void 0) {
        bindingType = this.BindingType.HasFromToArray;
        this.resolvedProperty = nodeProperty;
      } else if (Array.isArray(nodeProperty)) {
        bindingType = this.BindingType.EntireArray;
        this.resolvedProperty = nodeProperty;
      } else {
        this.propertyName = propertyName;
      }
      this.getValue = this.GetterByBindingType[bindingType];
      this.setValue = this.SetterByBindingTypeAndVersioning[bindingType][versioning];
    }
    /**
     * Unbinds the property.
     */
    unbind() {
      this.node = null;
      this.getValue = this._getValue_unbound;
      this.setValue = this._setValue_unbound;
    }
  };
  PropertyBinding.Composite = Composite;
  PropertyBinding.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3
  };
  PropertyBinding.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2
  };
  PropertyBinding.prototype.GetterByBindingType = [
    PropertyBinding.prototype._getValue_direct,
    PropertyBinding.prototype._getValue_array,
    PropertyBinding.prototype._getValue_arrayElement,
    PropertyBinding.prototype._getValue_toArray
  ];
  PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
    [
      // Direct
      PropertyBinding.prototype._setValue_direct,
      PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
      PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate
    ],
    [
      // EntireArray
      PropertyBinding.prototype._setValue_array,
      PropertyBinding.prototype._setValue_array_setNeedsUpdate,
      PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate
    ],
    [
      // ArrayElement
      PropertyBinding.prototype._setValue_arrayElement,
      PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
      PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
    ],
    [
      // HasToFromArray
      PropertyBinding.prototype._setValue_fromArray,
      PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
      PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
    ]
  ];
  var _controlInterpolantsResultBuffer = new Float32Array(1);
  if (typeof __THREE_DEVTOOLS__ !== "undefined") {
    __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
      revision: REVISION
    } }));
  }
  if (typeof window !== "undefined") {
    if (window.__THREE__) {
      console.warn("WARNING: Multiple instances of Three.js being imported.");
    } else {
      window.__THREE__ = REVISION;
    }
  }

  // node_modules/three/build/three.module.js
  var alphahash_fragment = "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif";
  var alphahash_pars_fragment = "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif";
  var alphamap_fragment = "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif";
  var alphamap_pars_fragment = "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif";
  var alphatest_fragment = "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif";
  var alphatest_pars_fragment = "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif";
  var aomap_fragment = "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif";
  var aomap_pars_fragment = "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif";
  var batching_pars_vertex = "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif";
  var batching_vertex = "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif";
  var begin_vertex = "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif";
  var beginnormal_vertex = "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif";
  var bsdfs = "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated";
  var iridescence_fragment = "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif";
  var bumpmap_pars_fragment = "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif";
  var clipping_planes_fragment = "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif";
  var clipping_planes_pars_fragment = "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif";
  var clipping_planes_pars_vertex = "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif";
  var clipping_planes_vertex = "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif";
  var color_fragment = "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif";
  var color_pars_fragment = "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif";
  var color_pars_vertex = "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif";
  var color_vertex = "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif";
  var common = "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated";
  var cube_uv_reflection_fragment = "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif";
  var defaultnormal_vertex = "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif";
  var displacementmap_pars_vertex = "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif";
  var displacementmap_vertex = "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif";
  var emissivemap_fragment = "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif";
  var emissivemap_pars_fragment = "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif";
  var colorspace_fragment = "gl_FragColor = linearToOutputTexel( gl_FragColor );";
  var colorspace_pars_fragment = "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}";
  var envmap_fragment = "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif";
  var envmap_common_pars_fragment = "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif";
  var envmap_pars_fragment = "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif";
  var envmap_pars_vertex = "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif";
  var envmap_vertex = "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif";
  var fog_vertex = "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif";
  var fog_pars_vertex = "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif";
  var fog_fragment = "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif";
  var fog_pars_fragment = "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif";
  var gradientmap_pars_fragment = "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}";
  var lightmap_pars_fragment = "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif";
  var lights_lambert_fragment = "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;";
  var lights_lambert_pars_fragment = "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert";
  var lights_pars_begin = "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif";
  var envmap_physical_pars_fragment = "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif";
  var lights_toon_fragment = "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;";
  var lights_toon_pars_fragment = "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon";
  var lights_phong_fragment = "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;";
  var lights_phong_pars_fragment = "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong";
  var lights_physical_fragment = "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif";
  var lights_physical_pars_fragment = "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n	return fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}";
  var lights_fragment_begin = "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif";
  var lights_fragment_maps = "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif";
  var lights_fragment_end = "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif";
  var logdepthbuf_fragment = "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif";
  var logdepthbuf_pars_fragment = "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif";
  var logdepthbuf_pars_vertex = "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif";
  var logdepthbuf_vertex = "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif";
  var map_fragment = "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif";
  var map_pars_fragment = "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif";
  var map_particle_fragment = "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif";
  var map_particle_pars_fragment = "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif";
  var metalnessmap_fragment = "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif";
  var metalnessmap_pars_fragment = "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif";
  var morphinstance_vertex = "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif";
  var morphcolor_vertex = "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif";
  var morphnormal_vertex = "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif";
  var morphtarget_pars_vertex = "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif";
  var morphtarget_vertex = "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif";
  var normal_fragment_begin = "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;";
  var normal_fragment_maps = "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif";
  var normal_pars_fragment = "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif";
  var normal_pars_vertex = "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif";
  var normal_vertex = "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif";
  var normalmap_pars_fragment = "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif";
  var clearcoat_normal_fragment_begin = "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif";
  var clearcoat_normal_fragment_maps = "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif";
  var clearcoat_pars_fragment = "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif";
  var iridescence_pars_fragment = "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif";
  var opaque_fragment = "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );";
  var packing = "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}";
  var premultiplied_alpha_fragment = "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif";
  var project_vertex = "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;";
  var dithering_fragment = "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif";
  var dithering_pars_fragment = "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif";
  var roughnessmap_fragment = "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif";
  var roughnessmap_pars_fragment = "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif";
  var shadowmap_pars_fragment = "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n			return step( depth, compare );\n		#else\n			return step( compare, depth );\n		#endif\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n			float hard_shadow = step( distribution.x, compare );\n		#else\n			float hard_shadow = step( compare, distribution.x );\n		#endif\n		if ( hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif";
  var shadowmap_pars_vertex = "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif";
  var shadowmap_vertex = "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif";
  var shadowmask_pars_fragment = "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}";
  var skinbase_vertex = "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif";
  var skinning_pars_vertex = "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif";
  var skinning_vertex = "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif";
  var skinnormal_vertex = "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif";
  var specularmap_fragment = "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif";
  var specularmap_pars_fragment = "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif";
  var tonemapping_fragment = "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif";
  var tonemapping_pars_fragment = "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }";
  var transmission_fragment = "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif";
  var transmission_pars_fragment = "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif";
  var uv_pars_fragment = "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif";
  var uv_pars_vertex = "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif";
  var uv_vertex = "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif";
  var worldpos_vertex = "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif";
  var vertex$h = "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}";
  var fragment$h = "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
  var vertex$g = "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}";
  var fragment$g = "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
  var vertex$f = "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}";
  var fragment$f = "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
  var vertex$e = "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}";
  var fragment$e = "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];\n	#else\n		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;\n	#endif\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}";
  var vertex$d = "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}";
  var fragment$d = "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}";
  var vertex$c = "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}";
  var fragment$c = "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
  var vertex$b = "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}";
  var fragment$b = "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}";
  var vertex$a = "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}";
  var fragment$a = "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
  var vertex$9 = "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
  var fragment$9 = "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
  var vertex$8 = "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}";
  var fragment$8 = "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
  var vertex$7 = "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}";
  var fragment$7 = "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}";
  var vertex$6 = "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
  var fragment$6 = "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
  var vertex$5 = "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}";
  var fragment$5 = "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
  var vertex$4 = "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
  var fragment$4 = "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
  var vertex$3 = "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}";
  var fragment$3 = "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}";
  var vertex$2 = "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
  var fragment$2 = "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}";
  var vertex$1 = "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}";
  var fragment$1 = "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}";
  var ShaderChunk = {
    alphahash_fragment,
    alphahash_pars_fragment,
    alphamap_fragment,
    alphamap_pars_fragment,
    alphatest_fragment,
    alphatest_pars_fragment,
    aomap_fragment,
    aomap_pars_fragment,
    batching_pars_vertex,
    batching_vertex,
    begin_vertex,
    beginnormal_vertex,
    bsdfs,
    iridescence_fragment,
    bumpmap_pars_fragment,
    clipping_planes_fragment,
    clipping_planes_pars_fragment,
    clipping_planes_pars_vertex,
    clipping_planes_vertex,
    color_fragment,
    color_pars_fragment,
    color_pars_vertex,
    color_vertex,
    common,
    cube_uv_reflection_fragment,
    defaultnormal_vertex,
    displacementmap_pars_vertex,
    displacementmap_vertex,
    emissivemap_fragment,
    emissivemap_pars_fragment,
    colorspace_fragment,
    colorspace_pars_fragment,
    envmap_fragment,
    envmap_common_pars_fragment,
    envmap_pars_fragment,
    envmap_pars_vertex,
    envmap_physical_pars_fragment,
    envmap_vertex,
    fog_vertex,
    fog_pars_vertex,
    fog_fragment,
    fog_pars_fragment,
    gradientmap_pars_fragment,
    lightmap_pars_fragment,
    lights_lambert_fragment,
    lights_lambert_pars_fragment,
    lights_pars_begin,
    lights_toon_fragment,
    lights_toon_pars_fragment,
    lights_phong_fragment,
    lights_phong_pars_fragment,
    lights_physical_fragment,
    lights_physical_pars_fragment,
    lights_fragment_begin,
    lights_fragment_maps,
    lights_fragment_end,
    logdepthbuf_fragment,
    logdepthbuf_pars_fragment,
    logdepthbuf_pars_vertex,
    logdepthbuf_vertex,
    map_fragment,
    map_pars_fragment,
    map_particle_fragment,
    map_particle_pars_fragment,
    metalnessmap_fragment,
    metalnessmap_pars_fragment,
    morphinstance_vertex,
    morphcolor_vertex,
    morphnormal_vertex,
    morphtarget_pars_vertex,
    morphtarget_vertex,
    normal_fragment_begin,
    normal_fragment_maps,
    normal_pars_fragment,
    normal_pars_vertex,
    normal_vertex,
    normalmap_pars_fragment,
    clearcoat_normal_fragment_begin,
    clearcoat_normal_fragment_maps,
    clearcoat_pars_fragment,
    iridescence_pars_fragment,
    opaque_fragment,
    packing,
    premultiplied_alpha_fragment,
    project_vertex,
    dithering_fragment,
    dithering_pars_fragment,
    roughnessmap_fragment,
    roughnessmap_pars_fragment,
    shadowmap_pars_fragment,
    shadowmap_pars_vertex,
    shadowmap_vertex,
    shadowmask_pars_fragment,
    skinbase_vertex,
    skinning_pars_vertex,
    skinning_vertex,
    skinnormal_vertex,
    specularmap_fragment,
    specularmap_pars_fragment,
    tonemapping_fragment,
    tonemapping_pars_fragment,
    transmission_fragment,
    transmission_pars_fragment,
    uv_pars_fragment,
    uv_pars_vertex,
    uv_vertex,
    worldpos_vertex,
    background_vert: vertex$h,
    background_frag: fragment$h,
    backgroundCube_vert: vertex$g,
    backgroundCube_frag: fragment$g,
    cube_vert: vertex$f,
    cube_frag: fragment$f,
    depth_vert: vertex$e,
    depth_frag: fragment$e,
    distanceRGBA_vert: vertex$d,
    distanceRGBA_frag: fragment$d,
    equirect_vert: vertex$c,
    equirect_frag: fragment$c,
    linedashed_vert: vertex$b,
    linedashed_frag: fragment$b,
    meshbasic_vert: vertex$a,
    meshbasic_frag: fragment$a,
    meshlambert_vert: vertex$9,
    meshlambert_frag: fragment$9,
    meshmatcap_vert: vertex$8,
    meshmatcap_frag: fragment$8,
    meshnormal_vert: vertex$7,
    meshnormal_frag: fragment$7,
    meshphong_vert: vertex$6,
    meshphong_frag: fragment$6,
    meshphysical_vert: vertex$5,
    meshphysical_frag: fragment$5,
    meshtoon_vert: vertex$4,
    meshtoon_frag: fragment$4,
    points_vert: vertex$3,
    points_frag: fragment$3,
    shadow_vert: vertex$2,
    shadow_frag: fragment$2,
    sprite_vert: vertex$1,
    sprite_frag: fragment$1
  };
  var UniformsLib = {
    common: {
      diffuse: { value: /* @__PURE__ */ new Color(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: /* @__PURE__ */ new Matrix3() },
      alphaMap: { value: null },
      alphaMapTransform: { value: /* @__PURE__ */ new Matrix3() },
      alphaTest: { value: 0 }
    },
    specularmap: {
      specularMap: { value: null },
      specularMapTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: /* @__PURE__ */ new Matrix3() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      // basic, lambert, phong
      ior: { value: 1.5 },
      // physical
      refractionRatio: { value: 0.98 }
      // basic, lambert, phong
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 },
      aoMapTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpMapTransform: { value: /* @__PURE__ */ new Matrix3() },
      bumpScale: { value: 1 }
    },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: /* @__PURE__ */ new Matrix3() },
      normalScale: { value: /* @__PURE__ */ new Vector2(1, 1) }
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: /* @__PURE__ */ new Matrix3() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 }
    },
    emissivemap: {
      emissiveMap: { value: null },
      emissiveMapTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    metalnessmap: {
      metalnessMap: { value: null },
      metalnessMapTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    roughnessmap: {
      roughnessMap: { value: null },
      roughnessMapTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    gradientmap: {
      gradientMap: { value: null }
    },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: /* @__PURE__ */ new Color(16777215) }
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: { value: [], properties: {
        direction: {},
        color: {}
      } },
      directionalLightShadows: { value: [], properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      } },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: { value: [], properties: {
        color: {},
        position: {},
        direction: {},
        distance: {},
        coneCos: {},
        penumbraCos: {},
        decay: {}
      } },
      spotLightShadows: { value: [], properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      } },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: {
        color: {},
        position: {},
        decay: {},
        distance: {}
      } },
      pointLightShadows: { value: [], properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
        shadowCameraNear: {},
        shadowCameraFar: {}
      } },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: {
        direction: {},
        skyColor: {},
        groundColor: {}
      } },
      // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
      rectAreaLights: { value: [], properties: {
        color: {},
        position: {},
        width: {},
        height: {}
      } },
      ltc_1: { value: null },
      ltc_2: { value: null }
    },
    points: {
      diffuse: { value: /* @__PURE__ */ new Color(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: /* @__PURE__ */ new Matrix3() },
      alphaTest: { value: 0 },
      uvTransform: { value: /* @__PURE__ */ new Matrix3() }
    },
    sprite: {
      diffuse: { value: /* @__PURE__ */ new Color(16777215) },
      opacity: { value: 1 },
      center: { value: /* @__PURE__ */ new Vector2(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: /* @__PURE__ */ new Matrix3() },
      alphaMap: { value: null },
      alphaMapTransform: { value: /* @__PURE__ */ new Matrix3() },
      alphaTest: { value: 0 }
    }
  };
  var ShaderLib = {
    basic: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.specularmap,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.fog
      ]),
      vertexShader: ShaderChunk.meshbasic_vert,
      fragmentShader: ShaderChunk.meshbasic_frag
    },
    lambert: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.specularmap,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.fog,
        UniformsLib.lights,
        {
          emissive: { value: /* @__PURE__ */ new Color(0) }
        }
      ]),
      vertexShader: ShaderChunk.meshlambert_vert,
      fragmentShader: ShaderChunk.meshlambert_frag
    },
    phong: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.specularmap,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.fog,
        UniformsLib.lights,
        {
          emissive: { value: /* @__PURE__ */ new Color(0) },
          specular: { value: /* @__PURE__ */ new Color(1118481) },
          shininess: { value: 30 }
        }
      ]),
      vertexShader: ShaderChunk.meshphong_vert,
      fragmentShader: ShaderChunk.meshphong_frag
    },
    standard: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.roughnessmap,
        UniformsLib.metalnessmap,
        UniformsLib.fog,
        UniformsLib.lights,
        {
          emissive: { value: /* @__PURE__ */ new Color(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 }
        }
      ]),
      vertexShader: ShaderChunk.meshphysical_vert,
      fragmentShader: ShaderChunk.meshphysical_frag
    },
    toon: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.gradientmap,
        UniformsLib.fog,
        UniformsLib.lights,
        {
          emissive: { value: /* @__PURE__ */ new Color(0) }
        }
      ]),
      vertexShader: ShaderChunk.meshtoon_vert,
      fragmentShader: ShaderChunk.meshtoon_frag
    },
    matcap: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.fog,
        {
          matcap: { value: null }
        }
      ]),
      vertexShader: ShaderChunk.meshmatcap_vert,
      fragmentShader: ShaderChunk.meshmatcap_frag
    },
    points: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.points,
        UniformsLib.fog
      ]),
      vertexShader: ShaderChunk.points_vert,
      fragmentShader: ShaderChunk.points_frag
    },
    dashed: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.fog,
        {
          scale: { value: 1 },
          dashSize: { value: 1 },
          totalSize: { value: 2 }
        }
      ]),
      vertexShader: ShaderChunk.linedashed_vert,
      fragmentShader: ShaderChunk.linedashed_frag
    },
    depth: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.displacementmap
      ]),
      vertexShader: ShaderChunk.depth_vert,
      fragmentShader: ShaderChunk.depth_frag
    },
    normal: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        {
          opacity: { value: 1 }
        }
      ]),
      vertexShader: ShaderChunk.meshnormal_vert,
      fragmentShader: ShaderChunk.meshnormal_frag
    },
    sprite: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.sprite,
        UniformsLib.fog
      ]),
      vertexShader: ShaderChunk.sprite_vert,
      fragmentShader: ShaderChunk.sprite_frag
    },
    background: {
      uniforms: {
        uvTransform: { value: /* @__PURE__ */ new Matrix3() },
        t2D: { value: null },
        backgroundIntensity: { value: 1 }
      },
      vertexShader: ShaderChunk.background_vert,
      fragmentShader: ShaderChunk.background_frag
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: /* @__PURE__ */ new Matrix3() }
      },
      vertexShader: ShaderChunk.backgroundCube_vert,
      fragmentShader: ShaderChunk.backgroundCube_frag
    },
    cube: {
      uniforms: {
        tCube: { value: null },
        tFlip: { value: -1 },
        opacity: { value: 1 }
      },
      vertexShader: ShaderChunk.cube_vert,
      fragmentShader: ShaderChunk.cube_frag
    },
    equirect: {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: ShaderChunk.equirect_vert,
      fragmentShader: ShaderChunk.equirect_frag
    },
    distanceRGBA: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.common,
        UniformsLib.displacementmap,
        {
          referencePosition: { value: /* @__PURE__ */ new Vector3() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 }
        }
      ]),
      vertexShader: ShaderChunk.distanceRGBA_vert,
      fragmentShader: ShaderChunk.distanceRGBA_frag
    },
    shadow: {
      uniforms: /* @__PURE__ */ mergeUniforms([
        UniformsLib.lights,
        UniformsLib.fog,
        {
          color: { value: /* @__PURE__ */ new Color(0) },
          opacity: { value: 1 }
        }
      ]),
      vertexShader: ShaderChunk.shadow_vert,
      fragmentShader: ShaderChunk.shadow_frag
    }
  };
  ShaderLib.physical = {
    uniforms: /* @__PURE__ */ mergeUniforms([
      ShaderLib.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        clearcoatNormalMap: { value: null },
        clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        clearcoatNormalScale: { value: /* @__PURE__ */ new Vector2(1, 1) },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        dispersion: { value: 0 },
        iridescence: { value: 0 },
        iridescenceMap: { value: null },
        iridescenceMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        iridescenceIOR: { value: 1.3 },
        iridescenceThicknessMinimum: { value: 100 },
        iridescenceThicknessMaximum: { value: 400 },
        iridescenceThicknessMap: { value: null },
        iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        sheen: { value: 0 },
        sheenColor: { value: /* @__PURE__ */ new Color(0) },
        sheenColorMap: { value: null },
        sheenColorMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        sheenRoughness: { value: 1 },
        sheenRoughnessMap: { value: null },
        sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        transmission: { value: 0 },
        transmissionMap: { value: null },
        transmissionMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        transmissionSamplerSize: { value: /* @__PURE__ */ new Vector2() },
        transmissionSamplerMap: { value: null },
        thickness: { value: 0 },
        thicknessMap: { value: null },
        thicknessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        attenuationDistance: { value: 0 },
        attenuationColor: { value: /* @__PURE__ */ new Color(0) },
        specularColor: { value: /* @__PURE__ */ new Color(1, 1, 1) },
        specularColorMap: { value: null },
        specularColorMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        specularIntensity: { value: 1 },
        specularIntensityMap: { value: null },
        specularIntensityMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        anisotropyVector: { value: /* @__PURE__ */ new Vector2() },
        anisotropyMap: { value: null },
        anisotropyMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      }
    ]),
    vertexShader: ShaderChunk.meshphysical_vert,
    fragmentShader: ShaderChunk.meshphysical_frag
  };
  var PHI = (1 + Math.sqrt(5)) / 2;
  var INV_PHI = 1 / PHI;
  var _axisDirections = [
    /* @__PURE__ */ new Vector3(-PHI, INV_PHI, 0),
    /* @__PURE__ */ new Vector3(PHI, INV_PHI, 0),
    /* @__PURE__ */ new Vector3(-INV_PHI, 0, PHI),
    /* @__PURE__ */ new Vector3(INV_PHI, 0, PHI),
    /* @__PURE__ */ new Vector3(0, PHI, -INV_PHI),
    /* @__PURE__ */ new Vector3(0, PHI, INV_PHI),
    /* @__PURE__ */ new Vector3(-1, 1, -1),
    /* @__PURE__ */ new Vector3(1, 1, -1),
    /* @__PURE__ */ new Vector3(-1, 1, 1),
    /* @__PURE__ */ new Vector3(1, 1, 1)
  ];
  var mat4array = new Float32Array(16);
  var mat3array = new Float32Array(9);
  var mat2array = new Float32Array(4);
  var reversedFuncs = {
    [NeverDepth]: AlwaysDepth,
    [LessDepth]: GreaterDepth,
    [EqualDepth]: NotEqualDepth,
    [LessEqualDepth]: GreaterEqualDepth,
    [AlwaysDepth]: NeverDepth,
    [GreaterDepth]: LessDepth,
    [NotEqualDepth]: EqualDepth,
    [GreaterEqualDepth]: LessEqualDepth
  };

  // src/config.js
  var PX = 0.2;
  var CH = 120;
  var BL = 240;
  var CHM = CH * PX;
  var BLM = BL * PX;
  var H = 2.7;
  var POOLB = 120;
  var POOLZ = POOLB * BLM;
  var HOTB = -120;
  var HOTZ = (HOTB + 1) * BLM;
  var HTALL = 1.15;
  var HOTH = H * HTALL;
  var ARCB = -190;
  var ARCZ = ARCB * BLM;
  var HILB = 200;
  var HILZ = HILB * BLM;

  // src/rng.js
  function hash(a, b, c, d) {
    let h = (a | 0) ^ 2654435769;
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h ^= Math.imul((b | 0) + 668265263, 3266489909);
    h = Math.imul(h ^ h >>> 13, 2654435761);
    h ^= Math.imul((c | 0) + 374761393, 2246822519);
    h = Math.imul(h ^ h >>> 15, 3266489917);
    h ^= Math.imul((d | 0) + 625341585, 668265263);
    h = Math.imul(h ^ h >>> 13, 374761393);
    return (h ^ h >>> 16) >>> 0;
  }
  function rand(a, b, c, d) {
    let s = hash(a, b, c, d);
    const f = function() {
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = (l) => l[Math.floor(f() * l.length)];
    f.chance = (p) => f() < p;
    return f;
  }

  // src/world/hotel.js
  var BAY = 24;
  var NB = 10;
  var WID = 13;
  var LOBH = 6.6;
  var CORR = [[54, 67], [174, 187]];
  var ROWS = [{ z0: 1, z1: 53, door: 53, n: 0, c: 0 }, { z0: 68, z1: 120, door: 67, n: 2, c: 0 }, { z0: 121, z1: 173, door: 173, n: 0, c: 1 }, { z0: 188, z1: 240, door: 187, n: 2, c: 1 }];
  var isHotel = (bz) => bz <= HOTB && bz >= ARCB;
  var U = (s, ...a) => hash(s, ...a) / 4294967296;
  var plans = /* @__PURE__ */ new Map();
  var conn = (seed, bx) => [building(seed, Math.floor((bx + 4) / PITCH))].some((s) => s.lx === bx || s.lx2 === bx) ? 2 : 1 + hash(seed, bx, 5051) % 8;
  var PITCH = 16;
  var FLOORS = 8;
  var FP = 6;
  var FM = FP * BL * PX;
  var sites = /* @__PURE__ */ new Map();
  function building(seed, i) {
    const k = seed + ":" + i;
    let s = sites.get(k);
    if (!s) {
      const r = rand(seed, i, 5049);
      s = { i, x0: i * PITCH, w: r.int(4, 6), d: r.int(2, 4) };
      s.lx = s.x0 + Math.floor(s.w / 2);
      s.lz = Math.floor(s.d / 2);
      s.lx2 = s.x0;
      s.lz2 = (s.lz + Math.floor(s.d / 2)) % s.d;
      s.dim = [0, 0, 0, 0, 0, 0, 0, 0].map((_, f) => f === 0 || f === 7 ? 0 : r() < 0.22 ? 1 : 0);
      s.gold = r.int(1, 5);
      sites.set(k, s);
      if (sites.size > 60) sites.delete(sites.keys().next().value);
    }
    return s;
  }
  function site(seed, bx, bz) {
    const f = Math.floor((HOTB - 1 - bz) / FP);
    if (f < 0 || f >= FLOORS) return null;
    const s = building(seed, Math.floor((bx + 4) / PITCH)), z1 = HOTB - 1 - f * FP, z0 = z1 - s.d + 1;
    return bx >= s.x0 && bx < s.x0 + s.w && bz >= z0 && bz <= z1 ? { ...s, f, z0, z1, li: bx === s.lx2 && bz === z0 + s.lz2 ? 1 : 0, lift: bx === s.lx && bz === z0 + s.lz || bx === s.lx2 && bz === z0 + s.lz2 } : null;
  }
  function wayToLift(S, bx, bz, c, x, z, hx, hz) {
    let b = null, bd = 1e9;
    for (const [X, Z2] of [[S.lx, S.z0 + S.lz], [S.lx2, S.z0 + S.lz2]]) {
      const d = Math.abs(X * BL + 60 - bx * BL - x) + Math.abs(Z2 * BL + 120 - bz * BL - z);
      if (d < bd) {
        bd = d;
        b = [X, Z2];
      }
    }
    const cx = c * BAY + 12, dx = b[0] - bx, dz = (b[1] - bz) * BL + 120 - z, side = (tx, tz) => {
      const k = tx * hx + tz * hz;
      return k > 0 ? 0 : k < 0 ? 1 : tx * hz - tz * hx > 0 ? 2 : 3;
    };
    if (hx) {
      if (dx) return side(Math.sign(dx), 0);
      const off = cx - x;
      return Math.abs(off) < 36 && off * hx > 0 ? side(0, Math.sign(dz)) : side(Math.sign(off), 0);
    }
    if (!dx) return Math.abs(dz) < 30 ? side(-1, 0) : side(0, Math.sign(dz));
    if (hz < 0 && z < 54 && bz === S.z0 || hz > 0 && z > 187 && bz === S.z1) return 1;
    return side(Math.sign(dx), 0);
  }
  function kindOf(seed, bx, bz) {
    const q = U(seed, bx, bz, 5052), s = site(seed, bx, bz);
    if (!s) return "none";
    if (s.lift) return s.f === 0 ? "lobby" : "rooms";
    return q < 0.22 ? "ball" : q < 0.46 ? "lounge" : "rooms";
  }
  function hotelPlan(seed, bx, bz) {
    const key = seed + ":" + bx + ":" + bz;
    let P = plans.get(key);
    if (P) return P;
    const r = rand(seed, bx, bz, 5053), kind = kindOf(seed, bx, bz), c = conn(seed, bx), S0 = site(seed, bx, bz);
    P = { bx, bz, kind, c, S: S0, rooms: [], keys: [], hall: null, exits: [], lifts: [], nums: S0 ? (S0.f + 1) * 1e3 + (bx - S0.x0 + (bz - S0.z0) * S0.w) * 40 : 0, lift: S0 && S0.lift, dim: S0 ? S0.dim[S0.f] : 0 };
    if (!S0) {
      P.none = 1;
      plans.set(key, P);
      return P;
    }
    P.west = bx === S0.x0;
    P.east = bx === S0.x0 + S0.w - 1;
    P.north = bz === S0.z0;
    P.south = bz === S0.z1;
    let s = -1, e = -1;
    if (kind === "lobby") {
      s = 2;
      e = 10;
    } else if (kind !== "rooms") {
      if (c >= 5) {
        s = c - 5;
        e = c;
      } else {
        s = c + 1;
        e = c + 6;
      }
      s = Math.max(0, s);
      e = Math.min(NB, e);
    }
    if (s >= 0) P.hall = { s, e, x0: s * BAY + 1, x1: e * BAY, z0: 68, z1: 173, kind };
    if (P.hall && kind !== "lobby") {
      P.hall.lock = kind === "ball" ? 1 : r() < 0.5 ? 1 : 0;
      P.hall.gate = s + 1 + Math.floor(r() * (e - s - 2));
      P.hall.side = r() < 0.5 ? 0 : 1;
      P.hall.num = kind === "ball" ? "ballroom" : "lounge";
    }
    let n2 = 0;
    const luxury = Math.floor(r() * 4), exitRow = r() < 0.55 || kind === "lobby" ? r() < 0.5 ? 0 : 3 : -1, exitBay = c >= 5 ? Math.floor(r() * (c - 1)) : c + 1 + Math.floor(r() * (8 - c));
    ROWS.forEach((w2, row) => {
      let skip = 0;
      for (let i = 0; i < NB; i++) {
        n2++;
        if (i === c || P.lift && i === 1 && (row === 1 || row === 2) || P.hall && (row === 1 || row === 2) && i >= s && i < e) continue;
        const num = P.nums + row * 10 + i + 1;
        if (skip > 0) {
          skip--;
          continue;
        }
        if (row === exitRow && i === exitBay) {
          P.exits.push({ row, i });
          continue;
        }
        const v = r(), next = i + 1 < NB && i + 1 !== c && !(P.lift && i + 1 === 1 && (row === 1 || row === 2)) && !(P.hall && (row === 1 || row === 2) && i + 1 >= s && i + 1 < e) && !(row === exitRow && i + 1 === exitBay), wide = next && row === luxury && !P.rooms.some((q2) => q2.wide);
        const q = { row, i, num, x0: i * BAY + 1, x1: (i + 1) * BAY, z0: w2.z0, z1: w2.z1, n: w2.n, seed: hash(seed, bx, bz, n2, 5054) };
        if (wide) {
          q.wide = 1;
          q.x1 = (i + 2) * BAY;
          q.lock = 1;
          skip = 1;
        } else if (v > 0.5) q.shut = 1;
        else if (v < 0.07) q.lock = 1;
        q.tone = Math.floor(r() * 4);
        {
          const v2 = r();
          q.was = v2 < (P.dim ? 0.18 : 0.62);
          q.lit = v2 < (P.dim ? 0.35 : 0.78);
          q.bed = !q.lit && U(q.seed, 3) < 0.75;
        }
        q.flip = r() < 0.5 ? 1 : 0;
        q.dx = i * BAY + 12.5;
        P.rooms.push(q);
        if (q.lock) P.keys.push(num);
      }
    });
    if (P.hall && P.hall.lock) P.keys.push(P.nums + 11 + P.hall.s);
    if (P.hall) P.hall.code = P.nums + 11 + P.hall.s;
    for (const q of P.rooms) {
      const I = inside(q), nz = q.n === 0 ? -1 : 1, zd = q.n === 0 ? q.z1 : q.z0, span = (a, b) => nz > 0 ? [zd + a, zd + b] : [zd - b, zd - a], [z0, z1] = span(0, I.B), [d0, d1] = span(6, 11);
      q.bath = { x0: q.x0 + I.bx0, x1: q.x0 + I.bx1, z0, z1, wx: q.flip ? q.x0 + I.bx0 - 1 : q.x0 + I.bx1, dz: (d0 + d1) / 2 };
    }
    for (const e2 of P.exits) {
      const w2 = ROWS[e2.row];
      e2.nz = w2.n === 0 ? -1 : 1;
      e2.zd = (w2.n === 0 ? w2.z1 : w2.z0) * PX;
      e2.x = (e2.i * BAY + 12.5) * PX;
      e2.z = e2.zd + e2.nz * 1.4;
    }
    if (P.hall && P.hall.gate != null) {
      P.hall.gx = (P.hall.gate * BAY + 12) * PX;
      P.hall.gz = ((P.hall.side ? 173 : 67) + 0.5) * PX;
    }
    plans.set(key, P);
    if (plans.size > 60) plans.delete(plans.keys().next().value);
    return P;
  }
  function inside(q) {
    const w2 = q.x1 - q.x0, B = 14;
    return { w: w2, d: 52, B, bx0: q.flip ? w2 - 8 : 0, bx1: q.flip ? w2 : 8 };
  }
  function columns(H2) {
    const o = [];
    if (H2.kind !== "lobby") return o;
    for (let i = H2.s + 1; i < H2.e; i++) for (const z of [84, 153]) o.push([i * BAY - 1, z, 4]);
    return o;
  }

  // src/gfx/materials.js
  var RING = 7;
  var U2 = {
    uLM: { value: null },
    uSM: { value: null },
    uSpan: { value: RING * CHM },
    uAir9: { value: new Vector4(0.2, 0.17, 0.1, 0.3) },
    uShine9: { value: 1 },
    uTime: { value: 0 },
    uFlick: { value: 1 },
    uOut: { value: new Vector4(0, 0, 1, 1) },
    uPow: { value: 1 },
    uLine: { value: 1 },
    uBase: { value: new Vector2() },
    uGrade: { value: new Vector4(1, 1, 1, 0) },
    // brightness, contrast, colour, grain
    uFog: { value: new Vector2(0.021, 1) },
    uFar: { value: new Vector2(48, 1) },
    uLn: { value: 0 },
    uLp: { value: [0, 1, 2, 3].map(() => new Vector4()) },
    uLd: { value: [0, 1, 2, 3].map(() => new Vector4()) },
    uLc: { value: [0, 1, 2, 3].map(() => new Vector4()) },
    uLb: { value: [0, 1, 2, 3].map(() => new Vector4()) },
    uLs: { value: null },
    uLa: { value: [0, 1, 2, 3].map(() => new Vector3(0, 1, 0.05)) },
    uMind: { value: 0 },
    uHall: { value: [new Vector4(), new Vector4()] },
    uLamp: { value: new Vector3(1, 0.955, 0.74) },
    uHaze: { value: new Vector3(0.15, 0.132, 0.052) },
    uEdge: { value: new Vector3(0.075, 0.066, 0.026) },
    uCast: { value: new Vector3(1.02, 1, 0.93) },
    uCeil: { value: H },
    uSoft: { value: 0 },
    uNeon: { value: 0 }
    // colour of the light, the haze, what is at the end of sight, the film, and how high the ceiling is: another level sets others
  };
  Object.assign(U2, { uDay: { value: new Vector4(1, 1, 0, 1) }, uSun: { value: new Vector3(0.3, 0.8, 0.5).normalize() }, uSunC: { value: new Vector3(1, 0.96, 0.86) }, uSkyA: { value: new Vector3(0.16, 0.36, 0.72) }, uSkyB: { value: new Vector3(0.62, 0.78, 0.92) } });
  U2.uGate = { value: new Vector4(1, 0, 0, 0) };
  U2.uOb = { value: new Vector4() };
  U2.uWarp = { value: new Matrix3() };
  U2.uMid = { value: new Vector4(0, 0, 0, 0) };
  U2.uFilm = { value: new Vector4(0, 1, 1, 0) };
  var head9 = new Vector3();
  var seen = Frustum.prototype.intersectsSphere;
  Frustum.prototype.intersectsSphere = function(s) {
    if (!U2.uWarp.bent) return seen.call(this, s);
    const r = s.radius;
    s.radius = r + 0.42 * s.center.distanceTo(head9.copy(U2.uMid.value));
    const o = seen.call(this, s);
    s.radius = r;
    return o;
  };
  U2.uHole = { value: [new Vector4(), new Vector4()] };
  var EACH = ["uLM", "uSM", "uSpan", "uAir9", "uOut", "uFog", "uLn", "uLamp", "uHaze", "uEdge", "uCast", "uCeil", "uSoft", "uNeon", "uFlick", "uHall", "uGate", "uOb", "uHole", "uDay"];
  var again = () => {
    const o = { ...U2 };
    for (const k of EACH) {
      const v = U2[k].value;
      o[k] = { value: Array.isArray(v) ? v.map((q) => q.clone()) : v && v.clone ? v.clone() : v };
    }
    return o;
  };
  var U22 = again();
  var U3 = again();
  var EYE = "uniform vec4 uGate; vec3 eyeAt() { vec3 c = cameraPosition; return vec3(uGate.x * c.x + uGate.y * c.z + uGate.z, c.y, uGate.x * c.z - uGate.y * c.x + uGate.w); }\n#define cameraPosition eyeAt()\n";
  var COMMON = EYE + /* glsl */
  `
uniform sampler2D uLM, uSM; uniform float uTime, uFlick, uMind; uniform vec4 uOut, uGrade; uniform vec2 uFog, uBase, uFar; uniform vec4 uAir9; uniform float uShine9; uniform int uLn; uniform vec4 uLp[4], uLd[4], uLc[4], uLb[4]; uniform vec3 uLa[4]; uniform sampler2D uLs; uniform vec3 uLamp, uHaze, uEdge, uCast; uniform float uCeil, uSoft, uNeon, uPow; uniform vec4 uFilm;
vec3 gTint = vec3(1.); uniform vec4 uDay; uniform vec3 uSun, uSunC, uSkyA, uSkyB;
vec3 skyOf(vec3 d) { float y = max(d.y, 0.), s = max(0., dot(d, uSun)); vec3 c = mix(uSkyB, uSkyA, pow(y, mix(.42, .55, smoothstep(.1, .5, uSun.y)))); c += uSunC * uDay.x * (pow(s, 5.) * .13 + pow(s, 40.) * .22) * mix(1., .5, y); return c; }
#define LAMP (uLamp * gTint)
#define CEIL uCeil
uniform float uSpan;          // how many metres the map of the light is wide: a built place has a larger one
#define SPAN uSpan
float gOut;
vec4 lightAt(vec2 p) { vec4 l = texture2D(uLM, (p + uBase) / SPAN); gOut = uPow * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(p, uOut.xy))); // uPow: 0 from midnight to six, when nothing in here has power
  if (uDay.z > .5) { gOut = 1.; float s = l.r * l.r * 2. * uDay.x, f = l.a * l.a * 2. * uDay.y; vec3 k = (mix(uSkyB, uSkyA, .5) * .55 + uSunC * .62) * s + vec3(1.05, .66, .33) * f + vec3(.0016, .0020, .0032); float m = max(k.r, max(k.g, k.b)); gTint = k / m; return vec4(m, 0., 0., 1.); }
  if (uNeon > .5) { // coloured light: the map holds red, green and blue
    vec3 k = l.rgb * l.rgb * 2. * gOut + vec3(.0062, .0048, .0100) * mix(.10, 1., uPow); float m = max(k.r, max(k.g, k.b)); gTint = k / m;
    #ifdef ARCM
    return vec4(m, 0., 0., 1.);
    #else
    vec3 a1 = texture2D(uLM, (p + vec2(.5, 0.) + uBase) / SPAN).rgb, a2 = texture2D(uLM, (p + vec2(0., .5) + uBase) / SPAN).rgb; vec3 l0 = l.rgb * l.rgb; vec2 d = vec2(dot(a1 * a1 - l0, vec3(2.)), dot(a2 * a2 - l0, vec3(2.))) / (m + .02); return vec4(m, clamp(d * 2.2, -.8, .8), 1.);
    #endif
  } float a = l.r * l.r * 2., f = l.a * l.a * 2. * uFlick; vec4 o = vec4(max(0., a + f - .012) * gOut + .012 * mix(.10, 1., uPow), (l.gb - .498) * 2., 1.);
  #ifndef POOLS
  // in the pools everything that is not tile (hands, things, people) gets the same soft light as the room: daylight from all sides, from the windows, and from the roof
  if (uSoft > .5) { float d = l.a * 10., up = texture2D(uSM, (p + vec2(4.45, 3.17) + uBase) / SPAN).g; o.x = gOut * (.46 + 1.05 * o.x / (1. + .35 * o.x) + step(.25, d) * exp(-d * .055) * .34 + smoothstep(.12, .95, up) * .42); o.yz *= .62; }
  #endif
  return o; }
vec2 lampAt(vec2 p) { return texture2D(uSM, (p + uBase) / SPAN).rg; }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 mirror(vec3 p, vec3 v, vec3 n, float rough) { vec3 r = reflect(v, n); if (r.y < .06) return vec3(0.); vec2 h = p.xz + r.xz * (CEIL - p.y) / r.y; if (uNeon > .5) { vec3 t = texture2D(uSM, (h + uBase) / SPAN).rgb; return t * t * 1.6 * gOut * smoothstep(9., 2., distance(h, p.xz)) * (1.2 - rough); } vec2 s = lampAt(h); float k = rough < .5 ? mix(s.r, s.g, rough * 2.) : s.g; return LAMP * k * gOut * smoothstep(9., 2., distance(h, p.xz)); }
// torches and glow sticks. A torch: a bright middle, the even disc of its mirror round that, and a wide faint ring of light that misses the mirror; or light to all sides. Walls throw shadows
vec3 torch(vec3 p, vec3 n) {
  vec3 o = vec3(0.); if (uLn < 1) return o;
  for (int i = 0; i < 4; i++) {
    if (i >= uLn) break; vec3 d = uLp[i].xyz - p; float l2 = dot(d, d), s = 1., k = uLd[i].w; bool beam = k > .5 && k < 1.5;
    if (uLb[i].w > .001) { vec3 b = uLb[i].xyz - p; float r2 = dot(b, b); if (r2 < 14.) o += uLc[i].rgb * vec3(1., .90, .66) * uLb[i].w * max(0., dot(n, b) * inversesqrt(r2 + .01) * .72 + .28) / (.55 + r2) * smoothstep(14., 3., r2); } // what the beam falls on sends some of it back into the room
    if (beam && l2 < 1.2) { float q = 1. - l2 / 1.2; o += uLc[i].rgb * uLp[i].w * q * q * (.12 + .07 * n.y); } // and some onto the hand that holds it
    if (l2 > 256.) continue; float l = sqrt(l2); d /= max(l, .001);
    if (beam) { float x = 1. - dot(-d, uLd[i].xyz); if (x > .29) continue; s = .52 * exp(-x * 150.) + .30 * smoothstep(.072, .014, x) + .050 * smoothstep(.29, .10, x); }
    else if (k > 1.5) { s = smoothstep(.15, .95, dot(-d, uLd[i].xyz)); s *= s; if (s < .0005) continue; }
    float h = length(p.xz - uLp[i].xz), a = clamp((fract(atan(-d.z, -d.x) * .1591549 - uLa[i].x + .5) - .5) * uLa[i].y + .5, .002, .998) * 256. - .5, f = fract(a), q = floor(a), sa = abs(dot(n.xz, d.xz)) / max(.001, length(d.xz)), e = h - .06 - h * .008 - min(.9, step(.3, dot(n.xz, n.xz)) * h * uLa[i].z * sqrt(max(0., 1. - sa * sa)) / max(.04, sa)); /* light that only skims a wall: more play, or the wall throws stripes on itself */
    float t0 = texture2D(uLs, vec2((q + .5) / 256., uLc[i].w)).r, t1 = texture2D(uLs, vec2((q + 1.5) / 256., uLc[i].w)).r, sh = mix(smoothstep(-.08, .02, t0 - e), smoothstep(-.08, .02, t1 - e), f);
    float w = max(0., dot(n, d)); o += uLc[i].rgb * (uLp[i].w * s * sh * (k > .5 ? (w * .94 + .06) * 13.5 / (1. + l2 * .55) * smoothstep(256., 120., l2) : (w * .75 + .25) * 1.6 / (.16 + l2 * 1.15) * smoothstep(9., 4., l)));
  } return o / (1. + .26 * max(o.r, max(o.g, o.b))); }                                            // an eye (and a tape) that is not blinded by it
// the filters in the settings. All of them are done here, while painting: a headset has no time for a second pass
vec3 film(vec3 c, vec3 p) {
  vec3 d = normalize(p - cameraPosition); d = vec3(uGate.x * d.x - uGate.y * d.z, d.y, uGate.x * d.z + uGate.y * d.x); float mid = dot(d, -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])), y = dot(c, vec3(.3, .59, .11)), T0 = uTime, m = uFilm.x; vec3 o = c;
  if (m < 1.5) { /* an old home video, seen again after years: warm light, tired colours, blacks that have gone soft and brown, everything bright glows a little, and the sun gets into the lens */
    o = mix(vec3(y), o, .80); o = mix(o * vec3(.92, 1.02, 1.10), o * vec3(1.17, 1.01, .78), smoothstep(.02, .55, y)); o = o * .84 + vec3(.052, .036, .027); float g = smoothstep(.30, 1.0, y); o += vec3(.34, .21, .10) * g * g; o += vec3(.030, .020, .010) * smoothstep(1., 18., length(p - cameraPosition));
    float a = T0 * .11; vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec2 q = vec2(dot(d, r), dot(d, u)); float leak = exp(-2.6 * length(q - vec2(-.95 + .10 * sin(a), .55 + .16 * sin(a * 1.7)))) * (.70 + .30 * sin(a * 2.3)); o += vec3(.46, .17, .045) * leak; o *= mix(vec3(.60, .47, .38), vec3(1.05), smoothstep(.52, .93, mid));
  } else if (m < 2.5) { /* a camcorder: cold, hard, the colour not quite where it belongs, a torn line that wanders up the picture */
    o = mix(vec3(y), o, 1.30); o = (o - .10) * 1.18 + .10; o *= vec3(.92, 1.0, 1.10); float e = asin(clamp(d.y, -1., 1.)), b = fract(T0 * .09) * 2.6 - 1.3, k = smoothstep(.055, .0, abs(e - b)); o += k * (hash12(vec2(floor(e * 260.), floor(T0 * 30.) + floor(d.x * 34.))) - .35) * .22; o += (hash12(vec2(floor(e * 300.), floor(T0 * 24.))) - .5) * .030; o = max(o, 0.) + vec3(.006, .008, .014); o *= mix(.70, 1., smoothstep(.55, .85, mid));
  } else if (m < 3.5) { /* a reel from an attic: brown, scratched, the lamp of the projector is not steady */
    float g = pow(max(y, 0.) * 1.18, .92); o = g * vec3(1.10, .90, .64) + vec3(.026, .018, .010); vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); float x = dot(d, r), n = floor(T0 * 11.), s = hash12(vec2(n, 3.)) * 1.4 - .7; o += step(hash12(vec2(n, 9.)), .22) * smoothstep(.0022, .0, abs(x - s - .004 * sin(d.y * 9.))) * .22; o *= mix(vec3(.22, .17, .12), vec3(1.), smoothstep(.55, .90, mid));
  } else if (m < 4.5) { float g = clamp((y - .13) * 1.45 + .115, 0., 2.); o = vec3(g) * mix(.55, 1.04, smoothstep(.50, .90, mid)); }
  else { /* a dream: pink and violet, no edges */ o = mix(vec3(y), o, .72); o = mix(o * vec3(.86, .82, 1.30) + vec3(.030, .016, .050), o * vec3(1.22, .92, 1.06), smoothstep(.03, .60, y)); float g = smoothstep(.22, .95, y); o += vec3(.30, .15, .26) * g * g; o = mix(o, vec3(.42, .27, .44), .30 * smoothstep(2., 24., length(p - cameraPosition))); o *= mix(vec3(.62, .50, .74), vec3(1.05), smoothstep(.52, .92, mid)); }
  return max(o, 0.) * uFilm.z; }
vec3 finish(vec3 c, float dist, vec3 p, float L) {
  if (dist < 55.) dist = length(p - cameraPosition);                                       // exact: between the corners of a big floor the given one is too large
  #ifndef POOLS
  if (uSoft > .5 && p.y < -.13) { float dp = -.13 - p.y, way = cameraPosition.y < -.13 ? dp * .6 + dist * .7 : dp * (1. + 1. / max(.30, abs(normalize(p - cameraPosition).y))); c = mix(c * exp(-way * vec3(.80, .125, .20)), vec3(.012, .150, .128) * L, 1. - exp(-way * .25)); }          // what is under water
  #endif
  if (uDay.z > .5) { float f = 1. - exp(-pow(dist * uFog.x * (1. + uMind * .9) * (1. + uFog.y * exp(-max(0., p.y) * .17)), 1.35)); vec3 d = normalize(p - cameraPosition); c = mix(c, skyOf(normalize(vec3(d.x, max(.012, d.y * .6), d.z))), f); c += c * smoothstep(.55, 1.8, dot(c, vec3(.3, .59, .11))) * uAir9.w * uShine9; }
  else { float f = 1. - exp(-pow(dist * uFog.x * uFar.y * (1. + uMind * .9), 1.7)); f = clamp(f * uFog.y, 0., 1.); float dk = mix(.006, 1., uPow); vec3 haze = uHaze * mix(.55, 1., gOut) * dk; c = mix(c, haze * (.35 + .65 * min(1., L * 1.4)), f); c = mix(c, uEdge * mix(.55, 1., gOut) * dk, smoothstep(uFar.x * .80, uFar.x * .985, dist));
  float g = min(L * L, 2.2) * gOut; c += uAir9.rgb * gTint * uShine9 * g * dist / (dist + 9.) * (1. - .8 * smoothstep(uFar.x * .5, uFar.x, dist)); c += c * smoothstep(.45, 1.7, dot(c, vec3(.3, .59, .11))) * uAir9.w * uShine9; }          // what is bright shines into the air before it, and into the lens
  c *= uGrade.x * 1.22; c = c * (1. + c * .09) / (1. + c * .55);                               // shoulder of old tape
  float y = dot(c, vec3(.3, .59, .11)); c = mix(vec3(y), c, 1.12 * uGrade.z * (1. - .55 * uMind)); c = mix(vec3(.18), c, uGrade.y); c = max(c, 0.); c.rgb = c * uCast + vec3(.0030, .0032, .0016) * mix(.25, 1., uDay.z > .5 ? 1. : uPow); if (uFilm.x > .5) c = film(c, p);
  return c; }
vec3 grain(vec3 c, vec2 fc) { return c + (hash12(fc + fract(uTime) * 61.) - .5) * uGrade.w * (1. - .62 * uNeon) * mix(.30, 1., uPow) * (.30 + .70 * smoothstep(0., .14, max(c.r, c.g))); }
`;
  var VERT = (
    /* glsl */
    `
varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; attribute float kind; varying float vK;
void main() { vL = position; vK = kind; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`
  );
  var HEADF = (
    /* glsl */
    `precision highp float; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK;` + COMMON
  );
  var mats = [];
  var CUT = /gl_Position = projectionMatrix \* (\w+);/;
  var vert = (s) => (s.includes("cameraPosition") ? EYE : "") + (CUT.test(s) ? "uniform vec4 uOb, uMid; uniform mat3 uWarp;\n" + s.replace(CUT, (a, v) => a + " if (uMid.w > .5) { mat3 V9 = mat3(viewMatrix); vec3 e9 = (viewMatrix * vec4(uMid.xyz, 1.)).xyz; gl_Position = projectionMatrix * vec4(e9 + V9 * (uWarp * ((" + v + ".xyz - e9) * V9)), 1.); } if (abs(uOb.x) + abs(uOb.y) > .5) { vec3 gn = mat3(viewMatrix) * vec3(uOb.x, 0., uOb.y); gl_Position.z = .9 * (dot(gn, " + v + ".xyz) - dot(gn, (viewMatrix * vec4(uOb.z, 1.2, uOb.w, 1.)).xyz)) - gl_Position.w; }") : s);
  function make(o) {
    const m2 = new ShaderMaterial({ vertexShader: vert(o.vs || VERT), fragmentShader: HEADF + o.fs, uniforms: { ...U2, ...o.u }, defines: { NORMALS: 1, ...o.fs.includes("const vec3 SUN = ") ? { POOLS: 1 } : {}, ...o.d }, ...o.m });
    mats.push(m2);
    return m2;
  }
  function lampGlow() {
    return make({
      vs: (
        /* glsl */
        `attribute vec4 at; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec3 vH; uniform float uPow, uShine9; uniform vec4 uOut;
void main() { vec4 c = modelViewMatrix * vec4(at.xyz, 1.); float d = length(c.xyz); vL = position; vN = vec3(0.); vK = 0.; vD = d; vP = (modelMatrix * vec4(at.xyz, 1.)).xyz; vec4 q = c; q.xyz *= 1. - min(.30, d * .1) / max(d, .01); q.xy += position.xz * at.w * (1. + d * .03); gl_Position = projectionMatrix * q; float k9 = uPow * uShine9 * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(vP.xz, uOut.xy))) * smoothstep(.5, 1.6, d) * (1. - smoothstep(24., 46., d)) * .42; vH = vec3(1., .70, .36) * k9; if (k9 < .004) gl_Position = vec4(0., 0., -9., 1.); }`
      ),
      fs: (
        /* glsl */
        `varying vec3 vH;
void main() { float a = max(0., 1. - length(vL.xz) * 2.); gl_FragColor = vec4(vH * a * a * (.55 + .45 * a), 1.); }`
      ),
      m: { transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }
    });
  }

  // src/gfx/hotelmat.js
  var HEAD2 = (2.1 * HTALL).toFixed(3);
  var TOP2 = HOTH.toFixed(3);
  var COMMON2 = (
    /* glsl */
    `uniform sampler2D tM, tD, tR;
const vec3 CREAM = vec3(.72, .60, .40), GILT = vec3(.62, .40, .13), SILK = vec3(.235, .013, .014), WOOD = vec3(.115, .048, .022);
float line(float d, float w) { return smoothstep(w, w * .35, abs(d)); }
// a moulding along the edge of a rectangle: d is how far inside; gives colour of the frame and a tilt
vec2 frame(vec2 p, vec2 h, out vec2 dir) { vec2 q = h - abs(p); float d = min(q.x, q.y); dir = q.x < q.y ? vec2(-sign(p.x), 0.) : vec2(0., -sign(p.y)); float t = d / .055; float on = step(0., d) * step(d, .055); float tilt = on * (t < .25 ? 1. : t < .5 ? -.35 : t < .75 ? .55 : -1.); return vec2(on, tilt); }
vec3 wood(vec2 u, float s) { vec3 a = texture2D(tM, u * vec2(.35, 3.1) + s).rgb, b = texture2D(tM, u * vec2(1.3, 11.) + s * 2.).rgb; return WOOD * (.55 + .9 * a.g) * (.8 + .45 * b.r) * (1. + .5 * sin(u.y * 60. + a.r * 14. + u.x * 2.) * .28); }
vec3 roomTone(float t) { return t < .5 ? vec3(.30, .085, .060) : (t < 1.5 ? vec3(.115, .165, .105) : (t < 2.5 ? vec3(.36, .27, .125) : vec3(.090, .125, .175))); }
vec3 roomGold(float t) { return t < .5 ? vec3(.44, .22, .11) : (t < 1.5 ? vec3(.27, .27, .13) : (t < 2.5 ? vec3(.50, .40, .22) : vec3(.24, .26, .25))); }
`
  );
  var END = (
    /* glsl */
    `
  float dirl = dot(N.xz, l.yz); float hi = smoothstep(3.0, 3.4, vP.y); L = mix(L, max(L, .50 * gOut), hi);
  float sh = L * (.62 + .55 * dirl + .30 * N.y + hi * .10); sh = max(sh, L * .20) * ao; vec3 V = normalize(vP - cameraPosition);
  vec3 c = col * LAMP * mix(vec3(1.), vec3(1.10, .88, .70), max(0., -n.y) + .35 * (1. - abs(n.y))) * sh * 1.50; float fr = pow(1. - abs(dot(V, N)), 4.);
  c = mix(c, c * .35 + col * LAMP * L * (.35 + 1.5 * pow(max(0., .5 + .5 * dot(reflect(V, N), normalize(vec3(l.y, .55, l.z)))), 6.)), metal); c += mirror(vP, V, N, rough) * (gloss * (.06 + .7 * fr)) * L; c += LAMP * L * fr * .05 * gloss; c += glow * uPow;
  c += (col + gloss * .04) * torch(vP, N); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`
  );
  function hotelTrim(t) {
    return make({
      vs: `varying vec3 vP, vL, vN; varying float vD, vK; attribute float kind; varying vec2 vUv; void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
      u: { tM: { value: t.macro }, tD: { value: t.ho_dam }, tR: { value: t.ho_orn_c }, tH: { value: t.ho_hall_c }, tB: { value: t.ho_lob_c }, tA: { value: t.ho_mar_c }, tF: { value: t.ho_room }, tC: { value: t.carpet_c }, tN: { value: t.ho_num } },
      fs: "varying vec2 vUv;" + COMMON2 + /* glsl */
      `uniform sampler2D tH, tB, tA, tF, tC, tN;
void main() {
  vec3 n = normalize(vN), N; if (!gl_FrontFacing) n = -n; N = n; vec4 l = lightAt(vP.xz + n.xz * .12); float L = l.x, rough = .7, gloss = .1, metal = 0., ao = 1.; vec3 col, glow = vec3(0.); float k = floor(vK + .001), tn = floor(fract(vK + .001) * 10. + .1); vec2 u = vUv; vec3 m = texture2D(tM, vP.xz * .083 + vP.y * .1).rgb, m2 = texture2D(tM, (abs(n.y) > .5 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * .6).rgb;
  if (k < .5) { col = CREAM * (.88 + .16 * m2.g); gloss = .22; }
  else if (k < 1.5) { col = GILT * (.75 + .5 * m2.g); metal = 1.; gloss = .7; rough = .3; }
  else if (k < 3.5) { // carpets: worn along the middle, where people walked
    vec3 V0 = normalize(vP - cameraPosition); if (k < 2.5) { col = texture2D(tH, u / .94).rgb; float w = smoothstep(.55, .9, m.g + .25 * m.b); col = mix(col, vec3(dot(col, vec3(.33))) * vec3(1.1, .85, .6), w * .35); } else { vec3 q = texture2D(tF, u / .9).rgb; vec3 A = tn < .5 ? vec3(.17, .030, .026) : (tn < 1.5 ? vec3(.045, .085, .055) : (tn < 2.5 ? vec3(.20, .11, .045) : vec3(.045, .06, .11))); col = A * (.45 + .95 * q.r); col = mix(col, roomGold(tn) * .85, q.g * .75); col = mix(col, vec3(.36, .27, .14), q.b * .6); }
    col *= .82 + .3 * m.g; col *= mix(vec3(1.), vec3(.55, .45, .34), smoothstep(.62, .9, m.b * .8 + m2.b * .35) * .7); rough = 1.; gloss = 0.; col *= 1. + .35 * pow(1. - abs(V0.y), 3.); }
  else if (k < 4.5) { vec2 g = u / .10; vec2 e = abs(fract(g) - .5); float dg = max(e.x + e.y, 0.); bool sq = mod(floor(g.x + .5) + floor(g.y + .5), 2.) > .5; vec2 q = abs(fract(g + .5) - .5); float blk = step(q.x + q.y, .20); float gr = smoothstep(.485, .5, max(e.x, e.y)) ; col = mix(vec3(.70, .68, .60), vec3(.03, .03, .03), blk); col = mix(col, vec3(.38, .34, .27), gr * (1. - blk)); col *= .85 + .25 * m2.g; gloss = .9; rough = .15; }
  else if (k < 5.5) { col = texture2D(tB, u / 1.5).rgb * (.84 + .28 * m.g); gloss = 0.; }
  else if (k < 6.5) { vec2 g = u / .075; float a = floor(g.x + g.y), b = floor(g.x - g.y); vec2 p = u * 1.; float cx = floor(p.x / .45), s = mod(cx, 2.) < .5 ? 1. : -1.; float v = p.y / .09 + s * (fract(p.x / .45)) * 5.; float id = floor(v); float h = hash12(vec2(id, cx)); vec2 wv = vec2(fract(p.x / .45) + h, fract(v)); col = mix(vec3(.30, .145, .055), vec3(.42, .23, .095), h) * (.72 + .5 * texture2D(tM, vec2(p.x * 2.2 + h, v * .23)).g); float e = min(min(fract(v), 1. - fract(v)) * .09, min(fract(p.x / .45), 1. - fract(p.x / .45)) * .45); col *= .55 + .45 * smoothstep(.0, .004, e); gloss = .9; rough = .22 + .3 * m.b; }
  else if (k < 7.5) { // the corridor ceiling: a star of shadows round each lamp
    vec2 c = vec2(mod(u.x, 4.8) - 2.5, u.y); float r = length(c), a = atan(c.y, c.x); float st = sin(a * 14.) * .5 + sin(a * 23. + 1.) * .3 + sin(a * 9. + 2.) * .4; vec2 d; vec2 f = frame(vec2(mod(u.x, 4.8) - 2.5, u.y), vec2(1.95, 1.02), d); col = CREAM * (.86 + .16 * m.g); N = normalize(n + vec3(d.x, 0., d.y) * f.y * .7); glow = LAMP * col * (.95 / (1. + r * r * 2.6)) * (.70 + .22 * st * smoothstep(.15, .6, r) * smoothstep(2.6, .8, r)) * gOut * smoothstep(.02, .3, l.x); col = mix(col, col * vec3(.72, .55, .34), smoothstep(.62, .85, m.b) * .6); }
  else if (k < 8.5) { col = wood(u, tn * .17 + .1) * (1. + tn * .25); gloss = .5; rough = .3; }
  else if (k < 9.5) { col = texture2D(tA, u * .42).rgb; gloss = 1.; rough = .12; }
  else if (k < 10.5) { col = texture2D(tR, vec2(u.x / 2.4, 1. - u.y * .25)).rgb; gloss = .1; }
  else if (k < 11.5) { float on = gOut * smoothstep(.02, .10, l.x); vec3 V = normalize(vP - cameraPosition); float f = abs(dot(V, n)); col = vec3(.80, .66, .42); glow = vec3(1.5, 1.12, .58) * (.55 + .75 * f) * mix(.03, 1., on); }
  else if (k < 12.5) { col = vec3(.52, .33, .12) * (.7 + .5 * m2.g); metal = 1.; gloss = 1.; rough = .2; }
  else if (k < 13.5) { col = texture2D(tC, u).rgb; gloss = 0.; }
  else if (k < 14.5) { vec2 g = u / .6; vec2 e = (.5 - abs(fract(g) - .5)) * .6; float h = mod(floor(g.x) + floor(g.y), 2.); col = mix(vec3(.60, .50, .34), texture2D(tA, u * .5).rgb * .8, h) * (.82 + .3 * m2.g); col *= 1. - .5 * smoothstep(.004, .001, min(e.x, e.y)); gloss = 1.1; rough = .10; }
  else if (k < 15.5) { vec3 q = texture2D(tF, vec2(u.x, u.y) / .5).rgb; col = mix(vec3(.24, .030, .022) * (.6 + .7 * q.r), vec3(.55, .40, .18), max(q.g * .8, q.b * .7)); float e = min(u.y, .5 - u.y); col = mix(col, vec3(.05, .055, .025), smoothstep(.035, .028, e)); }
  else if (k < 16.5) { float d = texture2D(tN, vec2(u.x, .5 + u.y * .5)).r; col = mix(vec3(.48, .31, .11), vec3(.03, .02, .01), smoothstep(.35, .65, d)); metal = 1. - smoothstep(.35, .65, d); gloss = .8; rough = .3; }
  else if (k < 17.5) { vec3 dm = texture2D(tD, vP.xz / 2.4).rgb; col = vec3(.52, .30, .075) * (.75 + .5 * m.g) * (.85 + .3 * dm.b); col = mix(col, vec3(.30, .16, .05), dm.g * .35); }
  else if (k < 18.5) { float r = length(u); col = CREAM * (.88 + .16 * m.g); float ro = smoothstep(.42, .40, r) * (.5 + .5 * sin(atan(u.y, u.x) * 12.)); N = normalize(n + vec3(u.x, 0., u.y) * (sin(r * 60.) * .8 * smoothstep(.46, .40, r))); col = mix(col, col * vec3(.7, .56, .36), smoothstep(.6, .85, m.b) * .7); }
  else if (k < 19.5) { col = texture2D(tR, vec2(u.x / 4.8, 1. - (.4375 + u.y * .25))).rgb * .92; }
  else if (k < 20.5) { float d = smoothstep(.35, .6, texture2D(tN, vec2(u.x, .5 + u.y * .5)).r); col = vec3(.10, .008, .006); glow = mix(vec3(.10, .002, .0), vec3(2.2, .14, .05), d) * gOut; }
  else if (k < 21.5) { col = vec3(.030, .026, .022) * (.7 + .7 * m2.g); gloss = .5; rough = .4; }
  else if (k < 22.5) { col = vec3(.74, .66, .48); }
  else if (k < 23.5) { col = texture2D(tR, vec2(u.x / 1.2, 1. - (.25 + u.y * .125))).rgb; gloss = .25; }
  else if (k < 24.5) { col = texture2D(tR, vec2(u.x / .8, 1. - (.375 + u.y * .0625))).rgb; metal = .5; gloss = .5; }
  else if (k > 25.5) { float d = smoothstep(.30, .62, texture2D(tN, vec2(u.x, u.y * .5)).r); col = vec3(.02, .018, .014); glow = mix(vec3(.012, .008, .002), vec3(1.9, 1.32, .52), d) * max(gOut, .30); gloss = .3; }
  else { col = vec3(.24, .018, .016) * (.6 + .6 * texture2D(tD, u / 1.15).b); gloss = .3; float w = sin(u.x * 42. + sin(u.y * 1.4) * .8); N = normalize(n + vec3(n.z, 0., -n.x) * w * .7); ao *= .55 + .45 * (w * .5 + .5); }  // velvet, hanging in folds
` + END,
      m: { side: DoubleSide }
    });
  }

  // src/world/parts.js
  var w = null;
  var dead = false;
  var n = 0;
  var wait = /* @__PURE__ */ new Map();
  function ask(kind, seed, x, z, f) {
    if (dead) return false;
    if (!w) {
      try {
        w = new Worker("halls.js");
        w.onmessage = (e) => {
          const d = e.data, f2 = wait.get(d.id);
          wait.delete(d.id);
          if (d.err) console.warn("halls", d.err);
          if (f2) f2(d.err ? null : d);
        };
        w.onerror = () => {
          dead = true;
          for (const f2 of wait.values()) f2(null);
          wait.clear();
        };
      } catch (e) {
        dead = true;
        return false;
      }
    }
    wait.set(++n, f);
    w.postMessage({ id: n, kind, seed, x, z });
    return true;
  }
  var Crew = class {
    constructor(kind) {
      this.kind = kind;
      this.pend = /* @__PURE__ */ new Map();
      this.got = [];
    }
    get left() {
      return this.pend.size + this.got.length;
    }
    has(k) {
      return this.pend.has(k) || this.got.some((q) => q[0] === k);
    }
    keep(want) {
      for (const k of [...this.pend.keys()]) if (!want.has(k)) this.pend.delete(k);
      this.got = this.got.filter((q) => want.has(q[0]));
    }
    // todo: [[name, [x, z]], …]; false if it has to be done here
    send(seed, todo) {
      for (const [k, at] of todo) {
        if (!ask(this.kind, seed, at[0], at[1], (d) => {
          if (this.pend.get(k) !== at) return;
          this.pend.delete(k);
          this.got.push([k, at, d]);
        })) return false;
        this.pend.set(k, at);
      }
      return true;
    }
    // everything that is still on its way, to be made at once
    take() {
      const L = [...this.pend];
      this.pend.clear();
      return L;
    }
  };
  function mesh(o, mats2) {
    const g = new BufferGeometry();
    for (const a of o.at) g.setAttribute(a.k, a.by ? new InterleavedBufferAttribute(new InterleavedBuffer(a.a, a.by), a.s, a.o, a.n) : new BufferAttribute(a.a, a.s, a.n));
    if (o.ix) g.setIndex(new BufferAttribute(o.ix, 1));
    g.boundingSphere = new Sphere(new Vector3(o.b[0], o.b[1], o.b[2]), o.b[3]);
    const m2 = new Mesh(g, mats2[o.m]);
    m2.position.set(...o.p);
    m2.renderOrder = o.r;
    return m2;
  }
  function grid(g, name, L, reach) {
    let m2 = g[name];
    if (!m2) {
      m2 = g[name] = /* @__PURE__ */ new Map();
      for (const b of L) {
        const [x, z, rx, rz] = reach(b);
        for (let i = Math.floor((x - rx) / 2); i <= Math.floor((x + rx) / 2); i++) for (let j = Math.floor((z - rz) / 2); j <= Math.floor((z + rz) / 2); j++) {
          const k = i * 1048576 + j;
          let q = m2.get(k);
          if (!q) m2.set(k, q = []);
          q.push(b);
        }
      }
    }
    return m2;
  }
  var NIL = [];
  var inGrid = (m2, x, z) => m2.get(Math.floor(x / 2) * 1048576 + Math.floor(z / 2)) || NIL;

  // src/world/hotelview.js
  var TOP = HOTH;
  var HD = 2.1 * HTALL;
  var W = BAY * PX;
  var Geo = class {
    constructor() {
      this.glow = [];
      this.p = [];
      this.n = [];
      this.k = [];
      this.u = [];
      this.i = [];
    }
    v(x, y, z, nx, ny, nz, u, v, k) {
      this.p.push(x, y, z);
      this.n.push(nx, ny, nz);
      this.u.push(u, v);
      this.k.push(k);
      return this.p.length / 3 - 1;
    }
    tri(a, b, c, d) {
      this.i.push(a, b, c);
      if (d != null) this.i.push(a, c, d);
    }
    quad(a, b, c, d, k, ua, ub, uc, ud) {
      const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n2 = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n2) || 1, N = n2.map((q) => q / l), P = (p, u) => this.v(...p, ...N, ...u || (Math.abs(N[1]) > 0.6 ? [p[0], p[2]] : Math.abs(N[0]) > Math.abs(N[2]) ? [p[2], p[1]] : [p[0], p[1]]), k);
      this.tri(P(a, ua), P(b, ub), P(c, uc), P(d, ud));
    }
    floor(x0, z0, x1, z1, y, k, u = (p) => [p[0], p[2]]) {
      const P = [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]];
      this.quad(...P, k, ...P.map(u));
    }
    ceil(x0, z0, x1, z1, y, k, u = (p) => [p[0], p[2]]) {
      const P = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
      this.quad(...P, k, ...P.map(u));
    }
    box(x0, y0, z0, x1, y1, z1, k, no = "") {
      const q = (f, ...a) => {
        if (!no.includes(f)) this.quad(...a, k);
      };
      q("t", [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
      q("b", [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
      q("s", [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
      q("n", [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
      q("e", [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
      q("w", [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    }
    // a moulding: the profile [how far out, height] drawn along a wall from a to b (metres along it); n: the way the wall looks; m0, m1: how the ends are cut (-1 inside corner, 1 outside corner)
    run(n2, w2, a, b, P, k, m0 = 0, m1 = 0) {
      const ax = n2 % 2, s = n2 === 0 || n2 === 1 ? 1 : -1, pt = (t, o, y, m2) => {
        const q = t + m2 * o;
        return ax ? [w2 + s * o, y, q] : [q, y, w2 + s * o];
      };
      let u = 0;
      for (let i = 0; i + 1 < P.length; i++) {
        const [o0, y0] = P[i], [o1, y1] = P[i + 1], l = Math.hypot(o1 - o0, y1 - y0);
        if (l < 1e-5) continue;
        const A = pt(a, o0, y0, -m0), B = pt(b, o0, y0, m1), C = pt(b, o1, y1, m1), D = pt(a, o1, y1, -m0);
        const no = (y1 - y0) / l, ny = -(o1 - o0) / l, N = ax ? [s * no, ny, 0] : [0, ny, s * no], K2 = Array.isArray(k) ? k[i] : k;
        const I = [A, B, C, D].map((p, j) => this.v(...p, ...N, j === 0 || j === 3 ? a : b, j < 2 ? u : u + l, K2));
        u += l;
        const cc = ax === 0 === s > 0;
        cc ? this.tri(I[0], I[1], I[2], I[3]) : this.tri(I[1], I[0], I[3], I[2]);
      }
    }
    // turned: profile [radius, height] round an upright axis
    turn(x, y, z, P, k, n2 = 12, u) {
      const r0 = this.p.length / 3;
      for (let i = 0; i < P.length; i++) {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nr = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
        for (let j = 0; j <= n2; j++) {
          const t = j / n2 * 6.28319, c = Math.cos(t), s = Math.sin(t);
          this.v(x + c * P[i][0], y + P[i][1], z + s * P[i][0], c * nr, ny, s * nr, u ? j / n2 * u : j / n2, P[i][1], Array.isArray(k) ? k[i] : k);
        }
      }
      for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n2; j++) {
        const a = r0 + i * (n2 + 1) + j, b = a + 1, c = b + n2 + 1, d = a + n2 + 1;
        this.tri(a, d, c, b);
      }
    }
    // a rod through points
    rod(P, r, k, n2 = 6) {
      const r0 = this.p.length / 3;
      let up = null;
      P.forEach((p, i) => {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t) || 1, d = t.map((q2) => q2 / l);
        if (!up) up = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
        const q = up[0] * d[0] + up[1] * d[1] + up[2] * d[2];
        let s = [up[0] - d[0] * q, up[1] - d[1] * q, up[2] - d[2] * q];
        const sl = Math.hypot(...s) || 1;
        s = s.map((v) => v / sl);
        up = s;
        const e = [d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]], R = Array.isArray(r) ? r[i] : r;
        for (let j = 0; j <= n2; j++) {
          const a2 = j / n2 * 6.28319, c = Math.cos(a2), f = Math.sin(a2), N = [0, 1, 2].map((h) => s[h] * c + e[h] * f);
          this.v(p[0] + N[0] * R, p[1] + N[1] * R, p[2] + N[2] * R, ...N, i, j / n2, k);
        }
      });
      for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n2; j++) {
        const a = r0 + i * (n2 + 1) + j, b = a + 1, c = b + n2 + 1, d = a + n2 + 1;
        this.tri(a, b, c, d);
      }
    }
    done() {
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(this.p, 3));
      const N = new Int8Array(this.p.length / 3 * 4);
      for (let i = 0; i < this.p.length / 3; i++) for (let j = 0; j < 3; j++) N[i * 4 + j] = Math.round(this.n[i * 3 + j] * 127);
      g.setAttribute("normal", new InterleavedBufferAttribute(new InterleavedBuffer(N, 4), 3, 0, true));
      g.setAttribute("uv", new Float32BufferAttribute(this.u, 2));
      g.setAttribute("kind", new Float32BufferAttribute(this.k, 1));
      g.setIndex(this.i);
      g.computeBoundingSphere();
      return g;
    }
  };
  var arc = (cx, cy, r, a0, a1, n2) => [...Array(n2 + 1)].map((_, i) => {
    const a = (a0 + (a1 - a0) * i / n2) * Math.PI / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  var CROWN = [[4e-3, TOP - 0.2], [0.012, TOP - 0.2], [0.02, TOP - 0.186], [0.012, TOP - 0.172], [0.016, TOP - 0.165], ...arc(0.095, TOP - 0.165, 0.078, 180, 98, 4), [0.095, TOP - 0.08], [0.104, TOP - 0.07], ...arc(0.104, TOP - 0.04, 0.03, -90, 0, 3), [0.14, TOP - 0.03], [0.14, TOP - 2e-3]];
  var CROWN2 = [[3e-3, TOP - 0.11], [0.01, TOP - 0.11], ...arc(0.06, TOP - 0.1, 0.05, 180, 100, 3), [0.066, TOP - 0.04], [0.074, TOP - 0.034], [0.074, TOP - 2e-3]];
  var BASE = [[0.026, 0], [0.026, 0.135], [0.02, 0.15], [0.012, 0.156], [0.01, 0.172], [2e-3, 0.178]];
  var Hotel = class {
    constructor(world, scene, tex) {
      this.w = world;
      this.scene = scene;
      this.tex = tex;
      this.on = /* @__PURE__ */ new Map();
      this.at = "";
      this.near = [];
      this.seen = /* @__PURE__ */ new Set();
      this.extra = null;
      this.crew = new Crew("hotel");
    }
    get ok() {
      return !!this.tex.ho_hall_c;
    }
    update() {
      const c = this.w.center, live = c && this.w.hotel && this.ok, k = live ? this.w.seed + ":" + Math.floor(c[0] / 2) + "," + Math.floor(c[1] / 2) : "";
      if (k === this.at) {
        this.next();
        return;
      }
      this.at = k;
      const want = /* @__PURE__ */ new Map();
      if (live) {
        const bx = Math.floor(c[0] / 2), bz = Math.floor(c[1] / 2);
        for (let z = bz - 1; z <= bz + 1; z++) for (let x = bx - 1; x <= bx + 1; x++) if (isHotel(z)) want.set(this.w.seed + ":" + x + ":" + z, [x, z, Math.abs(x - bx) + Math.abs(z - bz)]);
      }
      for (const [q, g] of this.on) if (!want.has(q)) {
        for (const q2 of [g, ...g.sub]) {
          q2.mesh.geometry.dispose();
          if (q2.veil) q2.veil.geometry.dispose();
          q2.mesh.removeFromParent();
        }
        this.on.delete(q);
      }
      const C = this.crew;
      C.keep(want);
      this.todo = [...want].filter(([q]) => !this.on.has(q) && !C.has(q)).sort((a, b) => a[1][2] - b[1][2]);
      if (!this.w.fast && C.send(this.w.seed, this.todo)) this.todo = [];
      this.next();
    }
    // which rooms can one see into? open(id of the block, number): is that door ajar
    look(h, open) {
      const ids = this.seen;
      ids.clear();
      for (const g of this.on.values()) for (const s of g.sub) {
        const inn = h.x > s.x0 - 0.3 && h.x < s.x1 + 0.3 && h.z > s.z0 - 0.3 && h.z < s.z1 + 0.3, id = s.id || (s.id = g.P.bx + "," + g.P.bz + ":" + (s.q ? s.q.num : s.H.kind));
        let v = inn;
        if (!v) {
          if (s.H && s.H.kind === "lobby") v = Math.abs(h.x - (s.x0 + s.x1) / 2) < 75 && Math.abs(h.z - (s.z0 + s.z1) / 2) < 45;
          else v = Math.hypot(s.x - h.x, s.z - h.z) < 26 && open(id);
        }
        s.mesh.visible = v;
        if (v) ids.add(id);
      }
    }
    // one a frame: what has come from the worker, or else what has to be made here
    next() {
      const C = this.crew;
      if (C.got.length) this.hang(C.got.shift());
      else if (this.todo && this.todo.length) this.make(this.todo.shift());
    }
    get left() {
      return (this.todo || []).length + this.crew.left;
    }
    all() {
      const C = this.crew;
      while (C.got.length) this.hang(C.got.shift());
      for (const q of C.take()) this.make(q);
      while (this.todo && this.todo.length) this.make(this.todo.shift());
    }
    paint() {
      if (!this.m && this.ok) this.m = hotelTrim(this.tex);
    }
    hang([q, [x, z], d]) {
      if (this.on.has(q)) return;
      if (!d || d.none) {
        this.make([q, [x, z]]);
        return;
      }
      if (!this.m) this.m = hotelTrim(this.tex);
      const P = hotelPlan(this.w.seed, x, z), up = (o, v) => {
        const m2 = mesh(o, this);
        m2.updateMatrixWorld();
        m2.visible = v;
        this.scene.add(m2);
        return m2;
      }, mesh2 = up(d.mesh, true);
      for (const s of d.sub) {
        s.mesh = up(s.mesh, false);
        if (s.H) s.H = P.hall;
        if (s.q != null) s.q = P.rooms[s.q];
      }
      this.on.set(q, { P, mesh: mesh2, boxes: d.boxes, sub: d.sub, glow: d.glow });
      this.veils(this.on.get(q));
    }
    make([q, [x, z]]) {
      if (!this.m) this.m = hotelTrim(this.tex);
      const g = this.build(hotelPlan(this.w.seed, x, z));
      this.on.set(q, g);
      this.veils(g);
    }
    // the veil round every lamp: a part of the piece it hangs in, so it comes and goes with it
    veils(g) {
      for (const o of [g, ...g.sub]) if (o.glow && o.glow.length) {
        if (!this.gm) this.gm = lampGlow();
        const L = o.glow, n2 = L.length / 4, P = [], A = [], I = [];
        for (let i = 0; i < n2; i++) {
          for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) {
            P.push(x, 0, y);
            A.push(...L.slice(i * 4, i * 4 + 4));
          }
          I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
        }
        const b = new BufferGeometry();
        b.setAttribute("position", new Float32BufferAttribute(P, 3));
        b.setAttribute("at", new Float32BufferAttribute(A, 4));
        b.setIndex(I);
        b.boundingSphere = o.mesh.geometry.boundingSphere || (o.mesh.geometry.computeBoundingSphere(), o.mesh.geometry.boundingSphere);
        o.veil = new Mesh(b, this.gm);
        o.veil.renderOrder = 60;
        o.mesh.add(o.veil);
        o.mesh.updateMatrixWorld(true);
      }
    }
    plan(x, z) {
      return hotelPlan(this.w.seed, Math.floor(x / BLM), Math.floor(z / BLM));
    }
    hall(x, z) {
      const P = this.plan(x, z), H2 = P.hall;
      if (!H2) return null;
      const a = x - P.bx * BLM, b = z - P.bz * BLM;
      return a > H2.x0 * PX && a < H2.x1 * PX && b > H2.z0 * PX && b < H2.z1 * PX ? H2 : null;
    }
    ceilAt(x, z) {
      const H2 = this.hall(x, z);
      return H2 && H2.kind !== "lounge" ? LOBH : TOP;
    }
    boxes(x, z) {
      const o = this.extra ? [...this.extra] : [];
      for (const g of this.on.values()) for (const b of inGrid(grid(g, "gB", g.boxes, (b2) => [b2.x, b2.z, b2.w + 1.4, b2.d + 1.4]), x, z)) if (Math.abs(b.x - x) < b.w + 1.4 && Math.abs(b.z - z) < b.d + 1.4) o.push(b);
      return o;
    }
    // ----------------------------------------------------------------
    build(P) {
      if (P.none) {
        const mesh3 = new Mesh(new BufferGeometry(), this.m);
        mesh3.visible = false;
        this.scene.add(mesh3);
        return { P, mesh: mesh3, boxes: [], sub: [] };
      }
      const G3 = new Geo(), B = [], SUB = [], X = P.bx * BLM, ZZ = P.bz * BLM, m2 = (v) => v * PX, block = (x0, z0, x1, z1, y, h, low = 0) => B.push({ x: X + (x0 + x1) / 2, z: ZZ + (z0 + z1) / 2, w: Math.abs(x1 - x0) / 2, d: Math.abs(z1 - z0) / 2, c: 1, s: 0, y, h, low });
      const cx0 = m2(P.c * BAY + 6), cx1 = cx0 + m2(WID), H2 = P.hall, inHall = (i, row) => H2 && (row === 1 || row === 2) && i >= H2.s && i < H2.e;
      for (const [a, b] of CORR) {
        const z0 = m2(a), z1 = m2(b), zc = (z0 + z1) / 2;
        G3.floor(0, z0 - PX, BLM, z1 + PX, 0, 2, (p) => [p[0], p[2] - zc]);
        G3.ceil(0, z0, BLM, z1, TOP, 7, (p) => [p[0], p[2] - zc]);
        for (const n2 of [0, 2]) {
          const w2 = n2 === 0 ? z0 : z1;
          for (const [s, e, m0, m1] of [[0, cx0, 0, 1], [cx1, BLM, 1, 0]]) {
            G3.run(n2, w2, s, e, CROWN, 0, m0, m1);
          }
          for (const [s, e] of this.solidRuns(P, a, n2)) G3.run(n2, w2, s, e, BASE, 0);
        }
        for (let i = 0; i <= NB; i++) {
          const x = m2(i * BAY) + (i === NB ? 0 : 0.1);
          if (i === NB) continue;
          if (x > cx0 - 0.25 && x < cx1 + 0.25) continue;
          this.beam(G3, x, z0, z1, 0);
        }
        for (let i = 0; i < NB; i++) this.lamp(G3, m2(i * BAY + 12.5), zc);
      }
      G3.floor(cx0, 0, cx1, m2(54), 1e-3, 2, (p) => [p[2], p[0] - (cx0 + cx1) / 2]);
      G3.floor(cx0, m2(187), cx1, BLM, 1e-3, 2, (p) => [p[2], p[0] - (cx0 + cx1) / 2]);
      const mid2 = !(H2 && H2.kind === "lobby");
      if (mid2) G3.floor(cx0, m2(67), cx1, m2(174), 1e-3, 2, (p) => [p[2], p[0] - (cx0 + cx1) / 2]);
      for (const [s, e, m0, m1] of [[0, m2(54), 0, 1], ...mid2 ? [[m2(67), m2(174), 1, 1]] : [], [m2(187), BLM, 1, 0]]) {
        G3.ceil(cx0, s, cx1, e, TOP, 7, (p) => [p[2] + 2.5, p[0] - (cx0 + cx1) / 2]);
        for (const n2 of [1, 3]) for (const [a, b, p, q] of n2 === 1 && P.lift && !H2 && s > 5 && e < 40 ? [[s, m2(92), m0, 1], [m2(148), e, 1, m1]] : [[s, e, m0, m1]]) {
          G3.run(n2, n2 === 1 ? cx0 : cx1, a, b, CROWN, 0, p, q);
          G3.run(n2, n2 === 1 ? cx0 : cx1, a, b, BASE, 0, p, q);
        }
        if (P.lift && !H2 && s > 5 && e < 40) {
          G3.run(1, m2(49), m2(92), m2(148), CROWN, 0, -1, -1);
        }
        for (let i = 0; i <= NB; i++) {
          const z = i * W + 2.4;
          if (z > s + 0.3 && z < e - 0.3 && !(P.lift && !H2 && z > m2(92) - 0.3 && z < m2(148) + 0.3)) this.beam(G3, z, cx0, cx1, 1);
        }
        for (let i = 0; i < NB; i++) {
          const z = i * W;
          if (z > s + 0.2 && z < e - 0.2 || z === 0 && s === 0) this.lamp(G3, (cx0 + cx1) / 2, z + (z === 0 ? 0.01 : 0));
        }
      }
      for (const q of P.rooms) {
        const w2 = ROWS[q.row], wz = m2(w2.door + (q.n === 0 ? 1 : 0)), out = q.n === 0 ? 0 : 2;
        this.frame(G3, m2(q.dx), wz, out, HD, 1);
        this.plate(G3, m2(q.dx) + (out === 0 ? 0.74 : -0.74), wz, out, q.num);
        {
          const X2 = m2(q.dx), w0 = m2(w2.door), w1 = w0 + PX;
          for (const s of [-1, 1]) G3.box(X2 + Math.min(s * 0.456, s * 0.5), 0, w0, X2 + Math.max(s * 0.456, s * 0.5), HD, w1, 0, "tb");
          G3.box(X2 - 0.456, 2.362, w0, X2 + 0.456, HD, w1, 0, "t");
        }
        if (q.shut) continue;
        const g = new Geo();
        this.room(g, q, m2);
        SUB.push({ q, g, x: m2(q.dx), z: wz, x0: m2(q.x0), x1: m2(q.x1), z0: m2(q.z0), z1: m2(q.z1) });
      }
      for (const e of P.exits) {
        const w2 = ROWS[e.row], wz = m2(w2.door + (w2.n === 0 ? 1 : 0)), out = w2.n === 0 ? 0 : 2, x = e.x, s = out === 0 ? 1 : -1;
        this.frame(G3, x, wz, out, HD, 1);
        G3.box(x - 0.24, HD + 0.2, wz + (s > 0 ? 0.012 : -0.1), x + 0.24, HD + 0.44, wz + (s > 0 ? 0.1 : -0.012), 21);
        for (const f of [s]) {
          const z = wz + f * 0.1015, a = x - 0.21 * f, b = x + 0.21 * f;
          G3.quad([a, HD + 0.22, z], [b, HD + 0.22, z], [b, HD + 0.42, z], [a, HD + 0.42, z], 20, [0.08, 0.06], [0.42, 0.06], [0.42, 0.44], [0.08, 0.44]);
        }
        const z0 = Math.min(e.zd, e.zd + e.nz * 3.2), z1 = Math.max(e.zd, e.zd + e.nz * 3.2), x0 = m2(e.i * BAY + 8), x1 = m2(e.i * BAY + 19);
        G3.floor(x0, z0, x1, z1, 0, 13);
        G3.ceil(x0, z0, x1, z1, TOP - 1e-3, 0);
      }
      {
        const c = P.c, hang = (x, z, ax) => {
          const way = (hx, hz) => wayToLift(P.S, P.bx, P.bz, c, x, z, hx, hz);
          this.sign(G3, m2(x), m2(z), ax, ax ? way(-1, 0) : way(0, -1), ax ? way(1, 0) : way(0, 1));
        };
        for (const [a, b] of CORR) for (const i of [c - 7, c - 4, c - 1, c + 1, c + 4, c + 7]) if (i >= 0 && i < NB) hang(i * BAY + (i < c ? 18 : 6), (a + b) / 2, 1);
        for (const z of [18, 78, 126, 162, 222]) if (z < 60 || z > 200 || mid2 && !(z === 126 && !P.lift)) hang(c * BAY + 12.5, z, 0);
      }
      if (P.lift) {
        for (const z of [105, 132]) this.lift(G3, m2(49), m2(z), P.S.f);
        {
          const w2 = H2 ? 1.45 : 1.15, h = H2 ? 0.24 : 0.19, x = m2(49), z = m2(118.5), y = H2 ? 2.52 : 2.38;
          G3.box(x - 0.01, y - h - 0.03, z - w2 - 0.03, x + 0.07, y + h + 0.03, z + w2 + 0.03, 1, "w");
          G3.box(x, y - h, z - w2, x + 0.078, y + h, z + w2, 21, "w");
          this.word(G3, (a, b) => [x + 0.08, y + b, z - a], w2 * 0.7, h * 0.82, 1);
          for (const s of [-1, 1]) this.arrow(G3, (a, b) => [x + 0.08, y + b, z - a], s * w2 * 0.85, h * 0.62, s < 0 ? 2 : 3);
        }
        if (!H2) {
          G3.floor(m2(49), m2(92), cx0, m2(148), 0, 2, (p) => [p[2], p[0] - (cx0 + cx1) / 2]);
          G3.ceil(m2(49), m2(92), cx0, m2(148), TOP - 1e-3, 0);
        }
      }
      if (H2) {
        const g = new Geo();
        (H2.kind === "lobby" ? this.lobby : H2.kind === "ball" ? this.ball : this.lounge).call(this, g, P, H2, m2, block, G3);
        SUB.push({ H: H2, g, x: H2.gx || 0, z: H2.gz || 0, x0: m2(H2.x0), x1: m2(H2.x1), z0: m2(H2.z0), z1: m2(H2.z1) });
      }
      const mesh2 = new Mesh(G3.done(), this.m);
      mesh2.position.set(X, 0, ZZ);
      mesh2.renderOrder = 1;
      mesh2.updateMatrixWorld();
      this.scene.add(mesh2);
      for (const s of SUB) {
        s.mesh = new Mesh(s.g.done(), this.m);
        s.glow = s.g.glow;
        s.g = null;
        s.mesh.position.copy(mesh2.position);
        s.mesh.renderOrder = 1;
        s.mesh.updateMatrixWorld();
        s.mesh.visible = false;
        this.scene.add(s.mesh);
        s.x += X;
        s.x0 += X;
        s.x1 += X;
        s.z += ZZ;
        s.z0 += ZZ;
        s.z1 += ZZ;
      }
      return { P, mesh: mesh2, glow: G3.glow, boxes: B, sub: SUB };
    }
    // the stretches of a corridor wall that go down to the floor
    solidRuns(P, a, n2) {
      const row = a === 54 ? n2 === 0 ? 0 : 1 : n2 === 0 ? 2 : 3, cut = [[P.c * BAY + 6, P.c * BAY + 6 + WID]];
      for (const q of P.rooms) if (q.row === row) cut.push([q.dx - 2.5 - 0.6, q.dx + 2.5 + 0.6]);
      for (const e of P.exits) if (e.row === row) cut.push([e.i * BAY + 12.5 - 3.1, e.i * BAY + 12.5 + 3.1]);
      const H2 = P.hall;
      if (H2 && (row === 1 || row === 2)) {
        if (H2.kind === "lobby") {
          for (let i = H2.s; i < H2.e; i++) if (i === P.c || (i - H2.s) % 3 === 2) cut.push([i * BAY + 4, i * BAY + 21]);
        } else if (H2.side === (row === 2 ? 1 : 0)) cut.push([H2.gate * BAY + 7 - 0.6, H2.gate * BAY + 17 + 0.6]);
      }
      cut.sort((p, q) => p[0] - q[0]);
      const o = [];
      let x = 0;
      for (const [s, e] of cut) {
        if (s > x) o.push([x * PX, s * PX]);
        x = Math.max(x, e);
      }
      if (x < BL) o.push([x * PX, BLM]);
      return o;
    }
    // a beam across a corridor, a scrolled corbel under each end, and the flat pilaster that carries it
    beam(G3, x, a, b, ax) {
      const hw = 0.17, y0 = TOP - 0.235, V = (t, y, z) => ax ? [z, y, t] : [t, y, z], Q = (p, q, r, s, k = 0) => ax ? G3.quad(q, p, s, r, k) : G3.quad(p, q, r, s, k);
      Q(V(x - hw, y0, a), V(x + hw, y0, a), V(x + hw, y0, b), V(x - hw, y0, b));
      for (const s of [-1, 1]) {
        const p = [V(x + s * hw, y0, a), V(x + s * hw, y0, b), V(x + s * hw, TOP, b), V(x + s * hw, TOP, a)];
        s > 0 ? Q(p[1], p[0], p[3], p[2]) : Q(...p);
        const o = x + s * (hw + 0.03), g = [V(o, TOP - 0.075, a), V(o, TOP - 0.075, b), V(o, TOP, b), V(o, TOP, a)];
        s > 0 ? Q(g[1], g[0], g[3], g[2]) : Q(...g);
        const u = [V(x + s * hw, TOP - 0.075, a), V(x + s * hw, TOP - 0.075, b), V(o, TOP - 0.075, b), V(o, TOP - 0.075, a)];
        s > 0 ? Q(u[0], u[1], u[2], u[3]) : Q(u[1], u[0], u[3], u[2]);
      }
      const S = [[0, 0], [0.265, 0], [0.272, -0.035], [0.255, -0.06], [0.262, -0.085], ...arc(0.185, -0.15, 0.085, 35, -80, 5), ...arc(0.155, -0.3, 0.075, 80, 172, 3).slice(1), ...arc(0.055, -0.335, 0.05, 20, -110, 4), [0, -0.4]].map(([o, y]) => [o, y0 + y]);
      for (const e of [-1, 1]) {
        const w2 = e < 0 ? a : b, s = -e, cw = 0.115, P3 = (o, y, t) => V(t, y, w2 + s * o);
        for (let i = 1; i + 1 < S.length; i++) {
          const [o0, h0] = S[i], [o1, h1] = S[i + 1], p = [P3(o0, h0, x - cw), P3(o0, h0, x + cw), P3(o1, h1, x + cw), P3(o1, h1, x - cw)];
          s > 0 !== !!ax ? G3.quad(p[3], p[2], p[1], p[0], 0) : G3.quad(...p, 0);
        }
        for (const f of [-1, 1]) for (let i = 1; i + 1 < S.length; i++) {
          const p = [P3(0, y0 - 0.16, x + f * cw), P3(S[i][0], S[i][1], x + f * cw), P3(S[i + 1][0], S[i + 1][1], x + f * cw)];
          const r = this.p3(G3, p, ax ? [0, 0, f] : [f, 0, 0]);
        }
        const pl = (h0, h1, wd, o) => {
          const p = [P3(o, h0, x - wd), P3(o, h0, x + wd), P3(o, h1, x + wd), P3(o, h1, x - wd)];
          s > 0 !== !!ax ? G3.quad(...p, 0) : G3.quad(p[1], p[0], p[3], p[2], 0);
          for (const f of [-1, 1]) {
            const q = [P3(0, h0, x + f * wd), P3(o, h0, x + f * wd), P3(o, h1, x + f * wd), P3(0, h1, x + f * wd)];
            G3.quad(...f > 0 === (s > 0 !== !!ax) ? [q[1], q[0], q[3], q[2]] : q, 0);
          }
        };
        pl(0, 0.3, 0.185, 0.055);
        pl(0.3, y0 - 0.4, 0.15, 0.035);
        pl(y0 - 0.47, y0 - 0.4, 0.175, 0.055);
      }
    }
    p3(G3, p, n2) {
      const I = p.map((q) => G3.v(...q, ...n2, q[0] + q[2], q[1], 0));
      G3.tri(...I);
    }
    lamp(G3, x, z) {
      G3.glow.push(x, TOP - 0.16, z, 1.25);
      G3.turn(x, TOP, z, [[0.16, 0], [0.165, -0.012], [0.15, -0.03], [0.1, -0.036]], 12, 18);
      G3.turn(x, TOP, z, [[0.205, -0.03], [0.215, -0.045], [0.205, -0.075], [0.17, -0.115], [0.115, -0.145], [0.05, -0.16], [4e-3, -0.163]], 11, 18);
      G3.turn(x, TOP, z, [[0.222, -0.026], [0.226, -0.036], [0.216, -0.048]], 12, 18);
      G3.turn(x, TOP, z, [[0.018, -0.158], [0.02, -0.172], [0.01, -0.19], [1e-3, -0.196]], 12, 7);
    }
    // round a door: three steps of moulding, a cap over it
    frame(G3, x, w2, n2, h, wd) {
      const s = n2 === 0 ? 1 : -1, hw = wd / 2, z = (a, b) => s > 0 ? [w2 + a, w2 + b] : [w2 - b, w2 - a];
      for (const [o, i, d] of [[0.02, 0.135, 0.03], [0.075, 0.15, 0.046]]) {
        const [z0, z1] = z(-1e-3, d);
        for (const f of [-1, 1]) {
          const a = x + f * (hw - 0.02 + o), b = x + f * (hw - 0.02 + i);
          G3.box(Math.min(a, b), 0, z0, Math.max(a, b), h - 0.02 + i, z1, 0, s > 0 ? "nb" : "sb");
        }
        G3.box(x - hw + 0.02 - o, h - 0.02 + o, z0, x + hw - 0.02 + o, h - 0.02 + i, z1, 0, s > 0 ? "n" : "s");
      }
      for (const [a, b, d, e] of [[0.13, 0.15, 0.05, 0.17], [0.15, 0.175, 0.075, 0.2], [0.175, 0.195, 0.095, 0.225]]) {
        const [z0, z1] = z(0, d);
        G3.box(x - hw - e, h + a, z0, x + hw + e, h + b, z1, 0, s > 0 ? "n" : "s");
      }
    }
    plate(G3, x, w2, n2, num) {
      const s = n2 === 0 ? 1 : -1, t = String(num), y = 1.56, z = w2 + s * 0.01;
      G3.box(x - 0.085, y - 0.045, Math.min(w2, w2 + s * 9e-3), x + 0.085, y + 0.045, Math.max(w2, w2 + s * 9e-3), 12, s > 0 ? "n" : "s");
      for (let i = 0; i < t.length; i++) {
        const d = +t[i], c = x + s * ((i - (t.length - 1) / 2) * 0.036), a = c - s * 0.018, b = c + s * 0.018, u0 = (d * 102.4 + 51 - 34) / 1024, u1 = (d * 102.4 + 51 + 34) / 1024;
        G3.quad([a, y - 0.032, z], [b, y - 0.032, z], [b, y + 0.032, z], [a, y + 0.032, z], 16, [u0, 0.462], [u1, 0.462], [u1, 0.978], [u0, 0.978]);
      }
    }
    room(G3, q, m2) {
      const x0 = m2(q.x0), x1 = m2(q.x1), z0 = m2(q.z0), z1 = m2(q.z1), t = q.tone * 0.1, b = q.bath, nz = q.n === 0 ? -1 : 1, wz = q.n === 0 ? z1 : z0, xc = (x0 + x1) / 2;
      G3.floor(x0, z0, x1, z1, 0, 3 + t);
      G3.floor(m2(b.x0) - 0.1, m2(b.z0), m2(b.x1) + 0.1, m2(b.z1), 4e-3, 4);
      const zc = wz + nz * 6.8;
      G3.ceil(x0, z0, x1, z1, TOP - 1e-3, 18, (p) => [p[0] - xc, p[2] - zc]);
      this.frame(G3, m2(q.dx), wz, q.n === 0 ? 2 : 0, HD, 1);
      const bi = nz * m2(15), B0 = wz + bi, wx = m2(b.wx), side = q.flip ? 1 : 0;
      const far = nz > 0 ? z1 : z0, R = (n2, w3, s, e, m0, m1) => {
        G3.run(n2, w3, Math.min(s, e), Math.max(s, e), CROWN2, 0, m0, m1);
      };
      R(nz > 0 ? 2 : 0, far, x0, x1, -1, -1);
      R(1, x0, q.flip ? wz : B0, far, -1, -1);
      R(3, x1, q.flip ? B0 : wz, far, -1, -1);
      R(nz > 0 ? 0 : 2, B0, q.flip ? wx : x0, q.flip ? x1 : wx + PX, q.flip ? 1 : -1, q.flip ? -1 : 1);
      R(q.flip ? 3 : 1, q.flip ? wx : wx + PX, wz, B0, nz > 0 ? -1 : 1, nz > 0 ? 1 : -1);
      const w2 = q.x1 - q.x0 > 30;
      this.turnLamp(G3, xc, zc, q.lit, w2);
      const cz = far - nz * 0.012, W0 = w2 ? 3.4 : 2, cu = (a, b2, o) => {
        const N = Math.max(2, Math.round((b2 - a) / 0.09));
        for (let i = 0; i < N; i++) {
          const p = a + (b2 - a) * i / N, r = a + (b2 - a) * (i + 1) / N, d0 = 0.07 + 0.035 * Math.sin(p * 21 + o), d1 = 0.07 + 0.035 * Math.sin(r * 21 + o), P0 = [[p, 0.02, far - nz * d0], [r, 0.02, far - nz * d1], [r, 2.72, far - nz * (0.07 + (d1 - 0.07) * 0.4)], [p, 2.72, far - nz * (0.07 + (d0 - 0.07) * 0.4)]];
          nz > 0 ? G3.quad(P0[1], P0[0], P0[3], P0[2], 25, [r, 0], [p, 0], [p, 2.7], [r, 2.7]) : G3.quad(...P0, 25, [p, 0], [r, 0], [r, 2.7], [p, 2.7]);
        }
      };
      cu(xc - W0 / 2, xc - 0.045, 0);
      cu(xc + 0.045, xc + W0 / 2, 2);
      {
        const p = [[xc - 0.06, 0.1, cz], [xc + 0.06, 0.1, cz], [xc + 0.06, 2.6, cz], [xc - 0.06, 2.6, cz]];
        nz > 0 ? G3.quad(p[1], p[0], p[3], p[2], 11) : G3.quad(...p, 11);
      }
      G3.box(xc - W0 / 2 - 0.12, 2.66, Math.min(far, far - nz * 0.17), xc + W0 / 2 + 0.12, 2.9, Math.max(far, far - nz * 0.17), 25);
      G3.box(xc - W0 / 2 - 0.14, 2.89, Math.min(far, far - nz * 0.19), xc + W0 / 2 + 0.14, 2.93, Math.max(far, far - nz * 0.19), 1);
    }
    turnLamp(G3, x, z, lit, big) {
      const k = lit ? 11 : 22, y = TOP;
      if (lit) G3.glow.push(x, y - 0.24, z, big ? 1.9 : 1.5);
      G3.turn(x, y, z, [[0.07, 0], [0.075, -0.015], [0.03, -0.035], [0.012, -0.05], [0.012, -0.17]], 12, 12);
      for (let i = 0; i < (big ? 5 : 3); i++) {
        const a = i / (big ? 5 : 3) * 6.283 + 0.4, c = Math.cos(a), s = Math.sin(a);
        G3.rod([[x, y - 0.17, z], [x + c * 0.1, y - 0.215, z + s * 0.1], [x + c * 0.21, y - 0.19, z + s * 0.21], [x + c * 0.24, y - 0.15, z + s * 0.24]], 9e-3, 12, 5);
        G3.turn(x + c * 0.24, y - 0.155, z + s * 0.24, [[0.022, 0], [0.055, 0.018], [0.075, 0.055], [0.082, 0.1], [0.074, 0.098], [0.05, 0.03]], k, 10);
      }
      G3.turn(x, y - 0.16, z, [[0.012, 0], [0.034, -0.03], [0.03, -0.055], [0.01, -0.075], [1e-3, -0.085]], 12, 9);
    }
    // the word and its arrows; f(a, b): a to the right, b up, as one reads it
    word(G3, f, w2, h) {
      G3.quad(f(-w2, -h), f(w2, -h), f(w2, h), f(-w2, h), 26, [0.01, 0.52], [0.65, 0.52], [0.65, 0.98], [0.01, 0.98]);
    }
    arrow(G3, f, a, h, k) {
      const u = k * 0.125;
      G3.quad(f(a - h, -h), f(a + h, -h), f(a + h, h), f(a - h, h), 26, [u + 3e-3, 0.01], [u + 0.122, 0.01], [u + 0.122, 0.49], [u + 3e-3, 0.49]);
    }
    sign(G3, x, z, ax, w0, w1) {
      const y = 2.56, w2 = 0.66, h = 0.115, t = 0.022, B = (a0, y0, a1, y1, d, k) => ax ? G3.box(x - d, y0, z + a0, x + d, y1, z + a1, k) : G3.box(x + a0, y0, z - d, x + a1, y1, z + d, k);
      B(-w2, y - h, w2, y + h, t, 21);
      for (const s of [-1, 1]) {
        B(-w2 - 0.012, y + s * (h + 6e-3) - 8e-3, w2 + 0.012, y + s * (h + 6e-3) + 8e-3, t + 8e-3, 1);
        B(s * (w2 + 6e-3) - 8e-3, y - h, s * (w2 + 6e-3) + 8e-3, y + h, t + 8e-3, 1);
        const a = s * 0.46, p = ax ? [x, z + a] : [x + a, z];
        G3.rod([[p[0], y + h, p[1]], [p[0], TOP, p[1]]], 7e-3, 12, 6);
        G3.turn(p[0], TOP - 0.02, p[1], [[0.012, 0], [0.032, 6e-3], [0.034, 0.02]], 12, 10);
      }
      for (const s of [1, -1]) {
        const f = (a, b) => ax ? [x + s * (t + 2e-3), y + b, z - s * a] : [x + s * a, y + b, z + s * (t + 2e-3)];
        this.word(G3, f, 0.43, 0.078);
        const k = s > 0 ? w0 : w1;
        for (const q of k === 2 ? [-1] : k === 3 ? [1] : [-1, 1]) this.arrow(G3, f, q * 0.54, 0.078, k);
      }
    }
    lift(G3, x, z, f) {
      const y1 = HD, d = 0.6, T9 = "w";
      G3.box(x - 0.01, 0, z - d - 0.18, x + 0.04, y1 + 0.18, z - d, 9, T9);
      G3.box(x - 0.01, 0, z + d, x + 0.04, y1 + 0.18, z + d + 0.18, 9, T9);
      G3.box(x - 0.01, y1, z - d, x + 0.04, y1 + 0.18, z + d, 9, T9);
      G3.box(x - 0.01, y1 + 0.18, z - d - 0.22, x + 0.07, y1 + 0.215, z + d + 0.22, 1, T9);
      for (const s of [-1, 1]) G3.box(x + 0.035, 0.3, z + s * (d + 0.09) - 0.035, x + 0.048, y1 - 0.1, z + s * (d + 0.09) + 0.035, 1, T9);
      const p = (a, r, o) => [x + o, y1 + 0.235 + Math.sin(a) * r, z - Math.cos(a) * r];
      {
        const a = Math.PI - (f + 0.5) / 8 * Math.PI, q = (r, w2) => [x + 0.032, y1 + 0.235 + Math.sin(a) * r + Math.cos(a) * w2, z - Math.cos(a) * r + Math.sin(a) * w2];
        G3.quad(q(0, -8e-3), q(0.142, -2e-3), q(0.142, 2e-3), q(0, 8e-3), 1);
        G3.quad(q(0, 8e-3), q(0.142, 2e-3), q(0.142, -2e-3), q(0, -8e-3), 1);
      }
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI, b = (i + 1) / 12 * Math.PI;
        G3.quad(p(b, 0, 0.02), p(a, 0, 0.02), p(a, 0.25, 0.02), p(b, 0.25, 0.02), 12);
        G3.quad(p(b, 0.215, 0.024), p(a, 0.215, 0.024), p(a, 0.235, 0.024), p(b, 0.235, 0.024), 21);
      }
      for (let i = 0; i < 8; i++) {
        const a = Math.PI - (i + 0.5) / 8 * Math.PI, c = p(a, 0.175, 0.025), h = 0.03, w2 = 0.02, u = ((i + 1) * 102.4 + 51) / 1024;
        G3.quad([c[0], c[1] - h, c[2] + w2], [c[0], c[1] - h, c[2] - w2], [c[0], c[1] + h, c[2] - w2], [c[0], c[1] + h, c[2] + w2], 16, [u - 0.033, 0.462], [u + 0.033, 0.462], [u + 0.033, 0.978], [u - 0.033, 0.978]);
      }
    }
    // ---- the lobby
    lobby(G3, P, H2, m2, block) {
      const x0 = m2(H2.x0), x1 = m2(H2.x1), z0 = m2(H2.z0), z1 = m2(H2.z1), Y = LOBH;
      const cols = columns(H2), zs = [m2(86), m2(155)], xs = [...new Set(cols.map((c) => c[0]))].map((c) => m2(c + 2));
      const f0 = zs[0] + 0.75, f1 = zs[1] - 0.75, g0 = x0 + 2.6, g1 = x1 - 2.6;
      G3.floor(x0, z0, x1, z1, 0, 14);
      G3.floor(g0 + 0.5, f0 + 0.5, g1 - 0.5, f1 - 0.5, 0.012, 5);
      for (const [a, b, c, d, u] of [[g0, f0, g1, f0 + 0.5, (p) => [p[0], p[2] - f0]], [g0, f1 - 0.5, g1, f1, (p) => [p[0], f1 - p[2]]], [g0, f0 + 0.5, g0 + 0.5, f1 - 0.5, (p) => [p[2], p[0] - g0]], [g1 - 0.5, f0 + 0.5, g1, f1 - 0.5, (p) => [p[2], g1 - p[0]]]]) G3.floor(a, b, c, d, 0.012, 15, u);
      const side = (n2, w2, a, b) => {
        const s = n2 === 0 || n2 === 1 ? 1 : -1, ax = n2 % 2, V = (t, y, o) => ax ? [w2 + s * o, y, t] : [t, y, w2 + s * o], Q = (a2, b2, y0, y1, o, k, u0, u1, v0, v1) => {
          const p = [V(a2, y0, o), V(b2, y0, o), V(b2, y1, o), V(a2, y1, o)], u = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
          ax === 0 === s > 0 ? G3.quad(...p, k, ...u) : G3.quad(p[1], p[0], p[3], p[2], k, u[1], u[0], u[3], u[2]);
        };
        Q(a, b, TOP, TOP + 0.3, 0, 23, a, b, 1, 0);
        Q(a, b, TOP + 0.3, 4.65, 0, 19, a, b, 1, 0);
        Q(a, b, 4.65, 5.3, 0, 0, a, b, 0, 1);
        Q(a, b, 5.3, 5.95, 0, 10, a, b, 1, 0);
        Q(a, b, 5.95, Y, 0, 0, a, b, 0, 1);
        G3.run(n2, w2, a, b, [[0, TOP - 0.1], [0.05, TOP - 0.08], [0.06, TOP - 0.02], [0.16, TOP + 0.02], [0.19, TOP + 0.03], [0.19, TOP + 0.07], [0, TOP + 0.08]], 0, -1, -1);
        G3.run(n2, w2, a, b, [[0, TOP + 0.3], [0.1, TOP + 0.32], [0.22, TOP + 0.36], [0.24, TOP + 0.42], [0, TOP + 0.43]], [0, 0, 1, 0], -1, -1);
        G3.run(n2, w2, a, b, [[0, 4.62], [0.07, 4.66], [0.1, 4.78], [0.24, 4.86], [0.24, 4.93], [0, 4.94]], [0, 24, 0, 1, 0], -1, -1);
        G3.run(n2, w2, a, b, [[0, 5.26], [0.05, 5.28], [0.05, 5.33], [0, 5.34]], 1, -1, -1);
        G3.run(n2, w2, a, b, [[0, 5.92], [0.1, 5.95], [0.16, 6.05], [0.16, 6.1], [0, 6.11]], [0, 1, 0, 0], -1, -1);
        const N = Math.round((b - a) / 1.2);
        for (let i = 1; i < N; i++) {
          const t = a + (b - a) * i / N, [px, , pz] = V(t, 0, 0.13);
          G3.turn(px, TOP + 0.43, pz, [[0.075, 0], [0.075, 0.05], [0.05, 0.075], [0.056, 0.3], [0.05, 0.8], [0.044, 1], [0.066, 1.03], [0.075, 1.08], [0.075, 1.12]], [0, 0, 1, 9, 9, 1, 1, 0, 0], 8);
        }
      };
      side(0, z0, x0, x1);
      side(2, z1, x0, x1);
      side(1, x0, z0, z1);
      side(3, x1, z0, z1);
      const col = (x, z) => {
        const w2 = 0.43, b = (y0, y1, o, k) => G3.box(x - w2 - o, y0, z - w2 - o, x + w2 + o, y1, z + w2 + o, k, "b");
        b(0, 0.34, 0.09, 14);
        b(0.34, 0.42, 0.06, 1);
        b(0.42, 4.42, 0, 9);
        b(1.18, 1.24, 0.02, 1);
        b(4.42, 4.5, 0.03, 1);
        b(4.5, 4.86, 0.015, 10);
        b(4.86, 4.94, 0.05, 1);
        b(4.94, 5.1, 0.11, 0);
        b(5.1, 5.18, 0.17, 1);
        block(x - w2 - 0.06, z - w2 - 0.06, x + w2 + 0.06, z + w2 + 0.06, 0, 5.2);
      };
      for (const [a, b] of cols) col(m2(a + 2), m2(b + 2));
      this.beams(G3, x0, x1, z0, z1, xs, zs, Y, 17);
      for (let i = 0; i + 1 < xs.length; i++) if (i % 2 === 0) this.chandelier(G3, (xs[i] + xs[i + 1]) / 2, (zs[0] + zs[1]) / 2, Y, 1);
      for (const [a, b] of cols) for (const s of [-1, 1]) this.sconce(G3, m2(a + 2) + s * 0.45, 2.35, m2(b + 2), s);
    }
    beams(G3, x0, x1, z0, z1, xs, zs, Y, ck) {
      const y0 = 5.18, y1 = 5.98, band = (a, b, c, d, ax) => {
        const V = (t, y, o) => ax ? [o, y, t] : [t, y, o], F = (o, flip, k, ya, yb) => {
          const p2 = [V(a, ya, o), V(b, ya, o), V(b, yb, o), V(a, yb, o)], u2 = [[a, 1], [b, 1], [b, 0], [a, 0]];
          flip ? G3.quad(p2[1], p2[0], p2[3], p2[2], k, u2[1], u2[0], u2[3], u2[2]) : G3.quad(...p2, k, ...u2);
        };
        const fl = !!ax;
        F(d, fl, 10, y0 + 0.06, y1 - 0.06);
        F(c, !fl, 10, y0 + 0.06, y1 - 0.06);
        for (const [ya, yb, k] of [[y0, y0 + 0.06, 1], [y1 - 0.06, y1, 1]]) {
          F(d + 0.012, fl, k, ya, yb);
          F(c - 0.012, !fl, k, ya, yb);
        }
        const p = [V(a, y0, c - 0.012), V(b, y0, c - 0.012), V(b, y0, d + 0.012), V(a, y0, d + 0.012)], u = [[a, 0], [b, 0], [b, 1], [a, 1]];
        fl ? G3.quad(p[1], p[0], p[3], p[2], 10, u[1], u[0], u[3], u[2]) : G3.quad(...p, 10, ...u);
      };
      for (const z of zs) band(x0, x1, z - 0.3, z + 0.3, 0);
      for (const x of xs) band(z0, z1, x - 0.27, x + 0.27, 1);
      const X = [x0, ...xs, x1];
      for (let i = 0; i + 1 < X.length; i++) for (let k = 1; k < 4; k++) {
        const x = X[i] + (X[i + 1] - X[i]) * k / 4;
        G3.box(x - 0.085, y1 - 0.02, z0, x + 0.085, Y, z1, 8.2, "t");
        G3.box(x - 0.1, y1 - 0.035, z0, x + 0.1, y1 - 0.015, z1, 1, "t");
      }
      G3.ceil(x0, z0, x1, z1, Y, ck);
      for (const z of zs) G3.box(x0, y1, z - 0.3, x1, Y, z + 0.3, 8.1, "tb");
      for (const x of xs) G3.box(x - 0.27, y1, z0, x + 0.27, Y, z1, 8.1, "tb");
    }
    sconce(G3, x, y, z, s) {
      G3.glow.push(x + s * 0.14, y + 0.1, z, 0.95);
      G3.box(Math.min(x, x + s * 0.02), y - 0.16, z - 0.05, Math.max(x, x + s * 0.02), y + 0.16, z + 0.05, 21);
      G3.rod([[x + s * 0.01, y - 0.05, z], [x + s * 0.1, y - 0.09, z], [x + s * 0.13, y - 0.02, z]], 0.01, 21, 5);
      G3.turn(x + s * 0.13, y - 0.02, z, [[0.045, 0], [0.05, 0.02], [0.07, 0.06], [0.078, 0.2], [0.06, 0.26], [0.05, 0.26]], [21, 21, 11, 11, 11, 21], 8);
      G3.turn(x + s * 0.13, y + 0.24, z, [[0.075, 0], [0.05, 0.06], [0.01, 0.11], [1e-3, 0.13]], 21, 8);
    }
    // an iron wheel of candles on a chain, as in the picture; k 2: glass and gold
    chandelier(G3, x, z, Y, k) {
      const y = k === 1 ? 3.95 : 4.35, R = k === 1 ? 0.78 : 0.85, I = k === 1 ? 21 : 1;
      G3.glow.push(x, y + 0.25, z, 3.4);
      G3.rod([[x, Y, z], [x, y + 1, z]], 0.014, I, 5);
      for (let i = 0; i < 9; i++) G3.turn(x, y + 1.05 + i * (Y - y - 1.2) / 9, z, [[0, 0], [0.034, 0.02], [0.034, 0.05], [0, 0.07]], I, 6);
      G3.turn(x, Y, z, [[0.14, 0], [0.13, -0.05], [0.03, -0.1]], I, 10);
      G3.turn(x, y, z, [[0, -0.22], [0.05, -0.19], [0.075, -0.1], [0.04, 0], [0.055, 0.08], [0.03, 0.2], [0.045, 0.45], [0.02, 0.6], [0.05, 0.78], [0.02, 1]], I, 10);
      const ring2 = (r, h, t) => {
        const P = [];
        for (let i = 0; i <= 32; i++) {
          const a = i / 32 * 6.28319;
          P.push([x + Math.cos(a) * r, h, z + Math.sin(a) * r]);
        }
        G3.rod(P, t, I, 6);
      };
      ring2(R, y, 0.022);
      ring2(R, y + 0.1, 0.014);
      ring2(R * 0.52, y + 0.42, 0.016);
      const N = k === 1 ? 12 : 14;
      for (let i = 0; i < N; i++) {
        const a = i / N * 6.28319, c = Math.cos(a), s = Math.sin(a), px = x + c * (R + 0.05), pz = z + s * (R + 0.05);
        G3.rod([[x + c * R, y, z + s * R], [px, y + 0.02, pz], [px, y + 0.1, pz]], 0.01, I, 4);
        G3.turn(px, y + 0.1, pz, [[0.012, -0.01], [0.045, 0], [0.048, 0.012], [0.018, 0.016]], I, 8);
        G3.turn(px, y + 0.11, pz, [[0.015, 0], [0.015, 0.13], [0, 0.135]], 22, 6);
        G3.turn(px, y + 0.245, pz, [[0, 0], [0.02, 0.022], [0.024, 0.045], [0.012, 0.08], [0, 0.105]], 11, 7);
        if (i % 3 === 0) G3.rod([[x + c * R, y + 0.1, z + s * R], [x + c * R * 0.75, y + 0.3, z + s * R * 0.75], [x + c * 0.05, y + 0.72, z + s * 0.05]], 0.011, I, 4);
        if (i % 2 === 0) {
          const qx = x + c * R * 0.52, qz = z + s * R * 0.52;
          G3.turn(qx, y + 0.43, qz, [[0.035, 0], [0.014, 0.01], [0.014, 0.1], [0, 0.105]], [I, 22, 22, 22], 6);
          G3.turn(qx, y + 0.54, qz, [[0, 0], [0.018, 0.02], [0.021, 0.04], [0, 0.09]], 11, 6);
        }
        if (k === 2) for (let j = 0; j < 3; j++) G3.turn(x + c * R * (1 - j * 0.22), y - 0.04 - j * 0.055, z + s * R * (1 - j * 0.22), [[0, -0.05], [0.012, -0.03], [0, 0]], 11, 4);
      }
    }
    ball(G3, P, H2, m2, block, G0) {
      const x0 = m2(H2.x0), x1 = m2(H2.x1), z0 = m2(H2.z0), z1 = m2(H2.z1), Y = LOBH;
      G3.floor(x0, z0, x1, z1, 0, 6);
      const side = (n3, w2, a, b) => {
        const s = n3 === 0 || n3 === 1 ? 1 : -1, ax = n3 % 2, V = (t, y, o) => ax ? [w2 + s * o, y, t] : [t, y, w2 + s * o], Q = (a2, b2, y0, y1, k2) => {
          const p = [V(a2, y0, 0), V(b2, y0, 0), V(b2, y1, 0), V(a2, y1, 0)], u = [[a2, 1], [b2, 1], [b2, 0], [a2, 0]];
          ax === 0 === s > 0 ? G3.quad(...p, k2, ...u) : G3.quad(p[1], p[0], p[3], p[2], k2, u[1], u[0], u[3], u[2]);
        };
        Q(a, b, TOP, TOP + 0.3, 23);
        Q(a, b, TOP + 0.3, 5.6, 0);
        Q(a, b, 5.6, 6, 23);
        Q(a, b, 6, Y, 0);
        G3.run(n3, w2, a, b, [[0, TOP - 0.05], [0.06, TOP - 0.03], [0.1, TOP + 0.02], [0, TOP + 0.03]], 1, -1, -1);
        G3.run(n3, w2, a, b, [[0, TOP + 0.3], [0.1, TOP + 0.33], [0.12, TOP + 0.39], [0, TOP + 0.4]], [0, 1, 0], -1, -1);
        G3.run(n3, w2, a, b, [[0, 6], [0.06, 6.03], [0.1, 6.2], [0.3, 6.42], [0.36, 6.44], [0.36, 6.52], [0, 6.53]], [0, 0, 0, 1, 0, 0], -1, -1);
        const N = Math.round((b - a) / 2.4);
        for (let i = 0; i <= N; i++) {
          const t = Math.max(a + 0.16, Math.min(b - 0.16, a + (b - a) * i / N)), e2 = (y0, y1, wd, o, k2) => {
            const p = [V(t - wd, y0, 0), V(t + wd, y1, o)];
            G3.box(Math.min(p[0][0], p[1][0]), y0, Math.min(p[0][2], p[1][2]), Math.max(p[0][0], p[1][0]), y1, Math.max(p[0][2], p[1][2]), k2);
          };
          if (P && H2.side === (n3 === 2 ? 1 : 0) && n3 % 2 === 0 && Math.abs(t - H2.gx) < 1.3) continue;
          e2(0, 0.22, 0.15, 0.07, 0);
          e2(0.22, 2.86, 0.12, 0.05, 0);
          e2(2.86, 2.96, 0.15, 0.08, 1);
          e2(3.55, 5.5, 0.12, 0.05, 0);
          e2(5.5, 5.6, 0.15, 0.08, 1);
        }
      };
      side(0, z0, x0, x1);
      side(2, z1, x0, x1);
      side(1, x0, z0, z1);
      side(3, x1, z0, z1);
      G3.ceil(x0, z0, x1, z1, Y, 0);
      const n2 = Math.round((x1 - x0) / 4.4), k = Math.round((z1 - z0) / 4.4);
      for (let i = 0; i <= n2; i++) {
        const x = x0 + (x1 - x0) * i / n2;
        G3.box(x - 0.13, Y - 0.24, z0, x + 0.13, Y, z1, 0, "t");
        G3.box(x - 0.05, Y - 0.255, z0, x + 0.05, Y - 0.24, z1, 1, "t");
      }
      for (let i = 0; i <= k; i++) {
        const z = z0 + (z1 - z0) * i / k;
        G3.box(x0, Y - 0.235, z - 0.13, x1, Y, z + 0.13, 0, "t");
        G3.box(x0, Y - 0.25, z - 0.05, x1, Y - 0.235, z + 0.05, 1, "t");
      }
      for (let i = 0; i < n2; i++) for (let j = 0; j < k; j++) if ((i + j) % 2 === 0) this.chandelier(G3, x0 + (x1 - x0) * (i + 0.5) / n2, z0 + (z1 - z0) * (j + 0.5) / k, Y, 2);
      const e = H2.gate - H2.s < (H2.e - H2.s) / 2 ? 1 : 0, sx0 = e ? x1 - 4.2 : x0, sx1 = e ? x1 : x0 + 4.2, za = z0 + 4, zb = z1 - 4;
      G3.box(sx0, 0, za, sx1, 0.54, zb, 8.3, "b");
      G3.floor(sx0, za, sx1, zb, 0.541, 6);
      block(sx0, za, sx1, zb, 0, 0.54, 1);
      for (let i = 0; i < 2; i++) {
        const s0 = e ? sx0 - 0.3 * (i + 1) : sx1 + 0.3 * i, h = 0.54 - 0.18 * (i + 1);
        G3.box(s0, 0, (za + zb) / 2 - 1, s0 + 0.3, h, (za + zb) / 2 + 1, 8.2, "b");
        block(s0, (za + zb) / 2 - 1, s0 + 0.3, (za + zb) / 2 + 1, 0, h, 1);
      }
      const vx = e ? x1 - 0.22 : x0 + 0.22;
      const M22 = Math.round((zb - za) / 0.11);
      for (let i = 0; i < M22; i++) {
        const a = za + (zb - za) * i / M22, b = za + (zb - za) * (i + 1) / M22, w2 = (t) => vx + Math.sin(t * 17) * 0.07 + Math.sin(t * 5.3) * 0.05, p = [[w2(a), 0.54, a], [w2(b), 0.54, b], [w2(b), 5.3, b], [w2(a), 5.3, a]], u = [[a, 0], [b, 0], [b, 5], [a, 5]];
        e ? G3.quad(...p, 25, ...u) : G3.quad(p[1], p[0], p[3], p[2], 25, u[1], u[0], u[3], u[2]);
      }
      G3.box(vx - 0.28, 5, za - 0.3, vx + 0.28, 5.55, zb + 0.3, 25);
      G3.box(vx - 0.3, 5.52, za - 0.32, vx + 0.3, 5.6, zb + 0.32, 1);
      this.gates(G0, P, H2);
    }
    gates(G3, P, H2) {
      const wz = H2.side ? 173 : 67, z = wz * PX;
      for (const s of [-1, 1]) G3.box(H2.gx + Math.min(s * 0.908, s * 1), 0, z, H2.gx + Math.max(s * 0.908, s * 1), HD, z + PX, 0, "tb");
      G3.box(H2.gx - 0.908, 2.36, z, H2.gx + 0.908, HD, z + PX, 0, "t");
      this.frame(G3, H2.gx, z + (H2.side ? PX : 0), H2.side ? 0 : 2, HD, 2);
      this.frame(G3, H2.gx, z + (H2.side ? 0 : PX), H2.side ? 2 : 0, HD, 2);
      this.plate(G3, H2.gx + (H2.side ? 1.26 : -1.26), z + (H2.side ? PX : 0), H2.side ? 0 : 2, H2.code);
    }
    lounge(G3, P, H2, m2, block, G0) {
      const x0 = m2(H2.x0), x1 = m2(H2.x1), z0 = m2(H2.z0), z1 = m2(H2.z1), Y = TOP;
      G3.floor(x0, z0, x1, z1, 0, 6);
      G3.floor(x0 + 2.2, z0 + 2.2, x1 - 2.2, z1 - 2.2, 0.01, 3.1);
      G3.ceil(x0, z0, x1, z1, Y - 1e-3, 17);
      for (let x = x0 + 1.2; x < x1; x += 2.4) G3.box(x - 0.11, Y - 0.2, z0, x + 0.11, Y, z1, 8.2, "t");
      for (let z = z0 + 2.6; z < z1; z += 5.2) G3.box(x0, Y - 0.26, z - 0.15, x1, Y, z + 0.15, 8.1, "t");
      for (const [n2, w2, a, b] of [[0, z0, x0, x1], [2, z1, x0, x1], [1, x0, z0, z1], [3, x1, z0, z1]]) G3.run(n2, w2, a, b, CROWN, 8.2, -1, -1);
      this.gates(G0, P, H2);
    }
  };

  // src/world/arcade.js
  var isArcade = (bz) => bz < ARCB;
  var TOPS = { none: 3.1, space: 3.1, rings: 3.1, food: 3.72, walk: 4.8, entry: 7, cine: 5.4, back: 3.1, exit: 3.1 };
  var HUE = [[1, 0.13, 0.52], [0.08, 0.76, 1], [0.46, 0.14, 1], [1, 0.74, 0.12], [1, 0.36, 0.09], [1, 0.07, 0.06], [0.16, 1, 0.34], [1, 0.86, 0.74], [0.13, 0.24, 1], [0.92, 0.16, 1]];
  var PINK = 0;
  var CYAN = 1;
  var PURP = 2;
  var YEL = 3;
  var AMB = 4;
  var RED = 5;
  var GRN = 6;
  var WHI = 7;
  var BLU = 8;
  var MAG = 9;
  var GAMES = 12;
  var GLOWS = [CYAN, YEL, PINK, GRN, AMB, BLU, RED, CYAN, MAG, YEL, GRN, WHI];
  var isOpenKind = (k) => k === "walk" || k === "food" || k === "entry" || k === "cine";
  var U4 = (s, ...a) => hash(s, ...a) / 4294967296;
  var malls = /* @__PURE__ */ new Map();
  var plans2 = /* @__PURE__ */ new Map();
  var PITCHA = 20;
  function mall(seed, i) {
    const k = seed + ":" + i;
    let m2 = malls.get(k);
    if (m2) return m2;
    const r = rand(seed, i, 6101);
    m2 = { i, x0: i * PITCHA, w: r.int(9, 12), d: r.int(6, 8) };
    m2.z1 = ARCB - 1;
    m2.z0 = m2.z1 - m2.d + 1;
    m2.s = m2.z0 + Math.floor(m2.d / 2);
    m2.e = m2.x0 + Math.floor(m2.w / 2);
    malls.set(k, m2);
    if (malls.size > 40) malls.delete(malls.keys().next().value);
    return m2;
  }
  function mallAt(seed, bx, bz) {
    if (!isArcade(bz)) return null;
    const m2 = mall(seed, Math.floor((bx + 4) / PITCHA));
    return bx >= m2.x0 && bx < m2.x0 + m2.w && bz >= m2.z0 && bz <= m2.z1 ? m2 : null;
  }
  function kindOf2(seed, bx, bz) {
    const m2 = mallAt(seed, bx, bz);
    if (!m2) return "none";
    const dx = bx - m2.e, dz = bz - m2.s, a = Math.abs(dx), style = U4(seed, Math.floor(bx / 2), Math.floor(bz / 2), 6102) < 0.55 ? "space" : "rings";
    if (!dz) return a === 0 ? "entry" : a % 4 === 2 ? "food" : a % 4 === 0 ? "cine" : "walk";
    if (!dx && Math.abs(dz) === 1) return "rings";
    const q = U4(seed, bx, bz, 6104);
    if (q < 0.1) return "food";
    if (q < 0.17) return "cine";
    if (q < 0.25) return "walk";
    return style;
  }
  function gaps(seed, bx, bz, ax) {
    const A = kindOf2(seed, bx, bz), B = ax ? kindOf2(seed, bx, bz - 1) : kindOf2(seed, bx - 1, bz);
    if (A === "none" || B === "none") return [];
    const r = rand(seed, bx, bz, ax, 6103), oa = isOpenKind(A), ob = isOpenKind(B);
    if (oa && ob) {
      const w3 = A === "entry" || B === "entry" ? 34 : 40;
      return [[120 - w3, 120 + w3]];
    }
    if (oa !== ob) return [[96, 144]];
    if (r() < 0.34) return [[70, 170]];
    const u = r.int(48, 58), v = r.int(160, 170), w2 = r.int(20, 28);
    return r() < 0.22 ? [[108, 108 + w2]] : [[u, u + w2], [v, v + w2]];
  }
  function adopt(seed, bx, bz, P) {
    const key = seed + ":" + bx + ":" + bz;
    if (!plans2.has(key)) plans2.set(key, P);
  }
  function arcadePlan(seed, bx, bz) {
    const key = seed + ":" + bx + ":" + bz;
    let P = plans2.get(key);
    if (P) return P;
    const m2 = mallAt(seed, bx, bz), kind = kindOf2(seed, bx, bz), r = rand(seed, bx, bz, 6105);
    P = { bx, bz, kind, mall: m2, game: kind === "space" || kind === "rings", none: !m2, exits: [], backs: [], cols: [], mach: [], neon: [], lamps: [], signs: [], keep: [], gaps: [], v: Math.floor(r() * 4), top: TOPS[kind] };
    plans2.set(key, P);
    if (plans2.size > 90) plans2.delete(plans2.keys().next().value);
    if (!m2) return P;
    const G3 = P.gaps = [gaps(seed, bx, bz + 1, 1), gaps(seed, bx + 1, bz, 0), gaps(seed, bx, bz, 1), gaps(seed, bx, bz, 0)];
    const kinds = P.next = [kindOf2(seed, bx, bz + 1), kindOf2(seed, bx + 1, bz), kindOf2(seed, bx, bz - 1), kindOf2(seed, bx - 1, bz)];
    P.dead = P.game && r() < 0.16 && !(bx === m2.e && Math.abs(bz - m2.s) === 1) ? 1 : 0;
    G3.forEach((L, s) => {
      for (const [a, b] of L) P.keep.push(s === 0 ? [a - 3, 222, b + 3, 240] : s === 2 ? [a - 3, 0, b + 3, 18] : s === 1 ? [222, a - 3, 240, b + 3] : [0, a - 3, 18, b + 3]);
    });
    if (kind !== "entry") for (let c = 0; c < 4; c++) {
      const sx = c & 1, sz = c >> 1, q = r();
      if (q < 0.13) {
        const w2 = 11, d = 20, x0 = sx ? 240 - w2 : 1, z0 = sz ? 240 - d : 1;
        P.exits.push({ x0, z0, x1: x0 + w2, z1: z0 + d, sx, sz, nz: sz ? 1 : -1, door: sz ? z0 - 1 : z0 + d, dx: x0 + 5.5 });
      } else if (q < 0.13 + (P.game || kind === "food" ? 0.3 : 0.14)) {
        const w2 = 34, d = 26, x0 = sx ? 240 - w2 : 1, z0 = sz ? 240 - d : 1;
        P.backs.push({ x0, z0, x1: x0 + w2, z1: z0 + d, sx, sz, door: sz ? z0 - 1 : z0 + d, dx: x0 + 17, seed: hash(seed, bx, bz, c, 6106) });
      }
    }
    for (const e of P.backs) e.lit = U4(e.seed, 1) < 0.75 ? 1 : 0;
    for (const e of P.exits) {
      e.x = e.dx * PX;
      e.zd = (e.sz ? e.z0 : e.z1) * PX;
      P.keep.push([e.x0 - 3, e.z0 - (e.sz ? 12 : 1), e.x1 + 3, e.z1 + (e.sz ? 0 : 12)]);
    }
    for (const e of P.backs) P.keep.push([e.x0 - 1, e.z0 - (e.sz ? 1 : 1), e.x1 + 1, e.z1 + 1], [e.dx - 6, e.door - 9, e.dx + 6, e.door + 10]);
    if (P.game) hallPlan(P, r);
    else ({ food: foodPlan, walk: walkPlan, entry: entryPlan, cine: cinePlan })[kind](P, r);
    shops(P, kinds, G3);
    {
      const rooms = [...P.exits, ...P.backs], in_ = (x, z, y = 3, R = 0) => y < 3.13 && rooms.some((e) => x > (e.x0 - 1.4) * PX - R && x < (e.x1 + 1.4) * PX + R && z > (e.z0 - 1.4) * PX - R && z < (e.z1 + 1.4) * PX + R);
      const bad = (P.halos || []).filter((q) => in_(q[0], q[1], 2.6, q[2]));
      P.neon = P.neon.filter((n2) => {
        if (bad.some((q) => Math.abs(Math.hypot(n2.a[0] - q[0], n2.a[2] - q[1]) - q[2]) < 0.02 && Math.abs(Math.hypot(n2.b[0] - q[0], n2.b[2] - q[1]) - q[2]) < 0.02)) return false;
        for (const t of [0, 0.25, 0.5, 0.75, 1]) if (in_(n2.a[0] + (n2.b[0] - n2.a[0]) * t, n2.a[2] + (n2.b[2] - n2.a[2]) * t, (n2.a[1] + n2.b[1]) / 2)) return false;
        return true;
      });
      if (P.halos) P.halos = P.halos.filter((q) => !bad.includes(q));
      if (P.stars) P.stars = P.stars.filter((q) => !in_(q[0], q[1], 2.5, 0.25));
      if (P.spots) P.spots = P.spots.filter((q) => !in_(q[0], q[1], 2.9, 0.1));
    }
    return P;
  }
  var L3 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  function tube(P, a, b, c, o = {}) {
    P.neon.push({ a, b, c, cap: 1, r: o.r || 0.013, f: o.f || 0, on: o.on == null ? 1 : o.on, g: o.g == null ? 1 : o.g });
    if (o.w === 0 || o.on === 0) return;
    const l = L3(a, b), n2 = Math.max(1, Math.round(l / (o.step || 2.6)));
    for (let i = 0; i < n2; i++) {
      const k = (i + 0.5) / n2;
      glow(P, (a[0] + (b[0] - a[0]) * k) / PX, (a[2] + (b[2] - a[2]) * k) / PX, c, (o.w || 0.3) * Math.min(1, l / n2 / 2.2), o.R || 34);
    }
  }
  function ring(P, x, y, z, rad, c, o = {}) {
    const n2 = o.n || 20, a0 = o.a0 || 0, a1 = o.a1 == null ? Math.PI * 2 : o.a1;
    let p = null;
    for (let i = 0; i <= n2; i++) {
      const a = a0 + (a1 - a0) * i / n2, q = [x + Math.cos(a) * rad, y, z + Math.sin(a) * rad];
      if (p) P.neon.push({ a: p, b: q, c, ta: [-Math.sin(a - (a1 - a0) / n2), 0, Math.cos(a - (a1 - a0) / n2)], tb: [-Math.sin(a), 0, Math.cos(a)], r: o.r || 0.013, f: o.f || 0, on: o.on == null ? 1 : o.on, g: o.g == null ? 1 : o.g });
      p = q;
    }
    if (o.w && o.on !== 0) glow(P, x / PX, z / PX, c, o.w, o.R || 38);
  }
  function glow(P, x, z, c, w2, R = 34) {
    P.lamps.push({ x, z, c: typeof c === "number" ? HUE[c] : c, w: w2, R });
  }
  var inside2 = (K2, x0, z0, x1, z1) => K2.some((k) => x1 > k[0] && x0 < k[2] && z1 > k[1] && z0 < k[3]);
  var MACH = [{ w: 0.68, d: 0.84, h: 1.8 }, { w: 0.74, d: 0.92, h: 1.9 }, { w: 0.74, d: 1.62, h: 1.86 }, { w: 0.62, d: 1.36, h: 1.72 }];
  var quadOf = (x, z, w2, d, a) => {
    const s = Math.sin(a), c = Math.cos(a);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + c * u * w2 / 2 + s * v * d / 2, z - s * u * w2 / 2 + c * v * d / 2]);
  };
  function meet(A, B, gap = 0.012) {
    for (const P of [A, B]) for (let i = 0; i < 4; i++) {
      const a = P[i], b = P[(i + 1) % 4], nx = b[1] - a[1], nz = a[0] - b[0], l = Math.hypot(nx, nz);
      let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for (const p of A) {
        const v = (p[0] * nx + p[1] * nz) / l;
        a0 = Math.min(a0, v);
        a1 = Math.max(a1, v);
      }
      for (const p of B) {
        const v = (p[0] * nx + p[1] * nz) / l;
        b0 = Math.min(b0, v);
        b1 = Math.max(b1, v);
      }
      if (a1 < b0 + gap || b1 < a0 + gap) return false;
    }
    return true;
  }
  function machine(P, r, x, z, ang, t, n2) {
    const M = MACH[t], s = Math.sin(ang), c = Math.cos(ang), d = M.d / PX / 2 + 0.3, X = x + s * d, Z2 = z + c * d, R = Math.max(M.w, M.d) / PX / 2 * (Math.abs(s * c) > 0.2 ? 0.92 : 1), hx = Math.abs(c) > 0.9 ? M.w / PX / 2 : Math.abs(s) > 0.9 ? M.d / PX / 2 : R, hz = Math.abs(c) > 0.9 ? M.d / PX / 2 : Math.abs(s) > 0.9 ? M.w / PX / 2 : R;
    if (X - hx < 1.2 || Z2 - hz < 1.2 || X + hx > 239.8 || Z2 + hz > 239.8 || inside2(P.keep, X - hx, Z2 - hz, X + hx, Z2 + hz) || P.cols.some((q2) => Math.abs(q2.x - X) < hx + q2.s + 1.2 && Math.abs(q2.z - Z2) < hz + q2.s + 1.2)) return null;
    const me = quadOf(X * PX, Z2 * PX, M.w, M.d, ang);
    for (const o of P.mach) if (Math.abs(o.x - X * PX) < 2.4 && Math.abs(o.z - Z2 * PX) < 2.4 && meet(me, o.me || (o.me = quadOf(o.x, o.z, MACH[o.t].w, MACH[o.t].d, o.a)))) return null;
    const q = { x: X * PX, z: Z2 * PX, a: ang, t, n: n2, on: r() < (P.dead ? 0.16 : 0.8) ? r() < 0.07 ? 2 : 1 : 0, id: P.mach.length, s: Math.floor(r() * 1e3) };
    P.mach.push(q);
    if (q.on) glow(P, X + s * (M.d / PX / 2 + 1.6), Z2 + c * (M.d / PX / 2 + 1.6), GLOWS[n2], t === 3 ? 0.13 : 0.2, 15);
    return q;
  }
  var TYPE = (r) => {
    const q = r();
    return q < 0.36 ? 0 : q < 0.72 ? 1 : q < 0.85 ? 3 : 2;
  };
  function hallPlan(P, r) {
    const { kind } = P, sp = kind === "space";
    for (const x of [60, 120, 180]) for (const z of [60, 120, 180]) if (!(x === 120 && z === 120)) P.cols.push({ x, z, s: 2, k: "sq" });
    const used = /* @__PURE__ */ new Set(), pickG = () => {
      let n2 = Math.floor(r() * GAMES);
      if (used.size > 8) used.clear();
      while (used.has(n2)) n2 = (n2 + 1) % GAMES;
      used.add(n2);
      return n2;
    };
    const run = (x, z, ux, uz, ang, len, t) => {
      let p = 0, k = 0;
      while (p < len) {
        const T = t == null ? 0 : t < 2 ? k % 3 === 2 ? 1 - t : t : t, w2 = MACH[T].w / PX + 0.35;
        if (p + w2 > len) break;
        if (r() > 0.06) machine(P, r, x + ux * (p + w2 / 2), z + uz * (p + w2 / 2), ang, T, pickG());
        p += w2;
        k++;
      }
    };
    for (const [n2, x, z, ux, uz, a] of [[2, 0, 1, 1, 0, 0], [0, 0, 239.9, 1, 0, Math.PI], [3, 1, 0, 0, 1, Math.PI / 2], [1, 239.9, 0, 0, 1, -Math.PI / 2]]) {
      let p = 5 + r() * 4;
      while (p < 232) {
        const l = 16 + r() * 26;
        if (r() < 0.78) run(x + ux * p, z + uz * p, ux, uz, a, Math.min(l, 235 - p), TYPE(r));
        p += l + 5 + r() * 12;
      }
    }
    const lay = P.lay = Math.floor(r() * 4), dbl = (x, z, l, along, t) => {
      if (along) {
        run(x, z + 0.2, 1, 0, 0, l, t);
        run(x, z - 0.2, 1, 0, Math.PI, l, t);
      } else {
        run(x + 0.2, z, 0, 1, Math.PI / 2, l, t);
        run(x - 0.2, z, 0, 1, -Math.PI / 2, l, t);
      }
    };
    if (lay === 0) {
      for (const z of [42, 80, 100, 140, 160, 198]) for (const x of [30, 74, 134, 178]) if (r() < 0.4) dbl(x, z, 22 + r() * 16, 1, TYPE(r));
    } else if (lay === 1) {
      for (const x of [42, 80, 100, 140, 160, 198]) for (const z of [30, 74, 134, 178]) if (r() < 0.4) dbl(x, z, 22 + r() * 16, 0, TYPE(r));
    } else if (lay === 2) {
      for (const [cx, cz] of [[90, 90], [150, 90], [90, 150], [150, 150], [120, 120], [36, 90], [204, 150], [90, 204], [150, 36]]) {
        if (r() < 0.12) continue;
        const t = r() < 0.7 ? 0 : 1, n2 = 8, R = 8.6;
        for (let i = 0; i < n2; i++) if (r() > 0.1) machine(P, r, cx + Math.sin(i / n2 * 6.28319) * (R - MACH[t].d / PX - 0.4), cz + Math.cos(i / n2 * 6.28319) * (R - MACH[t].d / PX - 0.4), i / n2 * 6.28319, t, pickG());
      }
    } else {
      const d = Math.SQRT1_2, s = r() < 0.5 ? 1 : -1;
      for (const [cx, cz] of [[34, 90], [90, 34], [90, 90], [150, 90], [90, 150], [150, 150], [206, 150], [150, 206], [34, 150], [206, 90]]) {
        if (r() < 0.34) continue;
        const l = 25 + r() * 15, t = r() < 0.5 ? 0 : 1, a = s > 0 ? -Math.PI / 4 : Math.PI / 4;
        run(cx - d * l / 2 + Math.sin(a) * 0.6, cz - s * d * l / 2 + Math.cos(a) * 0.6, d, s * d, a, l, t);
        run(cx - d * l / 2 - Math.sin(a) * 0.6, cz - s * d * l / 2 - Math.cos(a) * 0.6, d, s * d, a + Math.PI, l, t);
      }
    }
    if (sp) {
      for (let x = 18; x < 236; x += 34) for (let z = 18; z < 236; z += 34) {
        const o = P.dead ? r() < 0.2 : r() < 0.74, b = r() < 0.16 ? BLU : PURP, al = (Math.round(x / 34) + Math.round(z / 34)) % 2, f = r() < 0.06 ? 1 + Math.floor(r() * 90) : 0, y = 3.02;
        tube(P, [x * PX - (al ? 0.6 : 0), y, z * PX - (al ? 0 : 0.6)], [x * PX + (al ? 0.6 : 0), y, z * PX + (al ? 0 : 0.6)], b, { on: o ? 1 : 0, f, w: 0.95, r: 0.019, R: 45, fix: 1 });
        P.neon[P.neon.length - 1].fix = al ? 1 : 2;
      }
      P.stars = [];
      for (let i = 0; i < 26; i++) {
        const x = 12 + r() * 216, z = 12 + r() * 216;
        if (P.cols.some((q) => Math.hypot(q.x - x, q.z - z) < 7)) continue;
        P.stars.push([x * PX, z * PX, r() < 0.8 ? 1 : 0]);
        if (r() < 0.5) glow(P, x, z, BLU, 0.16, 16);
      }
    } else {
      for (const [x, z] of [[90, 90], [150, 90], [90, 150], [150, 150], [30, 120], [210, 120], [120, 30], [120, 210], [30, 30], [210, 210], [30, 210], [210, 30]]) {
        if (r() < (P.dead ? 0.72 : 0.26)) continue;
        const R = 1 + r() * 0.7, c = r() < 0.62 ? CYAN : r() < 0.5 ? MAG : PURP;
        ring(P, x * PX, 2.62, z * PX, R, c, { n: 26, r: 0.024, w: 1.05, R: 45, f: r() < 0.08 ? 1 + Math.floor(r() * 90) : 0 });
        (P.halos = P.halos || []).push([x * PX, z * PX, R]);
      }
      P.spots = [];
      for (let i = 0; i < 14; i++) {
        const x = 14 + r() * 212, z = 14 + r() * 212, c = r() < 0.7 ? MAG : AMB;
        if (P.cols.some((q) => Math.hypot(q.x - x, q.z - z) < 7)) continue;
        P.spots.push([x * PX, z * PX, c]);
        glow(P, x, z, c, 0.4, 26);
      }
    }
  }
  var FCOL = [[56, 98], [120, 98], [184, 98], [56, 142], [120, 142], [184, 142]];
  function foodPlan(P, r) {
    for (const [x, z] of FCOL) {
      P.cols.push({ x, z, s: 2.9, k: "rd", r: 0.56 });
      for (const y2 of [2.36, 2.52]) ring(P, x * PX, y2, z * PX, 0.66, YEL, { n: 22, r: 0.012, w: y2 > 2.4 ? 0.34 : 0, R: 26 });
    }
    P.vend = [r() < 0.5, 0, r() < 0.5, 0].map((v) => v ? 1 : 0);
    for (const n2 of [0, 2]) if (!P.vend[n2]) for (const [a, b] of [[14, 44], [196, 226]]) P.keep.push(n2 ? [a - 2, 0, b + 2, 12] : [a - 2, 228, b + 2, 240]);
    P.steps = [];
    P.slabs = [];
    const f = P.v & 1 ? -1 : 1, E = 27 * PX / 2, y = 3.33;
    for (const s of [0, 1]) {
      const n2 = s ? -1 : 1, L = [];
      for (let i = 0; i < 7; i++) {
        const x = 26 + i * 27, k = f > 0 ? i : 6 - i, z = s ? 220 - k * 11 : 20 + k * 11, X = x * PX, zz = z * PX, on = r() < 0.94 ? 1 : 0, o = { x: X, z: zz, w: 3.7, d: 2.2, n: n2, on, e: zz - n2 * 1.52, x0: i ? X - E : 0.2, x1: i < 6 ? X + E : 48 };
        P.steps.push(o);
        L.push(o);
        if (on) glow(P, x, z, CYAN, 0.66, 36);
        const fl = r() < 0.05 ? 40 : 0;
        o.pk = r() < 0.95 ? 1 : 0;
        tube(P, [o.x0 + 0.06, y, o.e + n2 * 0.07], [o.x1 - 0.06, y, o.e + n2 * 0.07], PINK, { on: o.pk, w: 0.48, r: 0.017, R: 45, step: 3, f: fl });
      }
      for (let i = 0; i < 6; i++) {
        const a = L[i], b = L[i + 1], x = a.x1, lo = Math.min(a.e, b.e), hi = Math.max(a.e, b.e), side = (n2 > 0 ? a.e > b.e : a.e < b.e) ? 1 : -1;
        tube(P, [x + side * 0.07, y, lo + 0.1], [x + side * 0.07, y, hi - 0.1], PINK, { on: a.pk, w: 0, r: 0.017 });
      }
      P.slabs.push({ n: n2, L });
    }
    for (const [x, z] of [[120, 120], [40, 120], [200, 120]]) glow(P, x, z, [0.78, 0.6, 0.92], 0.46, 45);
  }
  var HOLE = { x0: 109, z0: 98, x1: 131, z1: 142 };
  function walkPlan(P, r) {
    for (const x of [66, 174]) for (const z of [66, 174]) P.cols.push({ x, z, s: 3, k: "rd", r: 0.6 });
    P.hole = HOLE;
    P.keep.push([HOLE.x0 - 3, HOLE.z0 - 7, HOLE.x1 + 3, HOLE.z1 + 3]);
    const cx = 24, cz = 24;
    for (let i = 0; i < 5; i++) ring(P, cx, 3.62 + i * 0.2, cz, 5.2, CYAN, { n: 40, r: 0.016, w: 0 });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * 6.28319;
      glow(P, 120 + Math.cos(a) * 28, 120 + Math.sin(a) * 28, CYAN, 0.4, 36);
    }
    P.waves = [];
    for (const s of [0, 1, 2, 3]) for (const [a, b] of [[44, 78], [162, 196]]) {
      if (P.gaps[s].some((g) => g[1] > a - 2 && g[0] < b + 2) || P.keep.some((k) => k.length === 4 && s === 0 && k[3] > 236 && k[0] < b && k[2] > a && k[1] < 218)) continue;
      P.waves.push({ s, a, b });
      const pt = (u, y, o) => {
        const t = u * PX;
        return s === 0 ? [t, y, 48 - o] : s === 2 ? [t, y, 0.2 + o] : s === 1 ? [48 - o, y, t] : [0.2 + o, y, t];
      };
      let p = null;
      const n2 = 14;
      for (let i = 0; i <= n2; i++) {
        const u = a + (b - a) * i / n2, q = pt(u, 1.62 + Math.sin(i / n2 * 6.28319 * (P.v & 1 ? 1 : -1)) * 0.42 + i / n2 * 0.5, 0.16);
        if (p) tube(P, p, q, PINK, { w: i % 3 === 1 ? 0.46 : 0, r: 0.015, R: 34 });
        p = q;
      }
      for (let i = 0; i < 4; i++) {
        const u = a + 4 + i * (b - a - 8) / 3.4;
        tube(P, pt(u - 2.5, 2.92, 0.3), pt(u + 3.5, 2.92, 0.3), i % 2 ? WHI : CYAN, { w: 0.22, r: 0.012, R: 26 });
      }
    }
    for (const [a, b] of [[[2.52, 2.52], [45.68, 2.52]], [[45.68, 2.52], [45.68, 45.68]], [[45.68, 45.68], [2.52, 45.68]], [[2.52, 45.68], [2.52, 2.52]]]) tube(P, [a[0], 4.36, a[1]], [b[0], 4.36, b[1]], PINK, { w: 0.42, r: 0.017, R: 40, step: 5.4 });
    P.lean = [];
    for (const s of [0, 1, 2, 3]) for (const [u, d] of [[40, 1], [200, -1]]) {
      if (P.gaps[s].some((g) => g[0] < u + 7 && g[1] > u - 7) || r() < 0.3) continue;
      const a = wallOf(s, u * PX - d * 0.55, 3.95, 0.16), b = wallOf(s, u * PX + d * 0.35, 0.62, 0.16);
      if ([...P.exits, ...P.backs].some((e) => b[0] / PX > e.x0 - 3 && b[0] / PX < e.x1 + 3 && b[2] / PX > e.z0 - 3 && b[2] / PX < e.z1 + 3)) continue;
      const c = r() < 0.6 ? PINK : CYAN;
      tube(P, a, b, c, { w: 0.34, r: 0.018, R: 30 });
      P.lean.push([s, u * PX + d * 0.35, c]);
    }
    {
      let i = 0;
      for (const [x, z, al] of [[24, 11.4, 0], [24, 36.8, 0], [12.4, 24, 1], [35.6, 24, 1]]) {
        i++;
        if (r() < 0.3) continue;
        const c = [PINK, YEL, CYAN, GRN][(P.v + i) % 4];
        isle(P, x, z, al ? 1.6 : 2.8, al ? 2.8 : 1.6, 1, [4, 7, 3, 7][(P.v + i) % 4], c);
      }
    }
    for (const [x, z] of [[40, 120], [200, 120], [120, 40], [120, 200], [40, 40], [200, 200], [40, 200], [200, 40]]) glow(P, x, z, r() < 0.5 ? [1, 0.56, 0.74] : [0.86, 0.62, 0.92], 0.4, 45);
  }
  function entryPlan(P, r) {
    for (const x of [44, 84, 156, 196]) for (const z of [62, 178]) P.cols.push({ x, z, s: 3, k: "rd", r: 0.62 });
    P.big = 1;
    for (const n2 of [1, -1]) {
      const z = n2 > 0 ? 0.34 : 47.86;
      for (let i = 0; i < 9; i++) {
        const y = 3.62 + i * 0.266, out = 8.4, inn = i < 1 || i > 7 ? 0 : 4.7;
        if (!inn) tube(P, [24 - out, y, z], [24 + out, y, z], RED, { w: i ? 0 : 0.5, r: 0.013, R: 45, step: 3.5 });
        else for (const s of [-1, 1]) tube(P, [24 + s * inn, y, z], [24 + s * out, y, z], i % 2 ? RED : AMB, { w: i === 4 ? 0.3 : 0, r: 0.012, R: 45, step: 4 });
      }
      for (const x of [-5.4, -1.8, 1.8, 5.4]) tube(P, [24 + x, 0.1, z + n2 * 0.04], [24 + x, 3, z + n2 * 0.04], WHI, { w: 0.3, r: 0.02, R: 26 });
      for (const x of [96, 120, 144]) glow(P, x, n2 > 0 ? 9 : 231, RED, 0.7, 45);
    }
    for (const [x, z] of [[60, 120], [120, 120], [180, 120], [60, 60], [180, 60], [60, 180], [180, 180], [24, 24], [216, 24], [24, 216], [216, 216], [120, 70], [120, 170]]) glow(P, x, z, [1, 0.27, 0.1], 0.42, 45);
  }
  var CIRC = [[-3.3, -2.2, 1.5, CYAN], [-1.2, -1, 1.9, CYAN], [1.6, -2.4, 1.1, PURP], [2.9, 0.6, 1.7, CYAN], [0.3, 2, 1.2, PURP], [-2.8, 2.1, 1.35, YEL], [4.3, 2.8, 0.9, PURP], [-4.6, 0.1, 0.8, PURP]];
  function cinePlan(P, r) {
    for (const x of [70, 170]) for (const z of [70, 170]) {
      P.cols.push({ x, z, s: 2.4, k: "rd", r: 0.46 });
      for (const y of [4.6, 4.86]) ring(P, x * PX, y, z * PX, 0.6, PURP, { n: 20, r: 0.016, w: y > 4.7 ? 0.5 : 0, R: 34 });
    }
    isle(P, 24, 24, 6.4, 2.6, 0, 1, YEL);
    for (const [cx, cz] of [[24, 24], [24, 8.6], [24, 39.4], [8.6, 24], [39.4, 24]]) for (const [i, [x, z, R, c]] of CIRC.entries()) ring(P, cx + x, 5.22 - i * 0.034, cz + z, R, c, { n: 22, r: 0.012, w: R > 1.4 ? 0.34 : 0.16, R: 36 });
    const Y = [[3.36, PURP], [3.86, YEL], [4.24, PURP], [2.66, CYAN], [2.58, AMB]];
    for (const s of [0, 1, 2, 3]) {
      const L = P.gaps[s];
      for (const [y, c] of Y) {
        const E = y < 3.1 ? [[1, ...L[0] ? [L[0][0] - 2] : [239]], ...L[0] ? [[L[0][1] + 2, 239]] : []] : [[1, 239]];
        for (const [a, b] of E) {
          const o = y < 3 ? 0.1 : 0.34, p = (u) => s === 0 ? [u * PX, y, 48 - o] : s === 2 ? [u * PX, y, 0.2 + o] : s === 1 ? [48 - o, y, u * PX] : [0.2 + o, y, u * PX];
          tube(P, p(a), p(b), c, { w: y === 3.86 ? 0.26 : y === 4.24 ? 0.32 : 0, r: 0.013, R: 40, step: 4.4 });
        }
      }
    }
  }
  function isle(P, x, z, w2, d, t, n2, c) {
    const X = x / PX, Z2 = z / PX, W2 = w2 / PX / 2, D = d / PX / 2;
    if (P.keep.some((k) => X + W2 + 3 > k[0] && X - W2 - 3 < k[2] && Z2 + D + 3 > k[1] && Z2 - D - 3 < k[3]) || P.cols.some((k) => Math.abs(k.x - X) < W2 + 7 && Math.abs(k.z - Z2) < D + 7)) return;
    (P.isles = P.isles || []).push({ x, z, w: w2, d, t, n: n2, c });
    P.keep.push([X - W2 - 6, Z2 - D - (t ? 6 : 15), X + W2 + 6, Z2 + D + (t ? 6 : 15)]);
    const y = t ? 2.3 : 2.4, a = w2 / 2 + 0.2, b = d / 2 + 0.2;
    for (const [p, q] of [[[-a, -b], [a, -b]], [[a, -b], [a, b]], [[a, b], [-a, b]], [[-a, b], [-a, -b]]]) for (const [h, k, g] of [[y - 0.02, c, 0.5], [y + 0.66, t ? c : PURP, 0]]) tube(P, [x + p[0], h, z + p[1]], [x + q[0], h, z + q[1]], k, { w: g, r: 0.014, R: 26, step: 3 });
  }
  var NAMES = 6;
  function shops(P, kinds, G3) {
    if (P.game || P.kind === "entry") return;
    for (let s = 0; s < 4; s++) if (G3[s].length && kinds[s] !== "none" && kinds[s] !== "entry" && kinds[s] !== P.kind && !(kinds[s] === "walk" && P.kind !== "cine" && P.kind !== "food")) {
      if (kinds[s] === "walk") continue;
      const to = { food: 8, cine: 9 }[kinds[s]], z = 0.06, h = 3.48, at = [[24, 48 - z], [48 - z, 24], [24, 0.2 + z], [0.2 + z, 24]][s];
      P.signs.push({ s, x: at[0], z: at[1], y: h, n: to || hash(P.bx, P.bz, s, 6107) % NAMES, c: to === 8 ? PINK : to === 9 ? CYAN : [PINK, CYAN, YEL, GRN, PURP, AMB][hash(P.bx, P.bz, s, 6108) % 6] });
    }
  }
  var wallOf = (s, u, y, o) => s === 0 ? [u, y, 48 - o] : s === 2 ? [u, y, 0.2 + o] : s === 1 ? [48 - o, y, u] : [0.2 + o, y, u];

  // src/gfx/arcademat.js
  var v3 = (c) => `vec3(${c.map((v) => v.toFixed(3)).join(", ")})`;
  var HUES = `const vec3 HU[10] = vec3[10](${HUE.map(v3).join(", ")});`;
  var COMMON3 = (
    /* glsl */
    `uniform sampler2D tM; ${HUES}
vec3 hue(float i) { return HU[int(clamp(i + .5, 0., 9.))]; }
float rn(float n) { return fract(sin(n * 91.345) * 47453.545); }
// a tube that is dying: long steady, then a stutter
float flick(float f) { if (f < .5) return 1.; float t = uTime * (.7 + rn(f) * .5) + f * 13.7, a = floor(t * 14.), s = floor(t * .31); return rn(s + f) > .45 ? 1. : mix(.12, 1., step(.42, rn(a + f))); }
vec3 up(vec2 p, float soft) { vec3 t = texture2D(uSM, (p + uBase) / SPAN).rgb; return t * t * 2.2 * gOut; }          // the tubes over a place, from below
`
  );
  var END2 = (
    /* glsl */
    `
  vec3 c = col * LAMP * L * ao * shade * 1.55; c += (col + gloss * .04) * torch(vP, N); c += spec * gOut; c += glow * uPow; float LL = L + dot(glow, vec3(.3));
  gl_FragColor = vec4(grain(finish(c, vD, vP, min(1.5, LL)), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`
  );
  var SKIN = (
    /* glsl */
    `
vec3 skin(float k, float al, float y, vec3 n, vec3 m, vec3 m2, inout vec3 N, inout float gloss, inout vec3 glow, sampler2D tW) {
  vec3 col = vec3(.02); vec3 tg = vec3(n.z, 0., -n.x);
  if (k < 40.5) { // space: midnight blue, a band of stars in black light paint
    col = vec3(.030, .032, .085) * (.7 + .6 * m.g); if (y < .95) { col = vec3(.016, .015, .030) * (.8 + .5 * m2.g); gloss = .35; float g = abs(fract(al / .6) - .5); if (g > .490) col *= .3; } if (abs(y - .97) < .022) { col = vec3(.25); gloss = .7; }
    vec2 u = vec2(al, y) / .42, id = floor(u); vec2 q = fract(u) - .5 + (vec2(hash12(id), hash12(id + 7.)) - .5) * .55; float h = hash12(id + 3.), r = length(q); float s = h > .62 && y > 1.05 ? smoothstep(.055, .030, r * (1. + .9 * abs(sin(atan(q.y, q.x) * 2.5)))) : 0.; glow += hue(floor(hash12(id + 9.) * 9.9)) * s * .26 * gOut; }
  else if (k < 41.5) { // rings: black paint over brick, one line that shines
    vec2 u = vec2(al + step(.5, fract(y / .30)) * .15, y) / vec2(.30, .15); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(.30, .15); float mo = smoothstep(.010, .004, min(e.x, e.y)); col = mix(vec3(.030, .026, .034) * (.7 + .6 * hash12(floor(u))), vec3(.012), mo) * (.7 + .6 * m2.g); gloss = .16 * (1. - mo); N = normalize(n + (tg * (hash12(floor(u) + 2.) - .5) + vec3(0., hash12(floor(u) + 5.) - .5, 0.)) * .06);
    float w = y - 1.34 - .10 * sin(al * 1.7) - .05 * sin(al * 4.1 + 1.); glow += vec3(.10, .85, .60) * (exp(-w * w * 5200.) * .34 + exp(-w * w * 160.) * .02) * gOut; float w2 = w - .11; glow += vec3(.95, .12, .62) * (exp(-w2 * w2 * 5200.) * .26) * gOut; }
  else if (k < 42.5) { // food court: pale paint above a dark dado
    col = vec3(.46, .42, .46) * (.86 + .24 * m.g); if (y < .92) { col = vec3(.030, .028, .034) * (.8 + .4 * m2.g); gloss = .5; float g = abs(fract(al / 1.2) - .5); if (g > .4955) col *= .25; } if (abs(y - .94) < .030) { col = vec3(.34, .33, .35); gloss = .8; } if (y > 2.52 && y < 2.60) { col = vec3(.05); } }
  else if (k < 43.5) { // concourse: laminated panels, lilac and rose
    vec2 u = vec2(al, y) / vec2(1.2, 1.035); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(1.2, 1.035); float h = hash12(floor(u) + 4.); col = mix(vec3(.50, .42, .50), vec3(.60, .46, .48), step(.62, h)) * (.90 + .16 * m.g); col *= 1. - .6 * smoothstep(.006, .003, min(e.x, e.y)); gloss = .45; if (y < .15) col = vec3(.05); }
  else if (k < 44.5) { // entrance: brown stone, ribs of shadow
    vec2 u = vec2(al + step(.5, fract(y / 1.24)) * .6, y) / vec2(1.2, .62); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(1.2, .62); col = vec3(.34, .245, .19) * (.72 + .4 * m2.g) * (.90 + .16 * hash12(floor(u))); col *= 1. - .5 * smoothstep(.008, .003, min(e.x, e.y)); gloss = .35; }
  else if (k < 45.5) { // cinema: blue grey, a carpet halfway up
    col = vec3(.25, .245, .33) * (.86 + .24 * m.g); if (y < .82) { col = vec3(.045, .030, .080) * (.7 + .6 * m2.r); } if (abs(y - .84) < .022) { col = vec3(.40, .39, .42); gloss = .8; } if (y > 3.3) col *= .72; }
  else { // staff: painted block, a green stripe
    vec2 u = vec2(al + step(.5, fract(y / .40)) * .2, y) / vec2(.40, .20); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(.40, .20); col = (y < 1.3 ? vec3(.17, .25, .21) : vec3(.50, .51, .45)) * (.80 + .3 * m.g); col *= 1. - .30 * smoothstep(.012, .004, min(e.x, e.y)); gloss = .25; if (abs(y - 1.3) < .02) col = vec3(.05, .08, .06); }
  return col; }`
  );
  function arcadeTrim(t) {
    const rings = CIRC.map(([x, z, R, c]) => `vec4(${[x, z, R, c].map((v) => v.toFixed(2)).join(", ")})`).join(", ");
    return make({
      d: { ARCM: 1 },
      vs: `varying vec3 vP, vL, vN; varying float vD, vK; attribute float kind; varying vec2 vUv; void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
      u: { tM: { value: t.macro }, tA: { value: t.arc_art_c }, tS: { value: t.arc_sign }, tC0: { value: t.arc_car0_c }, tC1: { value: t.arc_car1_c }, tU: { value: t.arc_mur_c }, tC: { value: t.carpet_c }, tW: { value: t.wall_c } },
      fs: "varying vec2 vUv;" + COMMON3 + "uniform sampler2D tA, tS, tC0, tC1, tU, tC, tW;" + SKIN + /* glsl */
      `
const vec4 CI[8] = vec4[8](${rings});
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a, q = p - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float ln(float d, float w) { return smoothstep(w, w * .35, abs(d)); }
// the red sign over the way in, as the floor sees it. p: a point on its wall: along it, height
vec3 sign0(vec2 p, float s) { vec3 o = vec3(0.); vec2 u = vec2(p.x / 7.7 + .5, (p.y - 3.46) / 1.925); if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) { vec3 t = texture2D(tS, vec2(u.x, .75 + u.y * .25), s).rgb; o += vec3(1.7, .30, .20) * t.r + vec3(1., .10, .06) * t.g * .9; }
  if (abs(p.x) < 8.4 && p.y > 3.5 && p.y < 5.9) { float r = abs(fract((p.y - 3.62) / .266 + .5) - .5) * .266; float side = abs(p.x) > 4.7 || p.y < 3.75 || p.y > 5.6 ? 1. : 0.; o += vec3(1., .16, .08) * exp(-r * r * 900. / (1. + s)) * side * .8; } for (float i = -1.5; i < 2.; i += 1.) { float d = abs(p.x - i * 3.6); if (p.y < 3. && d < .4) o += vec3(1., .84, .70) * exp(-d * d * 260. / (1. + s * .5)) * .8; } return o; }
void main() {
  vec3 n = normalize(vN), N; if (!gl_FrontFacing) n = -n; N = n; float k = floor(vK + .001), tn = floor(fract(vK + .001) * 10. + .1), gloss = .1, ao = 1., shade = 1.; vec4 l = lightAt(vP.xz + n.xz * .14); float L = l.x; vec2 u = vUv; vec3 col = vec3(.02), glow = vec3(0.), spec = vec3(0.), V = normalize(vP - cameraPosition), R; vec3 m = texture2D(tM, vP.xz * .083 + vP.y * .1).rgb, m2 = texture2D(tM, (abs(n.y) > .5 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * .6).rgb; vec2 h; float t0 = max(.02, vP.y);
  if (k < .5) { col = vec3(.022, .020, .026) * (.8 + .5 * m2.g); gloss = .45; }                                                                             // black paint
  else if (k < 1.5) { col = vec3(.40, .40, .43) * (.7 + .4 * m2.g); gloss = 1.4; }                                                                             // steel
  else if (k < 3.5) { // the two carpets: what is drawn on them shines in black light
    bool sp = k < 2.5; vec3 q = sp ? texture2D(tC0, vP.xz / 3.1).rgb : texture2D(tC1, vP.xz / 4.6).rgb; float w = smoothstep(.50, .95, m.g + .3 * m.b); q = mix(q, vec3(dot(q, vec3(.33))) * .8, w * .45); col = q * 1.1 + (sp ? vec3(.016, .016, .085) : vec3(.016, .013, .017)); float uv = L * (gTint.b * 1.0 + gTint.r * .28); glow += q * q * (sp ? 1.35 : 1.7) * uv * 3.0 + q * .014 * gOut; col *= .85 + .3 * m2.g; col *= mix(1., .55, smoothstep(.66, .9, m.b * .8 + m2.b * .3)); gloss = 0.; }
  else if (k < 4.5) { // food court: small pinwheels of white and grey, polished by many shoes
    vec2 g = vP.xz / .30, f = fract(g); float d = step(f.x, .34) * step(f.y, .34), e = step(.34, f.x) * step(f.y, .34) * step(f.x, .67), a = step(f.x, .34) * step(.34, f.y) * step(f.y, .67); col = mix(vec3(.60, .57, .60), vec3(.16, .155, .18), max(d, max(e * .8, a * .8))); vec2 j = abs(fract(g * 3.) - .5); col *= 1. - .35 * smoothstep(.47, .495, max(j.x, j.y)); col *= .74 + .36 * m.g; gloss = .85; }
  else if (k < 5.5) { // concourse: tiles laid across, bands of rose, grey and blue
    mat2 rt = mat2(.7071, -.7071, .7071, .7071); vec2 q = rt * vP.xz, g = q / .30, id = floor(g); float b = mod(floor(id.x / 4.) + floor(id.y / 6.), 4.); float hh = hash12(id); col = b < .5 ? vec3(.62, .54, .56) : (b < 1.5 ? vec3(.50, .36, .38) : (b < 2.5 ? vec3(.24, .22, .27) : vec3(.44, .44, .54))); col = mix(col, vec3(.63, .57, .56), step(.60, hh) * .8) * (.88 + .16 * hash12(id + 5.)); vec2 e = abs(fract(g) - .5); col *= 1. - .45 * smoothstep(.478, .492, max(e.x, e.y)); col *= .78 + .32 * m.g; gloss = 1.1; N = normalize(n + (vec3(hash12(id + 2.), 0., hash12(id + 3.)) - .5) * .012); }
  else if (k < 6.5) { // entrance: a mosaic of small stones under old wax
    vec2 g = vP.xz / .10, id = floor(g); vec2 q = abs(fract(vP.xz / .8) - .5); float d = step(q.x + q.y, .30) + step(abs(q.x - q.y), .04); col = mix(vec3(.34, .22, .16), vec3(.17, .085, .060), clamp(d, 0., 1.)) * (.75 + .5 * hash12(id)); vec2 e = abs(fract(g) - .5); col *= 1. - .4 * smoothstep(.42, .48, max(e.x, e.y)); col *= .8 + .3 * m.g; gloss = 1.7; N = normalize(n + (vec3(m2.r, 0., m2.b) - .5) * .020 + (vec3(hash12(id), 0., hash12(id + 3.)) - .5) * .010); }
  else if (k < 7.5) { // cinema: pale terrazzo, dark red squares scattered in it
    vec2 g = vP.xz / .60, id = floor(g); float s = hash12(id + 11.); vec2 q = abs(fract(g) - .5); col = vec3(.50, .47, .48) * (.84 + .30 * hash12(floor(vP.xz / .018))) ; if (s > .82 && max(q.x, q.y) < .25) col = vec3(.22, .055, .060); col *= 1. - .30 * smoothstep(.488, .496, max(q.x, q.y)); col *= .8 + .3 * m.g; gloss = 1.05; }
  else if (k < 8.5) { // ceiling of the space halls: dark blue boards that shine a little
    vec2 g = vP.xz / .62, e = abs(fract(g) - .5); col = vec3(.022, .024, .060) * (.7 + .6 * hash12(floor(g))); float r = smoothstep(.478, .490, max(e.x, e.y)); col = mix(col, vec3(.06, .06, .09), r); vec3 q = up(vP.xz, 1.); spec += q * .10; R = reflect(V, n); vec4 fl = lightAt(vP.xz + R.xz / max(.08, -R.y) * 2.4); spec += fl.x * gTint * .035; }
  else if (k < 9.5) { col = vec3(.012, .012, .014) * (.6 + .8 * m2.g); spec += up(vP.xz, 1.) * .05; }                                                          // black, somewhere up there
  else if (k < 10.5) { // plaster: takes on every colour
    col = vec3(.50, .47, .50) * (.86 + .18 * m.g); vec2 g = vP.xz / 1.2, e = abs(fract(g) - .5); if (tn > .5) col *= 1. - .22 * smoothstep(.492, .497, max(e.x, e.y)); spec += up(vP.xz, 1.) * .55 * col; shade = .85; }
  else if (k < 11.5) { float f = flick(floor(u.x + .5)), c0 = .55 + .45 * abs(dot(V, n)); glow = (hue(tn) * 2.6 + vec3(.85) * c0) * f * u.y * gOut + vec3(.05) * (1. - u.y); col = vec3(.30); }                // a tube
  else if (k < 12.5) { // a face lit by a tube that runs along it; u.y: how far from the tube, u.x: does it burn
    col = vec3(.50, .46, .50) * (.88 + .16 * m.g); float d = u.y; vec3 hh = hue(tn); hh = mix(hh, hh * hh, .5); glow = hh * (.95 / (1. + d * d * 26.) + .22 / (1. + d * 1.6)) * u.x * gOut * (.88 + .16 * m.g); shade = .16; }
  else if (k < 13.5) { // a poster with light behind it (tn 0), or only paper (tn 1)
    vec3 q = texture2D(tA, u).rgb; if (tn < .5) { col = vec3(0.); glow = q * 1.10 * gOut + q * .02; gloss = .5; } else { col = q * .9; gloss = .12; } }
  else if (k < 14.5) { vec3 q = texture2D(tS, u).rgb; col = vec3(.022, .020, .026) * (.8 + .5 * m2.g) + q.b * .05; vec3 H = hue(tn); glow = (H * q.g * .85 + (H * 1.7 + vec3(.75)) * q.r) * gOut; glow *= smoothstep(.0, .06, max(q.g, q.r)); }          // letters of light
  else if (k < 15.5) { col = texture2D(tU, u).rgb * (.80 + .3 * m.g); gloss = .06; glow = col * .035 * gOut; }                                                    // a mural
  else if (k < 16.5) { // the mirrored ceiling of the cinema: the rings again, further up, and the floor upside down
    vec2 g = vP.xz / .60, id = floor(g), e = abs(fract(g) - .5); vec3 nn = normalize(n + (vec3(hash12(id), 0., hash12(id + 4.)) - .5) * .05); R = reflect(V, nn); vec2 q = vL.xz + R.xz / max(.10, -R.y) * .22 - V.xz * 0.; vec3 a = vec3(0.); vec2 cm = q - 24., ac = abs(cm); if (max(ac.x, ac.y) > 7.7) cm -= ac.x > ac.y ? vec2(sign(cm.x) * 15.4, 0.) : vec2(0., sign(cm.y) * 15.4); for (int i = 0; i < 8; i++) { float d = abs(length(cm - CI[i].xy) - CI[i].z); a += hue(CI[i].w) * (exp(-d * d * 2600.) * 1.8 + exp(-d * 9.) * .16); }
    float down = 5.2 / max(.12, -R.y); vec4 fl = lightAt(vP.xz + R.xz * min(down, 14.)); col = vec3(0.); glow = a * .62 * gOut + fl.x * gTint * vec3(.50, .47, .50) * .34; glow *= 1. - .75 * smoothstep(.484, .494, max(e.x, e.y)); }
  else if (k < 17.5) { col = (tn < .5 ? vec3(.36, .35, .41) : (tn < 1.5 ? vec3(.60, .56, .58) : (tn < 2.5 ? vec3(.40, .29, .22) : vec3(.05, .05, .06)))) * (.86 + .22 * m2.g); gloss = tn < .5 ? 1.0 : .4; ao = 1. - .4 * exp(-vP.y / .12); spec += up(vP.xz + n.xz * 1.2, 1.) * .35 * (.1 + col); }          // columns
  else if (k < 18.5) { col = vec3(.075, .078, .085) * (.7 + .6 * m2.g); gloss = .5; float w = sin(u.x * 46.); N = normalize(n + vec3(0., 0., 0.) + w * .2 * vec3(n.z, 0., -n.x)); }                                    // ducts
  else if (k < 19.5) { vec3 q = texture2D(tS, vec2(u.x * .5, .125 + u.y * .125)).rgb; col = vec3(.09, .008, .006); glow = mix(vec3(.12, .003, .0), vec3(2.0, .30, .16), q.r) * max(gOut, .5); }                 // EXIT
  else if (k < 20.5) { col = skin(40. + tn, abs(n.x) > .5 ? vL.z : vL.x, vP.y, n, m, m2, N, gloss, glow, tW); }                                            // the walls above three metres
  else if (k < 21.5) { col = vec3(.03); gloss = 1.; R = reflect(V, normalize(n + (m2 - .5) * .05)); vec4 fl = lightAt(vP.xz + R.xz * 2.2); spec = fl.x * gTint * .55 * (.8 + .4 * m.g) + up(vP.xz + R.xz * 1.5, 1.) * .4; glow += hue(1.) * exp(-u.y * 3.) * .10 * u.x; }       // slanted mirrors
  else if (k < 22.5) { col = texture2D(tC, u).rgb; gloss = 0.; } else if (k < 23.5) { col = vec3(.55, .54, .47) * (.8 + .3 * m.g); vec2 g = vP.xz / .6, e = abs(fract(g) - .5); col *= 1. - .5 * smoothstep(.478, .49, max(e.x, e.y)); }          // the way out; the staff's ceiling
  else if (k > 25.5) { // a shop that has its shutter down
    float y = u.y / .085, f = fract(y); col = vec3(.20, .20, .215) * (.70 + .45 * m2.g) * (.62 + .55 * f); N = normalize(n + vec3(0., (f - .5) * 1.1, 0.)); gloss = .55; col *= mix(1., .55, smoothstep(.70, .92, m.b * .7 + m2.r * .4)); if (abs(fract(u.x / 1.6) - .5) > .485) col *= .5; }
  else if (k < 24.5) { glow = hue(tn) * 1.5 * u.y * gOut; col = vec3(.4); }                                                                                      // a lamp glass
  else { col = vec3(.30, .30, .31) * (.7 + .4 * m2.g); vec2 g = vP.xz / .30, e = abs(fract(g) - .5); col *= 1. - .3 * smoothstep(.47, .49, max(e.x, e.y)); gloss = .4; }   // staff floor
  if (n.y > .7 && gloss > .7 && k > 3.5 && k < 7.5) { // polished floors: what hangs above, and what stands at their edges
    R = reflect(V, N); float fr = .035 + .75 * pow(1. - max(0., -dot(V, N)), 4.); float H = k < 4.5 ? 3.4 : (k < 5.5 ? 3.9 : (k < 6.5 ? 6.8 : 5.1)); float t = H / max(.05, R.y); vec2 q = vP.xz + R.xz * min(t, 26.); spec += up(q, 1.) * fr * gloss * 2.0 * smoothstep(30., 8., t); vec4 fl = lightAt(vP.xz + R.xz * 1.4); spec += fl.x * gTint * fr * gloss * .42; lightAt(vP.xz);
    if (k > 5.5 && k < 6.5) { float tz = R.z < 0. ? (vL.z - .34) / max(1e-3, -R.z) : (47.86 - vL.z) / max(1e-3, R.z); vec2 p = vec2(vL.x + R.x * tz - 24., R.y * tz); p.x *= R.z < 0. ? 1. : -1.; p += (m2.rg - .5) * vec2(.02, .09) * min(tz, 20.) * .10; float so = clamp(tz * .055, 0., 2.2); spec += sign0(p, so) * (.10 + 1.1 * fr) * .95; } }
  else if (gloss > .3 && n.y < .7) { R = reflect(V, N); float fr = pow(1. - abs(dot(V, N)), 4.); spec += L * gTint * gloss * (.025 + .35 * fr); }
  gTint = vec3(1.); L = lightAt(vP.xz + n.xz * .14).x;
` + END2,
      m: { side: DoubleSide }
    });
  }
  function haloMat() {
    return make({
      d: { ARCM: 1 },
      vs: `attribute vec3 to; attribute vec3 at; varying vec3 vP, vL, vN, vC; varying float vD, vK, vF, vS; varying vec2 vUv; void main() { vC = at; vUv = uv; vK = 0.; vN = vec3(0., 1., 0.); vL = position; vec4 w = modelMatrix * vec4(position, 1.); vec3 e = cameraPosition - w.xyz; vec3 s = cross(normalize(to), normalize(e)); vS = smoothstep(.34, .86, length(s)); s = s / max(.001, length(s)); float r = .20 + .016 * min(20., length(e)); vec3 off = s * uv.x * r + normalize(to) * uv.y * r * .55; w.xyz += off; vP = w.xyz; vF = at.z; vec4 mv = modelViewMatrix * vec4(position, 1.); mv.xyz += mat3(modelViewMatrix) * off; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fs: "varying vec2 vUv; varying vec3 vC; varying float vF, vS;" + COMMON3 + /* glsl */
      `void main() { lightAt(vP.xz); float d = length(vUv); float a = exp(-d * d * 4.5) * .40 + exp(-d * d * 90.) * .5; a *= smoothstep(1., .7, d) * vS; float f = 1. - exp(-pow(vD * uFog.x, 1.7)); gl_FragColor = vec4(hue(floor(vC.x + .5)) * a * flick(floor(vC.y + .5)) * gOut * (1. - .8 * f) * smoothstep(46., 34., vD), 1.);
  #include <colorspace_fragment>
}`,
      m: { transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }
    });
  }
  function machineMat(t) {
    return make({
      d: { ARCM: 1 },
      vs: `attribute float art; attribute vec4 im; varying vec3 vP, vL, vN; varying float vD, vK; varying vec4 vI; varying vec2 vUv; void main() { vL = position; vUv = uv; vK = art; vI = im; vec4 p = instanceMatrix * vec4(position, 1.); vec4 w = modelMatrix * p; vP = w.xyz; vN = mat3(instanceMatrix) * normal; vec4 mv = modelViewMatrix * p; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
      u: { tM: { value: t.macro }, tA: { value: t.arc_art_c }, tG: { value: t.arc_scr_c }, tPlay: { value: null }, uPlay: { value: -1 } },
      fs: "varying vec2 vUv; varying vec4 vI;" + COMMON3 + /* glsl */
      `uniform sampler2D tA, tG, tPlay; uniform float uPlay;
void main() {
  vec3 n = normalize(vN), N = n, V = normalize(vP - cameraPosition); if (!gl_FrontFacing) n = -n; float g = floor(vI.x + .5), on = floor(vI.y + .5), k = floor(vK + .5), sd = floor(vI.z + .5), gloss = .3, ao = mix(.45, 1., smoothstep(0., .5, vP.y)), shade = 1.; vec4 l = lightAt(vP.xz + n.xz * .16); float L = l.x; vec3 col = vec3(.022, .021, .025), glow = vec3(0.), spec = vec3(0.); vec2 u = vUv, a; float live = on > 1.5 ? mix(.10, 1., step(.30, rn(floor(uTime * 11.) + sd))) * step(.25, rn(floor(uTime * .4) + sd)) : on; vec3 m = texture2D(tM, vL.zy * .7 + sd * .13).rgb;
  float gx = mod(g, 8.), gy = floor(g / 8.);
  if (k < .5) { a = vec2((gx + u.x) / 8., 1. - (gy + 1. - u.y) * .25); col = texture2D(tA, a).rgb * (.80 + .25 * m.g); col = mix(col, vec3(.10), smoothstep(.80, .95, m.b)); glow = col * L * gTint.b * .16; gloss = .25; }
  else if (k < 1.5) { vec2 o = g < 7.5 ? vec2(.5 + mod(g, 2.) * .25, .25 + floor(g / 2.) * .0625) : vec2((g - 8.) * .25, .5); a = vec2(o.x + u.x * .25, 1. - (o.y + (1. - u.y) * .0625)); vec3 q = texture2D(tA, a).rgb; float tb = .72 + .5 * exp(-pow((u.y - .5) * 2.4, 2.)); col = q * .25; glow = q * tb * 1.35 * live; gloss = .5; }
  else if (k < 2.5) { // the picture: rows of dots on bent glass, a bar that wanders, now and then a jump
    vec2 c = u - .5; c *= 1. + dot(c, c) * .16; float ed = max(abs(c.x), abs(c.y)); vec2 q = c + .5; vec3 p; if (uPlay > -.5 && abs(uPlay - sd) < .5) { vec2 e = (q - .5) * 1.13 + .5; p = texture2D(tPlay, clamp(e, 0., 1.)).rgb * step(abs(e.x - .5), .5) * step(abs(e.y - .5), .5); } else { float f = floor(uTime * (1.3 + rn(sd) * .7) + sd * 3.); float fr = mod(f, 7.); fr = fr > 4.5 ? 3. : mod(fr, 3.); q.y = fract(q.y + step(.985, rn(floor(uTime * 3.) + sd)) * .37); float i = g * 4. + fr; vec2 o = vec2(mod(i, 8.), floor(i / 8.)); p = texture2D(tG, vec2((o.x + clamp(q.x, .01, .99)) / 8., 1. - (o.y + 1. - clamp(q.y, .01, .99)) * .15625)).rgb; }
    float near = smoothstep(7., 1.5, vD); p *= mix(1., .72 + .40 * abs(sin(q.y * 160. * 3.1416 * .5)), near); p *= 1. + .16 * smoothstep(.08, .0, abs(fract(q.y - uTime * .07) - .5)); p += vec3(.002, .0025, .005); p *= smoothstep(.505, .485, ed); col = vec3(.006); glow = p * 1.55 * (uPlay > -.5 && abs(uPlay - sd) < .5 ? 1. : live) + vec3(.004); gloss = 1.3; }
  else if (k < 3.5) { vec2 o = vec2(mod(g, 8.) / 8., .5625 + floor(g / 8.) * .0625); a = vec2(o.x + u.x * .125, 1. - (o.y + (1. - u.y) * .0625)); col = texture2D(tA, a).rgb * (.7 + .3 * m.g); gloss = .5; ao = 1.; }
  else if (k < 4.5) { a = vec2(.5 + u.x * .125, 1. - (.625 + (1. - u.y) * .0625)); vec3 q = texture2D(tA, a).rgb; col = q; glow = q * smoothstep(.35, .7, q.r - q.g) * .9 * live; }
  else if (k < 5.5) { col *= .7 + .6 * m.g; } else if (k < 6.5) { col = vec3(.36, .36, .37); gloss = .8; }
  else if (k < 7.5) { a = vec2((gx + u.x) / 8., 1. - (gy + 1. - u.y) * .25); vec3 q = texture2D(tA, a).rgb; col = q * .6; vec2 c = u * vec2(5., 9.), id = floor(c); vec2 f = fract(c) - .5; float r = length(f), b = step(.62, hash12(id + sd)); float bl = step(.5, rn(floor(uTime * 2.5 + hash12(id) * 9.) + hash12(id) * 31.)); vec3 lc = hue(floor(hash12(id + 5.) * 6.9)); glow = (q * .30 + lc * b * bl * (smoothstep(.16, .10, r) * 1.6 + exp(-r * 7.) * .35)) * live; gloss = 1.; }
  else if (k > 8.5) { vec4 b = g < 7.5 ? vec4(g * .125 + .001, .1255, .123, .186) : (g < 8.5 ? vec4(.752, .002, .246, .121) : vec4(.502, .021, .246, .052)); vec3 q = texture2D(tA, b.xy + u * b.zw).rgb; col = q * .12; glow = q * 1.05 * live; gloss = .5; }
  else { a = vec2(mod(g, 4.) * .125 + u.x * .125, 1. - (.875 + (1. - u.y) * .125)); vec3 q = texture2D(tA, a).rgb; col = q * .2; glow = q * 1.15 * live; gloss = .6; }
  vec3 R = reflect(V, n); float fr = pow(1. - abs(dot(V, n)), 4.); spec += L * gTint * gloss * (.03 + .4 * fr) + up(vP.xz + R.xz * 1.5, 1.) * gloss * step(.05, R.y) * (.03 + .25 * fr); L = lightAt(vP.xz + n.xz * .16).x;
` + END2
    });
  }

  // src/world/machines.js
  var PR = [[[0, 0.03], [0, 1.74], [0.05, 1.8], [0.64, 1.8], [0.68, 1.76], [0.64, 1.55], [0.5, 1.42], [0.54, 1.06], [0.8, 0.98], [0.84, 0.93], [0.8, 0.86], [0.7, 0.8], [0.72, 0.1], [0.7, 0.03]], [[0, 0.03], [0, 1.82], [0.06, 1.9], [0.7, 1.9], [0.76, 1.84], [0.76, 1.62], [0.66, 1.58], [0.56, 1.46], [0.62, 1.08], [0.88, 1], [0.92, 0.94], [0.88, 0.84], [0.74, 0.74], [0.78, 0.12], [0.74, 0.03]], [[0, 0.03], [0, 1.8], [0.06, 1.86], [0.44, 1.86], [0.5, 1.8], [0.44, 1.56], [0.34, 1.46], [0.4, 1.06], [0.62, 0.96], [0.7, 0.86], [0.66, 0.7], [0.56, 0.6], [0.56, 0.2], [0.56, 0.03]]];
  var MA = new Matrix4();
  var MB = new Matrix4();
  var NEAR = 5.6;
  var FAR = 46;
  var NMAX = 900;
  var G = class {
    constructor() {
      this.p = [];
      this.n = [];
      this.u = [];
      this.a = [];
      this.i = [];
    }
    quad(P, U5, art) {
      const s = this.p.length / 3, e = P[1].map((v, i) => v - P[0][i]), f = P[3].map((v, i) => v - P[0][i]), n2 = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n2) || 1;
      P.forEach((p, i) => {
        this.p.push(...p);
        this.n.push(...n2.map((v) => v / l));
        this.u.push(...U5[i]);
        this.a.push(art);
      });
      this.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
    }
    poly(Q, x, art, uv) {
      const s = this.p.length / 3, c = Q.map((q) => new Vector2(q[0], q[1])), F = ShapeUtils.triangulateShape(c, []), sg = x > 0 ? 1 : -1;
      Q.forEach((q) => {
        this.p.push(x, q[1], q[2]);
        this.n.push(sg, 0, 0);
        this.u.push(...uv(q));
        this.a.push(art);
      });
      for (const t of F) {
        const [a, b, d] = t, A = Q[a], B = Q[b], D = Q[d], cr = (B[2] - A[2]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[2] - A[2]);
        cr * sg < 0 ? this.i.push(s + a, s + b, s + d) : this.i.push(s + a, s + d, s + b);
      }
    }
    box(x0, y0, z0, x1, y1, z1, art) {
      const U5 = [[0, 0], [1, 0], [1, 1], [0, 1]], q = (...P) => this.quad(P, U5, art);
      q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
      q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
      q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
      q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
      q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    }
    done() {
      const g = new BufferGeometry();
      for (const [k, v, n2] of [["position", this.p, 3], ["normal", this.n, 3], ["uv", this.u, 2], ["art", this.a, 1]]) g.setAttribute(k, new Float32BufferAttribute(v, n2));
      g.setIndex(this.i);
      return g;
    }
  };
  var UV = [[0, 0], [1, 0], [1, 1], [0, 1]];
  var SCREEN = [];
  var PANEL = [];
  function shapes(t) {
    const A = new G(), B = new G();
    if (t === 3) {
      const D2 = 1.36, W3 = 0.62, z2 = (f) => f - D2 / 2, L = (f) => 0.905 - (f - 0.16) * 0.085;
      for (const s of [-1, 1]) {
        const x = s * (W3 / 2 + 1e-3), P2 = [[x, 0.645, z2(0.07)], [x, 0.645, z2(1.335)], [x, 0.838, z2(1.335)], [x, 0.945, z2(0.07)]];
        s > 0 ? A.quad([P2[1], P2[0], P2[3], P2[2]], UV, 3) : A.quad(P2, UV, 3);
      }
      A.quad([[-W3 / 2 + 0.03, L(1.3) - 0.049, z2(1.3)], [W3 / 2 - 0.03, L(1.3) - 0.049, z2(1.3)], [W3 / 2 - 0.03, L(0.22) - 0.049, z2(0.22)], [-W3 / 2 + 0.03, L(0.22) - 0.049, z2(0.22)]], UV, 7);
      A.quad([[-W3 / 2 + 0.018, 1.058, z2(0.2435)], [W3 / 2 - 0.018, 1.058, z2(0.2435)], [W3 / 2 - 0.018, 1.672, z2(0.2435)], [-W3 / 2 + 0.018, 1.672, z2(0.2435)]], UV, 8);
      B.box(-W3 / 2, 0.61, z2(0.06), W3 / 2, 0.8, z2(1.35), 5);
      for (const s of [-1, 1]) B.box(s * W3 / 2 - 0.014, 0.8, z2(0.06), s * W3 / 2 + 0.014, 0.87, z2(1.35), 6);
      B.box(-W3 / 2 - 0.01, 1.02, z2(0.01), W3 / 2 + 0.01, 1.71, z2(0.235), 5);
      B.box(-0.22, 0.9, z2(0.04), 0.22, 1.03, z2(0.2), 5);
      for (const s of [-1, 1]) for (const f of [0.14, 1.29]) B.box(s * 0.305 - 0.02, 0, z2(f) - 0.02, s * 0.305 + 0.02, 0.7, z2(f) + 0.02, 6);
      return [A.done(), B.done()];
    }
    const P = PR[t], { w: W2, d } = MACH[t], D = d, z = (f) => f - D / 2, k = t === 1 ? { m: 4, s: 7, c: 8, l: 12 } : { m: 4, s: 6, c: 7, l: 11 }, top = MACH[t].h, FD = t === 2 ? 0.72 : D;
    const cx = P.reduce((a, p) => a + p[0], 0) / P.length, Q = P.map(([f, h], i) => {
      const a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length], n1 = [-(h - a[1]), f - a[0]], n2 = [-(b[1] - h), b[0] - f], l1 = Math.hypot(...n1), l2 = Math.hypot(...n2), n3 = [-(n1[0] / l1 + n2[0] / l2), -(n1[1] / l1 + n2[1] / l2)], l = Math.hypot(...n3) || 1, c = Math.max(0.5, l / 2);
      return [f + n3[0] / l * 6e-3 / c, h + n3[1] / l * 6e-3 / c];
    });
    for (const s of [-1, 1]) A.poly(Q.map(([f, h]) => [f, h, z(f)]), s * (W2 / 2 + 16e-4), 0, (q) => [s > 0 ? 1 - q[0] / FD : q[0] / FD, q[1] / top]);
    const across = (G_, a, b, inn, art, x = W2 / 2 - 0.021, u0 = 0, u1 = 1) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n2 = [(b[1] - a[1]) / l * inn, -(b[0] - a[0]) / l * inn], q = (v) => [a[0] + (b[0] - a[0]) * v + n2[0], a[1] + (b[1] - a[1]) * v + n2[1]], p = q(u1), r = q(u0);
      G_.quad([[-x, p[1], z(p[0])], [x, p[1], z(p[0])], [x, r[1], z(r[0])], [-x, r[1], z(r[0])]], UV, art);
    };
    across(A, P[k.m], P[k.m + 1], 0.0145, 1, W2 / 2 - 0.021, 0.03, 0.97);
    across(A, P[k.c], P[k.c + 1], 34e-4, 3, W2 / 2 - 0.0205, 0.01, 0.99);
    across(A, P[k.l], P[k.l + 1], 3e-3, 3, W2 / 2 - 0.0205, 0.02, t === 2 ? 0.01 + 0.24 : 0.235);
    {
      const a = P[k.s], b = P[k.s + 1], off = t === 2 ? 0.038 : 0.0605, p = (v) => [a[0] + (b[0] - a[0]) * v - off, a[1] + (b[1] - a[1]) * v], x = W2 / 2 - 0.087, q = p(0.94), r = p(0.06);
      A.quad([[-x, q[1], z(q[0])], [x, q[1], z(q[0])], [x, r[1], z(r[0])], [-x, r[1], z(r[0])]], UV, 2);
      SCREEN[t] = { x, y0: q[1], z0: z(q[0]), y1: r[1], z1: z(r[0]) };
      const c = P[k.c], e = P[k.c + 1];
      PANEL[t] = { z0: z(c[0]), y0: c[1], z1: z(e[0]), y1: e[1] };
    }
    for (let i = 0; i + 1 < P.length; i++) across(B, P[i], P[i + 1], i === k.s ? 0.085 : 0.018, 5, W2 / 2 - 4e-3);
    for (const s of [-1, 1]) B.poly(P.map(([f, h]) => [f, h, z(f)]), s * W2 / 2, 5, () => [0, 0]);
    const f0 = P[k.l][0] + 0.012;
    if (t < 2) B.quad([[-0.14, 0.31, z(f0 - 8e-3)], [0.14, 0.31, z(f0 - 8e-3)], [0.14, 0.61, z(f0 - 8e-3)], [-0.14, 0.61, z(f0 - 8e-3)]], UV, 4);
    else {
      B.box(-W2 / 2, 0.03, z(0.56), W2 / 2, 0.2, z(1.62), 5);
      B.box(-0.21, 0.2, z(1.06), 0.21, 0.46, z(1.54), 5);
      B.box(-0.22, 0.46, z(1.44), 0.22, 1, z(1.58), 5);
    }
    return [A.done(), B.done()];
  }
  var Machines = class {
    constructor(scene) {
      this.scene = scene;
      this.root = null;
      this.n = 0;
    }
    make(tex) {
      this.m = machineMat(tex);
      this.root = new Group();
      this.scene.add(this.root);
      this.kit = [0, 1, 2, 3].map((t) => shapes(t).map((g2) => {
        const im2 = new InstancedBufferAttribute(new Float32Array(NMAX * 4), 4).setUsage(DynamicDrawUsage);
        g2.setAttribute("im", im2);
        const q = new InstancedMesh(g2, this.m, NMAX);
        q.instanceMatrix.setUsage(DynamicDrawUsage);
        q.frustumCulled = false;
        q.count = 0;
        q.im = im2;
        this.root.add(q);
        return q;
      }));
      const G1 = new G();
      G1.quad([[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0]], UV, 9);
      const g = G1.done(), im = new InstancedBufferAttribute(new Float32Array(160 * 4), 4).setUsage(DynamicDrawUsage);
      g.setAttribute("im", im);
      this.pics = new InstancedMesh(g, this.m, 160);
      this.pics.im = im;
      this.pics.count = 0;
      this.pics.frustumCulled = false;
      this.pics.instanceMatrix.setUsage(DynamicDrawUsage);
      this.root.add(this.pics);
    }
    show(L, cam) {
      if (!this.pics) return;
      const I = this.pics, o = this.root.position;
      let n2 = 0;
      for (const p of L) for (const [c, w2, h, x, y, z, back] of p.f.pic) {
        if (n2 >= 160) break;
        MA.makeScale(w2, h, 1);
        if (back) MA.premultiply(MB.makeRotationY(Math.PI));
        MA.premultiply(MB.makeTranslation(x, y, z)).premultiply(p.m);
        const e = MA.elements;
        e[12] -= o.x;
        e[14] -= o.z;
        I.setMatrixAt(n2, MA);
        I.im.setXYZW(n2, c < 0 ? p.ad || 0 : c, p.lit === 0 ? 0 : 1, n2, 0);
        n2++;
      }
      I.count = n2;
      I.visible = n2 > 0;
      I.instanceMatrix.needsUpdate = true;
      I.im.needsUpdate = true;
    }
    // L: [[block x, block z in metres, list of machines]]; cam: the eye
    draw(L, cam, batch, far = FAR) {
      if (!this.root) return;
      const e = cam.matrixWorld.elements, cx = e[12], cz = e[14], ox = Math.round(cx / 24) * 24, oz = Math.round(cz / 24) * 24;
      let fx = -e[8], fz = -e[10];
      const l = Math.hypot(fx, fz) || 1, flat2 = l > 0.45;
      fx /= l;
      fz /= l;
      this.root.position.set(ox, 0, oz);
      const N = [[0, 0], [0, 0], [0, 0], [0, 0]];
      this.n = 0;
      for (const [X, Z2, M] of L) for (const q of M) {
        const x = X + q.x, z = Z2 + q.z, dx = x - cx, dz = z - cz, d2 = dx * dx + dz * dz;
        if (d2 > far * far || flat2 && d2 > 9 && dx * fx + dz * fz < Math.sqrt(d2) * 0.12 - 0.8) continue;
        const t = q.t, near = d2 < NEAR * NEAR && batch && batch.info["a_cab" + t], s = Math.sin(q.a), c = Math.cos(q.a);
        this.n++;
        if (near) {
          if (!q.m) q.m = new Matrix4().makeRotationY(q.a).setPosition(x, 0, z);
          batch.add("a_cab" + t, q.m, 0, 12);
        }
        for (let k = 0; k < (near ? 1 : 2); k++) {
          const n2 = N[t][k];
          if (n2 >= NMAX) continue;
          N[t][k]++;
          const I = this.kit[t][k], a = I.instanceMatrix.array, o = n2 * 16;
          a[o] = c;
          a[o + 1] = 0;
          a[o + 2] = -s;
          a[o + 3] = 0;
          a[o + 4] = 0;
          a[o + 5] = 1;
          a[o + 6] = 0;
          a[o + 7] = 0;
          a[o + 8] = s;
          a[o + 9] = 0;
          a[o + 10] = c;
          a[o + 11] = 0;
          a[o + 12] = x - ox;
          a[o + 13] = 0;
          a[o + 14] = z - oz;
          a[o + 15] = 1;
          const b = I.im.array, p = n2 * 4;
          b[p] = q.n;
          b[p + 1] = q.on;
          b[p + 2] = q.play ? 2e3 : q.s;
          b[p + 3] = 0;
        }
      }
      this.kit.forEach((K2, t) => K2.forEach((I, k) => {
        const n2 = N[t][k];
        I.count = n2;
        I.visible = n2 > 0;
        if (n2) {
          I.instanceMatrix.clearUpdateRanges();
          I.instanceMatrix.addUpdateRange(0, n2 * 16);
          I.instanceMatrix.needsUpdate = true;
          I.im.clearUpdateRanges();
          I.im.addUpdateRange(0, n2 * 4);
          I.im.needsUpdate = true;
        }
      }));
      this.root.visible = true;
    }
    hide() {
      if (this.root) this.root.visible = false;
    }
  };

  // src/world/arcadeview.js
  var LOW = HOTH - 5e-3;
  var m = (v) => v * PX;
  var FLOOR = { space: 2, rings: 3, food: 4, walk: 5, entry: 6, cine: 7 };
  var CEIL = { space: 8, rings: 9, food: 10, walk: 10.1, entry: 10, cine: 16 };
  var SKIN2 = { space: 0, rings: 0.1, food: 0.2, walk: 0.3, entry: 0.4, cine: 0.5 };
  var HD2 = 2.1 * HTALL;
  var Shine = class {
    constructor() {
      this.p = [];
      this.t = [];
      this.u = [];
      this.a = [];
      this.i = [];
    }
    add(a, b, c, f, cap, ta, tb) {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, t = [0, 1, 2].map((k) => (b[k] - a[k]) / l), row = (p, y) => {
        const T9 = p === a && ta || p === b && tb || t;
        for (const x of [-1, 1]) {
          this.p.push(...p);
          this.t.push(...T9);
          this.u.push(x, y);
          this.a.push(c, f, 0);
        }
        return this.p.length / 3 - 2;
      }, R = cap ? [[a, -1], [a, 0], [b, 0], [b, 1]] : [[a, 0], [b, 0]], I = R.map(([p, y]) => row(p, y));
      for (let k = 0; k + 1 < I.length; k++) this.i.push(I[k], I[k] + 1, I[k + 1] + 1, I[k], I[k + 1] + 1, I[k + 1]);
    }
    done() {
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(this.p, 3));
      g.setAttribute("to", new Float32BufferAttribute(this.t, 3));
      g.setAttribute("uv", new Float32BufferAttribute(this.u, 2));
      g.setAttribute("at", new Float32BufferAttribute(this.a, 3));
      g.setIndex(this.i);
      g.computeBoundingSphere();
      g.boundingSphere.radius += 1;
      return g;
    }
  };
  var Arcade = class {
    constructor(world, scene, tex) {
      this.w = world;
      this.scene = scene;
      this.tex = tex;
      this.on = /* @__PURE__ */ new Map();
      this.at = "";
      this.mach = new Machines(scene);
      this.todo = [];
      this.crew = new Crew("arcade");
    }
    get ok() {
      return !!this.tex.arc_art_c;
    }
    plan(x, z) {
      return arcadePlan(this.w.seed, Math.floor(x / BLM), Math.floor(z / BLM));
    }
    update() {
      const c = this.w.center, live = c && this.w.arcade && this.ok, k = live ? this.w.seed + ":" + Math.floor(c[0] / 2) + "," + Math.floor(c[1] / 2) : "";
      if (k === this.at) {
        this.next();
        return;
      }
      this.at = k;
      const want = /* @__PURE__ */ new Map();
      if (live) {
        const bx = Math.floor(c[0] / 2), bz = Math.floor(c[1] / 2);
        for (let z = bz - 1; z <= bz + 1; z++) for (let x = bx - 1; x <= bx + 1; x++) if (isArcade(z)) want.set(this.w.seed + ":" + x + ":" + z, [x, z, Math.abs(x - bx) + Math.abs(z - bz)]);
      }
      for (const [q, g] of this.on) if (!want.has(q)) {
        for (const o of g.mesh) {
          o.geometry.dispose();
          o.removeFromParent();
        }
        this.on.delete(q);
      }
      const C = this.crew;
      C.keep(want);
      this.todo = [...want].filter(([q]) => !this.on.has(q) && !C.has(q)).sort((a, b) => a[1][2] - b[1][2]);
      if (!this.w.fast && C.send(this.w.seed, this.todo)) this.todo = [];
      this.next();
      if (!live) this.mach.hide();
    }
    next() {
      const C = this.crew;
      if (C.got.length) this.hang(C.got.shift());
      else if (this.todo.length) this.make(this.todo.shift());
    }
    get left() {
      return this.todo.length + this.crew.left;
    }
    all() {
      const C = this.crew;
      while (C.got.length) this.hang(C.got.shift());
      for (const q of C.take()) this.make(q);
      while (this.todo.length) this.make(this.todo.shift());
    }
    paint() {
      if (!this.m) {
        this.m = arcadeTrim(this.tex);
        this.h = haloMat();
        this.mach.make(this.tex);
      }
    }
    hang([q, [x, z], d]) {
      if (this.on.has(q)) return;
      if (!d || d.none) {
        this.make([q, [x, z]]);
        return;
      }
      this.paint();
      if (d.P) adopt(this.w.seed, x, z, d.P);
      this.on.set(q, { P: arcadePlan(this.w.seed, x, z), boxes: d.boxes, mesh: d.mesh.map((o) => {
        const m2 = mesh(o, this);
        m2.matrixAutoUpdate = false;
        m2.updateMatrix();
        m2.updateMatrixWorld(true);
        this.scene.add(m2);
        return m2;
      }) });
    }
    make([q, [x, z]]) {
      this.paint();
      this.on.set(q, this.build(arcadePlan(this.w.seed, x, z)));
    }
    draw(cam, batch, pics) {
      if (!this.w.arcade || !this.on.size) return;
      const L = [];
      for (const g of this.on.values()) if (g.P.mach.length) L.push([g.P.bx * BLM, g.P.bz * BLM, g.P.mach]);
      this.mach.draw(L, cam, batch);
      this.mach.show(pics || [], cam);
    }
    // how high it is over a place
    ceilAt(x, z) {
      const P = this.plan(x, z);
      if (P.none) return HOTH;
      const a = x - P.bx * BLM, b = z - P.bz * BLM, X = a / PX, Z2 = b / PX;
      for (const e of [...P.exits, ...P.backs]) if (X > e.x0 - 1 && X < e.x1 + 1 && Z2 > e.z0 - 1 && Z2 < e.z1 + 1) return LOW;
      if (X < 1 || Z2 < 1) return LOW;
      if (P.kind === "food") {
        for (const s of P.slabs) for (const o of s.L) if (a >= o.x0 && a < o.x1 && (s.n > 0 ? b < o.e : b > o.e)) return LOW;
      }
      if (P.kind === "entry") {
        if (a < 8 || a > 40) return 3.3;
        return a > 12 && a < 36 && b > 10 && b < 38 ? TOPS.entry : 5.9;
      }
      if (P.kind === "walk") {
        const d = Math.hypot(a - 24, b - 24);
        return d > 4.75 && d < 5.25 ? 3.45 : a < 2.6 || b < 2.6 || a > 45.6 || b > 45.6 ? 4.2 : TOPS.walk;
      }
      return Math.max(LOW, TOPS[P.kind]);
    }
    boxes(x, z) {
      const o = [], bx = Math.floor(x / BLM), bz = Math.floor(z / BLM);
      for (const g of this.on.values()) {
        if (Math.abs(g.P.bx - bx) > 1 || Math.abs(g.P.bz - bz) > 1) continue;
        for (const b of inGrid(grid(g, "gB", g.boxes, (b2) => [b2.x, b2.z, b2.r + 1.4, b2.r + 1.4]), x, z)) if (Math.abs(b.x - x) < b.r + 1.4 && Math.abs(b.z - z) < b.r + 1.4) o.push(b);
      }
      return o;
    }
    // cabinets near a hand
    close(x, z, r) {
      const o = [];
      for (const g of this.on.values()) {
        const X = g.P.bx * BLM, Z2 = g.P.bz * BLM;
        if (x < X - 2 || z < Z2 - 2 || x > X + BLM + 2 || z > Z2 + BLM + 2) continue;
        for (const q of g.P.mach) if (Math.abs(X + q.x - x) < r && Math.abs(Z2 + q.z - z) < r) {
          if (!q.m) q.m = new Matrix4().makeRotationY(q.a).setPosition(X + q.x, 0, Z2 + q.z);
          o.push(q);
        }
      }
      return o;
    }
    // the machine in front of somebody
    machine(x, z, r = 1.6) {
      let b = null, bd = r;
      for (const g of this.on.values()) for (const q of r > 3 ? g.P.mach : inGrid(grid(g, "gM", g.P.mach, (q2) => {
        const f = MACH[q2.t].d / 2 + 0.3;
        return [g.P.bx * BLM + q2.x + Math.sin(q2.a) * f, g.P.bz * BLM + q2.z + Math.cos(q2.a) * f, 3, 3];
      }), x, z)) {
        const X = g.P.bx * BLM + q.x, Z2 = g.P.bz * BLM + q.z, f = MACH[q.t].d / 2 + 0.3, d = Math.hypot(X + Math.sin(q.a) * f - x, Z2 + Math.cos(q.a) * f - z);
        if (d < bd) {
          bd = d;
          b = { q, x: X, z: Z2, id: g.P.bx + "," + g.P.bz + "," + q.id };
        }
      }
      return b;
    }
    // ----------------------------------------------------------------
    build(P) {
      if (P.none) return { P, mesh: [], boxes: [] };
      const G3 = new Geo(), H2 = new Shine(), B = [], X = P.bx * BLM, Z2 = P.bz * BLM, k = P.kind, E = BLM, W2 = 0.2, block = (x, z, w2, d, y, h, a = 0) => B.push({ x: X + x, z: Z2 + z, w: w2 / 2, d: d / 2, c: Math.cos(a), s: Math.sin(a), y, h, low: 0, r: Math.hypot(w2, d) / 2 });
      const quad = (n2, u0, u1, y0, y1, o, kd, U5) => {
        const p = [wallOf(n2, u0, y0, o), wallOf(n2, u1, y0, o), wallOf(n2, u1, y1, o), wallOf(n2, u0, y1, o)], u = U5 || [[0, 0], [1, 0], [1, 1], [0, 1]];
        n2 === 2 || n2 === 1 ? 0 : 0;
        const flip = n2 === 0 || n2 === 3 ? 1 : 0;
        const q = [2, 3].includes(n2) ? null : null;
        const nx = [0, -1, 0, 1][n2], nz = [-1, 0, 1, 0][n2], rd = [-nz, nx];
        const along = n2 % 2 ? rd[1] : rd[0];
        along * -1 > 0 ? G3.quad(p[0], p[1], p[2], p[3], kd, u[0], u[1], u[2], u[3]) : G3.quad(p[1], p[0], p[3], p[2], kd, u[0], u[1], u[2], u[3]);
      };
      if (P.hole) {
        const h = { x0: m(HOLE.x0), x1: m(HOLE.x1), z0: m(HOLE.z0), z1: m(HOLE.z1) }, f = FLOOR[k];
        G3.floor(0, 0, E, h.z0, 0, f);
        G3.floor(0, h.z1, E, E, 0, f);
        G3.floor(0, h.z0, h.x0, h.z1, 0, f);
        G3.floor(h.x1, h.z0, E, h.z1, 0, f);
        this.pit(G3, h, block);
      } else G3.floor(0, 0, E, E, 0, FLOOR[k]);
      const Y = TOPS[k];
      if (P.game) G3.ceil(0, 0, E, E, LOW, CEIL[k]);
      else ({ food: this.food, walk: this.walk, entry: this.entry, cine: this.cine })[k].call(this, G3, P, block, quad, Y);
      if (Y > HOTH + 0.02) for (let n2 = 0; n2 < 4; n2++) {
        const kd = 20 + SKIN2[k];
        quad(n2, W2, E, LOW - 6e-3, k === "walk" ? 4.2 : k === "entry" ? 5.9 : Y, 0, kd);
      }
      for (const [a, b] of P.gaps[3]) {
        G3.ceil(0, m(a), W2, m(b), LOW - 3e-3, 0);
      }
      for (const [a, b] of P.gaps[2]) G3.ceil(m(a), 0, m(b), W2, LOW - 3e-3, 0);
      for (const e of [...P.exits, ...P.backs]) {
        const x0 = m(e.x0), x1 = m(e.x1), z0 = m(e.z0), z1 = m(e.z1), out = e.nz != null;
        G3.floor(x0, z0, x1, z1, 4e-3, out ? 22 : 25, out ? (p) => [p[0] / 1.2, p[2] / 1.2] : void 0);
        G3.ceil(x0, z0, x1, z1, LOW - 0.012, 23);
        if (Y > HOTH + 0.02) G3.floor(x0 - (e.sx ? W2 : 0), z0 - (e.sz ? W2 : 0), x1 + (e.sx ? 0 : W2), z1 + (e.sz ? 0 : W2), LOW - 2e-3, 0);
        if (!out || 1) {
          const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
          G3.box(cx - 0.62, LOW - 0.07, cz - 0.1, cx + 0.62, LOW - 0.012, cz + 0.1, 1);
          G3.ceil(cx - 0.56, cz - 0.07, cx + 0.56, cz + 0.07, LOW - 0.074, 24.7, () => [0, out || e.lit !== 0 ? 1 : 0]);
        }
        const dx = m(e.dx), wz = m(e.door + (e.sz ? 0 : 1)), s = e.sz ? -1 : 1, D = 0.5;
        for (const f of [-1, 1]) G3.box(dx + Math.min(f * D, f * (D + 0.07)), 0, Math.min(wz, wz + s * 0.03), dx + Math.max(f * D, f * (D + 0.07)), HD2 + 0.07, Math.max(wz, wz + s * 0.03), 1, "b");
        G3.box(dx - D, HD2, Math.min(wz, wz + s * 0.03), dx + D, HD2 + 0.07, Math.max(wz, wz + s * 0.03), 1);
        if (out) {
          G3.box(dx - 0.26, HD2 + 0.16, Math.min(wz, wz + s * 0.09), dx + 0.26, HD2 + 0.42, Math.max(wz, wz + s * 0.09), 0);
          const z = wz + s * 0.092, a = dx - 0.24 * s, b = dx + 0.24 * s;
          G3.quad([a, HD2 + 0.18, z], [b, HD2 + 0.18, z], [b, HD2 + 0.4, z], [a, HD2 + 0.4, z], 19, [0.18, 0.02], [0.82, 0.02], [0.82, 0.98], [0.18, 0.98]);
        }
      }
      for (const c of P.cols) {
        const x = m(c.x), z = m(c.z);
        if (c.k === "sq") {
          for (const s of [-1, 1]) for (const t of [-1, 1]) G3.box(x + s * 0.4 - 0.012, 0, z + t * 0.4 - 0.012, x + s * 0.4 + 0.012, LOW, z + t * 0.4 + 0.012, 1, "tb");
          continue;
        }
        const R = c.r, y1 = k === "entry" ? 5.9 : k === "food" ? Math.max(LOW, this.under(P, x, z)) : Y, kd = k === "food" ? 17.1 : k === "walk" ? 17 : k === "entry" ? 17.2 : 17;
        G3.turn(x, 0, z, [[R, 0], [R, y1]], kd, 24);
        block(x, z, R * 1.86, R * 1.86, 0, y1);
        if (k === "food") {
          G3.turn(x, 0, z, [[0.8, 0], [0.8, 0.06], [0.78, 0.07], [0.78, 0.92], [0.82, 0.93], [0.82, 0.99], [0.8, 1], [R, 1]], [0, 0, 0, 0, 1, 1, 0, 0], 8);
          block(x, z, 1.44, 1.44, 0, 1);
          for (const a of [0.4, 2.75]) {
            const ca = Math.cos(a), sa = Math.sin(a), px = x + ca * 0.775, pz = z + sa * 0.775, w2 = 0.055;
            G3.quad([px + sa * w2, 0.66, pz - ca * w2], [px - sa * w2, 0.66, pz + ca * w2], [px - sa * w2, 0.82, pz + ca * w2], [px + sa * w2, 0.82, pz - ca * w2], 13.1, [0.627, 0.3], [0.64, 0.3], [0.64, 0.31], [0.627, 0.31]);
          }
        }
        if (k === "walk") G3.turn(x, 0, z, [[R + 0.03, 0], [R + 0.03, 0.16], [R, 0.18]], 0, 24);
        if (k === "cine") {
          G3.turn(x, 4.4, z, [[R, 0], [R + 0.1, 0.06], [R + 0.1, 0.16], [R + 0.02, 0.2], [R + 0.02, 0.4], [R + 0.1, 0.44], [R + 0.1, 0.54], [R, 0.6]], [17.1, 17.1, 17.1, 12.2, 12.2, 17.1, 17.1, 17.1], 22, 1);
          G3.turn(x, 0, z, [[R + 0.04, 0], [R + 0.04, 0.12], [R, 0.14]], 0, 22);
        }
        if (k === "entry") {
          G3.turn(x, 0, z, [[R + 0.08, 0], [R + 0.08, 0.1], [R + 0.02, 0.16], [R, 0.18]], 17.2, 24);
          G3.turn(x, 5.5, z, [[R, 0], [R + 0.06, 0.06], [R + 0.06, 0.2], [R + 0.18, 0.4]], 17.2, 24);
        }
      }
      for (const n2 of P.neon) {
        this.tube(G3, n2.a, n2.b, n2.r, n2.c, n2.f, n2.on, n2.r > 0.015 ? 6 : 4);
        if (n2.on && n2.g) H2.add(n2.a, n2.b, n2.c, n2.f, n2.cap, n2.ta, n2.tb);
        if (n2.fix) {
          const [a, b] = [n2.a, n2.b], al = n2.fix === 1;
          G3.box(Math.min(a[0], b[0]) - (al ? 0.06 : 0.045), a[1] + 0.022, Math.min(a[2], b[2]) - (al ? 0.045 : 0.06), Math.max(a[0], b[0]) + (al ? 0.06 : 0.045), LOW, Math.max(a[2], b[2]) + (al ? 0.045 : 0.06), 0, "t");
          for (const e of [a, b]) G3.box(e[0] - 0.02, e[1] - 0.02, e[2] - 0.02, e[0] + 0.02, e[1] + 0.03, e[2] + 0.02, 1);
        }
      }
      if (P.stars) for (const [x, z, on] of P.stars) {
        G3.rod([[x, LOW, z], [x, 2.62, z]], 6e-3, 0, 4);
        G3.turn(x, 2.46, z, [[2e-3, 0], [0.05, 0.02], [0.075, 0.08], [0.05, 0.14], [2e-3, 0.16]], 24.8, 8, 1);
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * 6.283;
          for (const e of [-0.5, 0.5]) {
            const d = [Math.cos(a) * 0.19, e * 0.15, Math.sin(a) * 0.19];
            this.tube(G3, [x, 2.54, z], [x + d[0], 2.54 + d[1], z + d[2]], 9e-3, BLU, 0, on, 3);
          }
        }
        if (on) H2.add([x, 2.5, z], [x, 2.58, z], BLU, 0, 1);
      }
      if (P.halos) for (const [x, z, R] of P.halos) for (let i = 0; i < 3; i++) {
        const a = i * 2.094 + 0.5;
        G3.rod([[x + Math.cos(a) * R, 2.64, z + Math.sin(a) * R], [x + Math.cos(a) * R * 0.4, LOW, z + Math.sin(a) * R * 0.4]], 4e-3, 1, 4);
      }
      if (P.spots) for (const [x, z, c] of P.spots) {
        G3.turn(x, LOW - 0.2, z, [[0.075, 0], [0.085, 0.02], [0.07, 0.14], [0.02, 0.2]], 0, 10);
        G3.ceil(x - 0.05, z - 0.05, x + 0.05, z + 0.05, LOW - 0.196, 24 + c / 10, () => [0, 1]);
        H2.add([x, LOW - 0.22, z], [x, LOW - 0.24, z], c, 0, 1);
      }
      if (k === "rings") {
        for (const x of [7.1, 16.9, 30.7, 41]) {
          G3.rod([[x, LOW - 0.22, 0.2], [x, LOW - 0.22, E]], 0.16, 18, 12);
          for (let z = 3; z < E; z += 6) G3.rod([[x - 0.17, LOW - 0.22, z], [x - 0.17, LOW, z]], 6e-3, 1, 4);
        }
        for (const z of [9.3, 22.1, 37.4]) {
          G3.rod([[0.2, LOW - 0.07, z], [E, LOW - 0.07, z]], 0.035, 1, 6);
          G3.rod([[0.2, LOW - 0.09, z + 0.22], [E, LOW - 0.09, z + 0.22]], 0.022, 0, 6);
        }
      }
      for (const q of P.isles || []) this.isle(G3, q, block);
      for (const s of P.signs) {
        const w2 = k === "food" ? 1.55 : 2.35, h = w2 / 4 * 0.98, r = Math.floor(s.n / 2), u = s.n % 2 * 0.5, v1 = 1 - (384 + r * 128) / 1024, v0 = v1 - 0.125, U5 = s.n === 1 ? [[0, 0.75], [1, 0.75], [1, 1], [0, 1]] : [[u, v0], [u + 0.5, v0], [u + 0.5, v1], [u, v1]], oo = k === "cine" ? 0.36 : 0;
        const c = 24, hd = k === "food" ? 2.72 : s.y;
        if (k === "food") {
          const o = 0;
          quad(s.s, c - w2, c + w2, 3.12, 3.12 + h * 1.1, 0.055, 0);
          quad(s.s, c - w2, c + w2, 3.12 + h * 0.05, 3.12 + h * 1.05, 0.07, 14 + s.c / 10, U5);
        } else {
          {
            const A = wallOf(s.s, c - w2 - 0.15, hd - h - 0.1, 1e-3), B2 = wallOf(s.s, c + w2 + 0.15, hd + h + 0.1, 0.05 + oo);
            G3.box(Math.min(A[0], B2[0]), A[1], Math.min(A[2], B2[2]), Math.max(A[0], B2[0]), B2[1], Math.max(A[2], B2[2]), 0);
          }
          quad(s.s, c - w2, c + w2, hd - h, hd + h, 0.07 + oo, 14 + s.c / 10, U5);
          for (const y of [hd - h - 0.05, hd + h + 0.05]) {
            const a = wallOf(s.s, c - w2 - 0.1, y, 0.08 + oo), b = wallOf(s.s, c + w2 + 0.1, y, 0.08 + oo);
            this.tube(G3, a, b, 0.012, s.c, 0, 1, 4);
            H2.add(a, b, s.c, 0, 1);
          }
        }
      }
      this.walls(G3, P, quad, block);
      const done = (g, mt, r) => {
        const q = new Mesh(g, mt);
        q.position.set(X, 0, Z2);
        q.renderOrder = r;
        q.matrixAutoUpdate = false;
        q.updateMatrix();
        q.updateMatrixWorld(true);
        this.scene.add(q);
        return q;
      }, L = [done(G3.done(), this.m, 1)];
      if (H2.i.length) L.push(done(H2.done(), this.h, 58));
      const n0 = B.length;
      for (const q of P.mach) {
        const M = MACH[q.t];
        if (q.t === 2) {
          const s = Math.sin(q.a), c = Math.cos(q.a), at = (f, d, h) => block(q.x + s * f, q.z + c * f, M.w, d, 0, h, q.a);
          at(-M.d / 2 + 0.34, 0.68, M.h);
          at(M.d / 2 - 0.3, 0.52, 1);
          at(M.d / 2 - 0.5, 1, 0.21);
        } else if (q.t === 3) {
          const s = Math.sin(q.a), c = Math.cos(q.a);
          block(q.x, q.z, M.w, M.d, 0, 0.92, q.a);
          block(q.x - s * (M.d / 2 - 0.13), q.z - c * (M.d / 2 - 0.13), M.w + 0.02, 0.26, 0, M.h, q.a);
        } else block(q.x, q.z, M.w, M.d, 0, M.h, q.a);
      }
      for (let i = n0; i < B.length; i++) B[i].soft = 1;
      return { P, mesh: L, boxes: B };
    }
    under(P, x, z) {
      for (const s of P.slabs || []) for (const o of s.L) if (x >= o.x0 && x < o.x1 && (s.n > 0 ? z < o.e : z > o.e)) return LOW;
      return TOPS[P.kind];
    }
    // a tube: kind 11 and its colour; u.x: which flicker, u.y: does it burn
    tube(G3, a, b, r, c, f, on, n2 = 5) {
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, t = d.map((v) => v / l), s0 = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], q = s0[0] * t[0] + s0[1] * t[1], s1 = [s0[0] - t[0] * q, s0[1] - t[1] * q, -t[2] * q], sl = Math.hypot(...s1), s = s1.map((v) => v / sl), e = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]], i0 = G3.p.length / 3, k = 11 + c / 10;
      for (const p of [a, b]) for (let j = 0; j < n2; j++) {
        const A = j / n2 * 6.28319, x = Math.cos(A), y = Math.sin(A), N = [0, 1, 2].map((h) => s[h] * x + e[h] * y);
        G3.v(p[0] + N[0] * r, p[1] + N[1] * r, p[2] + N[2] * r, ...N, f, on, k);
      }
      for (let j = 0; j < n2; j++) {
        const j2 = (j + 1) % n2;
        G3.tri(i0 + j, i0 + n2 + j, i0 + n2 + j2, i0 + j2);
      }
    }
    // the hole with the escalators: the models stand in it, here are its sides and the rail round it
    pit(G3, h, block) {
      const D = -1.88, k = 0;
      G3.quad([h.x0, D, h.z0], [h.x1, D, h.z0], [h.x1, 0, h.z0], [h.x0, 0, h.z0], k);
      G3.quad([h.x1, D, h.z1], [h.x0, D, h.z1], [h.x0, 0, h.z1], [h.x1, 0, h.z1], k);
      G3.quad([h.x0, D, h.z1], [h.x0, D, h.z0], [h.x0, 0, h.z0], [h.x0, 0, h.z1], k);
      G3.quad([h.x1, D, h.z0], [h.x1, D, h.z1], [h.x1, 0, h.z1], [h.x1, 0, h.z0], k);
      G3.floor(h.x0, h.z0, h.x1, h.z1, D, 9);
      {
        const c = (h.x0 + h.x1) / 2, z2 = h.z1 - 0.02;
        G3.quad([c + 1.1, D, z2], [c - 1.1, D, z2], [c - 1.1, -0.42, z2], [c + 1.1, -0.42, z2], 9);
        for (const s of [-1, 1]) G3.box(c + s * 1.1 - 0.04, D, z2 - 0.05, c + s * 1.1 + 0.04, -0.38, z2 + 0.01, 1);
        G3.box(c - 1.14, -0.42, z2 - 0.05, c + 1.14, -0.36, z2 + 0.01, 1);
        G3.box(c - 0.27, -0.33, z2 - 0.08, c + 0.27, -0.06, z2, 0);
        const w2 = z2 - 0.083;
        G3.quad([c + 0.25, -0.31, w2], [c - 0.25, -0.31, w2], [c - 0.25, -0.08, w2], [c + 0.25, -0.08, w2], 19, [0.18, 0.02], [0.82, 0.02], [0.82, 0.98], [0.18, 0.98]);
      }
      const P = [[h.x0, h.z0 + 1], [h.x0, h.z1], [h.x1, h.z1], [h.x1, h.z0 + 1]];
      for (let i = 0; i < 3; i++) {
        const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n2 = Math.round(l / 1.5);
        for (const y of [0.1, 1.02]) G3.rod([[a[0], y, a[1]], [b[0], y, b[1]]], y > 1 ? 0.028 : 0.012, 1, 7);
        for (let j = 0; j <= n2; j++) {
          const x = a[0] + (b[0] - a[0]) * j / n2, z2 = a[1] + (b[1] - a[1]) * j / n2;
          G3.rod([[x, 0, z2], [x, 1.02, z2]], 0.016, 1, 6);
        }
        for (let j = 1; j < n2 * 6; j++) {
          const x = a[0] + (b[0] - a[0]) * j / n2 / 6, z2 = a[1] + (b[1] - a[1]) * j / n2 / 6;
          G3.rod([[x, 0.1, z2], [x, 1, z2]], 5e-3, 1, 3);
        }
        block((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) + 0.08, Math.abs(b[1] - a[1]) + 0.08, 0, 1.06);
      }
      const z = h.z0 - 0.55;
      for (const x of [h.x0 + 0.2, (h.x0 + h.x1) / 2, h.x1 - 0.2]) {
        G3.turn(x, 0, z, [[0.17, 0], [0.17, 0.02], [0.03, 0.05], [0.026, 0.92], [0.045, 0.94], [0.045, 0.98], [0, 1]], 1, 12);
      }
      for (let i = 0; i < 2; i++) {
        const a = h.x0 + 0.2 + i * (h.x1 - h.x0 - 0.4) / 2, b = a + (h.x1 - h.x0 - 0.4) / 2, Q = [];
        for (let j = 0; j <= 10; j++) {
          const t = j / 10;
          Q.push([a + (b - a) * t, 0.9 - 0.22 * (1 - (2 * t - 1) ** 2), z]);
        }
        G3.rod(Q, 0.013, 11.5, 6);
      }
      block((h.x0 + h.x1) / 2, h.z0 - 0.3, h.x1 - h.x0, 0.55, 0, 1);
    }
    // ---- a stand: counter, posts, lid, its name on both long sides; popcorn in a warm glass box, or a glass case with nothing left in it
    isle(G3, q, block) {
      const { x, z, w: w2, d, t } = q, a = w2 / 2, b = d / 2, y = t ? 2.3 : 2.4, al = d > w2, B = (x0, y0, z0, x1, y1, z1, k) => G3.box(x + x0, y0, z + z0, x + x1, y1, z + z1, k);
      B(-a + 0.06, 0, -b + 0.06, a - 0.06, 0.12, b - 0.06, 0);
      B(-a, 0.12, -b, a, 0.98, b, t ? 17.3 : 17.3);
      B(-a - 0.05, 0.98, -b - 0.05, a + 0.05, 1.03, b + 0.05, 1);
      for (const h of [0.3, 0.8]) B(-a - 6e-3, h, -b - 6e-3, a + 6e-3, h + 0.025, b + 6e-3, 1);
      for (const s of [-1, 1]) for (const e of [-1, 1]) G3.rod([[x + s * (a - 0.08), 1.03, z + e * (b - 0.08)], [x + s * (a - 0.08), y, z + e * (b - 0.08)]], 0.028, 1, 8);
      B(-a - 0.18, y, -b - 0.18, a + 0.18, y + 0.64, b + 0.18, 0);
      G3.ceil(x - a + 0.1, z - b + 0.1, x + a - 0.1, z + b - 0.1, y - 4e-3, 24.7, () => [0, 0.15]);
      {
        const L = Math.min(al ? d : w2, 4.4) * 0.94, h = Math.min(0.56, L / 4), r = Math.floor(q.n / 2), u = q.n % 2 * 0.5, v1 = 1 - (384 + r * 128) / 1024, v0 = v1 - 0.125, U5 = [[u, v0], [u + 0.5, v0], [u + 0.5, v1], [u, v1]], y0 = y + 0.32 - h / 2, y1 = y0 + h, l = h * 2, k = 14 + q.c / 10;
        for (const s of [-1, 1]) {
          const o = (al ? a : b) + 0.195;
          const p = (e, yy) => al ? [x + s * o, yy, z - s * e] : [x + s * e, yy, z + s * o];
          G3.quad(p(-l, y0), p(l, y0), p(l, y1), p(-l, y1), k, ...U5);
        }
      }
      const glass = (x0, z0, x1, z1, y0, y1) => {
        for (const X of [x0, x1]) for (const Z2 of [z0, z1]) B(X - 0.012, y0, Z2 - 0.012, X + 0.012, y1, Z2 + 0.012, 1);
        for (const h of [y0, y1 - 0.02]) {
          B(x0 - 0.012, h, z0 - 0.012, x1 + 0.012, h + 0.02, z0 + 0.012, 1);
          B(x0 - 0.012, h, z1 - 0.012, x1 + 0.012, h + 0.02, z1 + 0.012, 1);
          B(x0 - 0.012, h, z0, x0 + 0.012, h + 0.02, z1, 1);
          B(x1 - 0.012, h, z0, x1 + 0.012, h + 0.02, z1, 1);
        }
      };
      if (!t) {
        for (const s of [-1, 1]) {
          const X = s * 1.9;
          glass(X - 0.36, -0.3, X + 0.36, 0.3, 1.03, 1.78);
          B(X - 0.4, 1.78, -0.34, X + 0.4, 1.96, 0.34, 0);
          for (const e of [-1, 1]) for (const Y of [1.8, 1.92]) B(X - 0.405, Y, e * 0.345 - 6e-3, X + 0.405, Y + 0.02, e * 0.345 + 6e-3, 1);
          G3.ceil(x + X - 0.3, z - 0.25, x + X + 0.3, z + 0.25, 1.755, 24.4, () => [0, 0.8]);
          G3.turn(x + X, 1.05, z, [[0.28, 0], [0.28, 0.1], [0.22, 0.21], [0.11, 0.28], [1e-3, 0.3]], 25, 14);
          for (let i = 0; i < 34; i++) {
            const A = i * 2.4, R = 0.29 * Math.sqrt((i + 0.5) / 34), yy = 1.05 + 0.29 * Math.sqrt(Math.max(0.1, 1 - (R / 0.31) ** 2));
            G3.turn(x + X + Math.cos(A) * R, yy - 0.04, z + Math.sin(A) * R * 0.94, [[1e-3, 0], [0.034, 0.015], [0.04, 0.04], [0.022, 0.068], [1e-3, 0.07]], i % 3 ? 25 : 10, 6);
          }
          G3.turn(x + X + 0.05, 1.42, z, [[1e-3, 0], [0.11, 0.01], [0.13, 0.1], [0.13, 0.16], [0.02, 0.17]], 1, 12);
          G3.rod([[x + X + 0.05, 1.58, z], [x + X + 0.05, 1.76, z]], 0.012, 1, 6);
        }
        for (let i = 0; i < 5; i++) {
          const mid2 = i === 2, n2 = [0, 5, 0, 3, 6][i], v1 = mid2 ? 1 - 0.625 : 1 - 0.6875, v0 = v1 - (mid2 ? 0.0625 : 0.1875), u0 = mid2 ? 0.8755 : n2 / 8 + 1e-3, u1 = mid2 ? 0.9995 : n2 / 8 + 0.124, U5 = [[u0, v0 + 5e-4], [u1, v0 + 5e-4], [u1, v1 - 5e-4], [u0, v1 - 5e-4]], c = [-0.98, -0.64, 0, 0.64, 0.98][i], hw = mid2 ? 0.42 : 0.145;
          for (const s of [-1, 1]) {
            const p = (e, yy, o) => [x + s * e, yy, z + s * o];
            G3.quad(p(c - hw, 1.885, 0.012), p(c + hw, 1.885, 0.012), p(c + hw, 2.315, 0.012), p(c - hw, 2.315, 0.012), 13, ...U5);
          }
        }
        B(-1.2, 1.86, -0.01, 1.2, 2.34, 0.01, 0);
        for (const X of [-1.1, 1.1]) G3.rod([[x + X, 2.33, z], [x + X, y, z]], 8e-3, 1, 5);
        for (const X of [-0.62, 0.62]) {
          B(X - 0.2, 1.03, -0.21, X + 0.2, 1.13, 0.21, 17.3);
          B(X - 0.2, 1.13, -0.21, X + 0.2, 1.27, 0.02, 0);
          B(X - 0.1, 1.27, -0.16, X + 0.1, 1.4, -0.08, 0);
          const u = [0, 0.9];
          G3.quad([x + X + 0.08, 1.3, z - 0.162], [x + X - 0.08, 1.3, z - 0.162], [x + X - 0.08, 1.37, z - 0.162], [x + X + 0.08, 1.37, z - 0.162], 24.6, u, u, u, u);
          for (let i = 0; i < 12; i++) B(X - 0.15 + i % 4 * 0.07, 1.13, 0.05 + Math.floor(i / 4) * 0.05, X - 0.1 + i % 4 * 0.07, 1.145, 0.085 + Math.floor(i / 4) * 0.05, 17.1);
        }
        for (let i = 0; i < 9; i++) G3.turn(x - 0.22 + i % 5 * 0.11, 1.03, z + (i < 5 ? -0.06 : 0.08), [[0.03, 0], [0.044, 0.13], [1e-3, 0.125]], i % 2 ? 17.1 : 12.5, 8);
        for (const s of [-1, 1]) {
          const Z2 = z + s * (b + 1.45), P = [-2.4, -0.8, 0.8, 2.4];
          for (const X of P) G3.turn(x + X, 0, Z2, [[0.16, 0], [0.16, 0.02], [0.03, 0.05], [0.024, 0.92], [0.045, 0.94], [0.045, 0.98], [0, 1]], 1, 12);
          for (const i of [0, 2]) {
            const A = x + P[i], C = x + P[i + 1], Q = [];
            for (let j = 0; j <= 10; j++) {
              const T0 = j / 10;
              Q.push([A + (C - A) * T0, 0.9 - 0.2 * (1 - (2 * T0 - 1) ** 2), Z2]);
            }
            G3.rod(Q, 0.018, 19.5, 6);
            block((A + C) / 2, Z2, C - A + 0.3, 0.1, 0, 0.98);
          }
        }
      } else {
        al ? glass(-0.42, -b + 0.25, 0.42, b - 0.25, 1.03, 1.42) : glass(-a + 0.25, -0.42, a - 0.25, 0.42, 1.03, 1.42);
        const n2 = 7, L = (al ? d : w2) - 0.7;
        for (let i = 0; i < n2; i++) {
          const e = -L / 2 + (i + 0.5) * L / n2;
          if ((i * 7 + q.n * 3 + Math.round(x)) % 5 < 2) continue;
          al ? B(-0.16, 1.03, e - 0.08, 0.16, 1.1 + i % 3 * 0.05, e + 0.08, i % 2 ? 17.3 : 17.1) : B(e - 0.08, 1.03, -0.16, e + 0.08, 1.1 + i % 3 * 0.05, 0.16, i % 2 ? 17.3 : 17.1);
        }
      }
      block(x, z, w2 + 0.1, d + 0.1, 0, 1.05);
      block(x, z, w2 + 0.4, d + 0.4, y, y + 0.66);
    }
    // ---- the food court's ceiling
    food(G3, P, block, quad, Y) {
      const E = BLM, z0 = [], cut = [];
      for (const s of P.slabs) for (const o of s.L) {
        const a = s.n > 0 ? 0 : o.e, b = s.n > 0 ? o.e : E;
        G3.ceil(o.x0, a, o.x1, b, LOW, 10.1);
        const N = s.n, y0 = LOW, face = (p, q, on, kd = 12) => {
          const f = [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], Y, q[1]], [p[0], Y, p[1]]], uv = [[on, 0.23], [on, 0.23], [on, 0.39], [on, 0.39]];
          const M = [[p[0], 3.33, p[1]], [q[0], 3.33, q[1]]];
          G3.quad(f[0], f[1], M[1], M[0], kd, [on, 0.23], [on, 0.23], [on, 0], [on, 0]);
          G3.quad(M[0], M[1], f[2], f[3], kd, [on, 0], [on, 0], [on, 0.39], [on, 0.39]);
        };
        N > 0 ? face([o.x0, o.e], [o.x1, o.e], o.pk) : face([o.x1, o.e], [o.x0, o.e], o.pk);
        const i = s.L.indexOf(o);
        if (i < 6) {
          const q = s.L[i + 1], x = o.x1;
          o.e < q.e ? face([x, q.e], [x, o.e], o.pk) : face([x, o.e], [x, q.e], o.pk);
          if (N > 0 !== o.e < q.e) {
          }
        }
        const h = { x0: o.x - o.w / 2, x1: o.x + o.w / 2, z0: o.z - o.d / 2, z1: o.z + o.d / 2 }, T1 = Y + 0.62, c = 12.1;
        cut.push([h.x0, h.z0, h.x1, h.z1]);
        const side = (a2, b2) => G3.quad([a2[0], Y, a2[1]], [b2[0], Y, b2[1]], [b2[0], T1, b2[1]], [a2[0], T1, a2[1]], c, [o.on, 0.1], [o.on, 0.1], [o.on, 0.5], [o.on, 0.5]);
        side([h.x0, h.z0], [h.x1, h.z0]);
        side([h.x1, h.z1], [h.x0, h.z1]);
        side([h.x0, h.z1], [h.x0, h.z0]);
        side([h.x1, h.z0], [h.x1, h.z1]);
        G3.ceil(h.x0, h.z0, h.x1, h.z1, T1, c, (p) => [o.on, 0.3 + 0.22 * Math.min(1, Math.min(p[0] - h.x0, h.x1 - p[0]) + 0.4)]);
        for (const y of [0]) {
          const w2 = 0.09;
          for (const [a2, b2, cc, d] of [[h.x0 - w2, h.z0 - w2, h.x1 + w2, h.z0], [h.x0 - w2, h.z1, h.x1 + w2, h.z1 + w2], [h.x0 - w2, h.z0, h.x0, h.z1], [h.x1, h.z0, h.x1 + w2, h.z1]]) G3.box(a2, Y - 0.05, b2, cc, Y, d, 10, "t");
        }
      }
      const xs = [.../* @__PURE__ */ new Set([0, E, ...P.slabs.flatMap((s) => s.L.flatMap((o) => [o.x0, o.x1, o.x - o.w / 2, o.x + o.w / 2]))])].sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i++) {
        const x0 = xs[i], x1 = xs[i + 1], c = (x0 + x1) / 2;
        if (x1 - x0 < 0.01) continue;
        let lo = 0, hi = E;
        for (const s of P.slabs) for (const o of s.L) if (c >= o.x0 && c < o.x1) s.n > 0 ? lo = Math.max(lo, o.e) : hi = Math.min(hi, o.e);
        let L = [[lo, hi]];
        for (const [a, b, cc, d] of cut) if (c > a && c < cc) L = L.flatMap(([p, q]) => b > q || d < p ? [[p, q]] : [[p, b], [d, q]]).filter((q) => q[1] - q[0] > 0.01);
        for (const [p, q] of L) G3.ceil(x0, p, x1, q, Y, 10.1);
      }
      for (let i = 0; i < 9; i++) {
        const x = 8 + i % 3 * 16, z = 20 + Math.floor(i / 3) * 4;
        G3.turn(x, Y - 0.012, z, [[0.09, 0], [0.1, 0.012]], 1, 14);
        G3.ceil(x - 0.06, z - 0.06, x + 0.06, z + 0.06, Y - 0.014, 24.7, () => [0, i % 4 === 1 ? 0 : 0.6]);
      }
    }
    walk(G3, P, block, quad, Y) {
      {
        const E = BLM, a = 2.6, b = 45.6, y = 4.2;
        G3.ceil(a, a, b, b, Y, 10.1);
        for (const q of [[0, 0, E, a], [0, b, E, E], [0, a, a, b], [b, a, E, b]]) G3.ceil(...q, y, 10.1);
        const f = (p, q) => {
          G3.quad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], 4.36, q[1]], [p[0], 4.36, p[1]], 12, [1, 0.16], [1, 0.16], [1, 0], [1, 0]);
          G3.quad([p[0], 4.36, p[1]], [q[0], 4.36, q[1]], [q[0], Y, q[1]], [p[0], Y, p[1]], 12, [1, 0], [1, 0], [1, 0.44], [1, 0.44]);
        };
        f([b, a], [a, a]);
        f([a, b], [b, b]);
        f([a, a], [a, b]);
        f([b, b], [b, a]);
        for (const [s, u, c2] of P.lean) {
          let p = null;
          for (let i = 0; i <= 14; i++) {
            const A = i / 14 * 6.28319, q = wallOf(s, u + Math.cos(A) * 0.17, 0.45 + Math.sin(A) * 0.17, 0.16);
            if (p) this.tube(G3, p, q, 0.014, c2, 0, 1, 4);
            p = q;
          }
        }
      }
      const n2 = 48, R0 = 4.75, R1 = 5.17, y0 = 3.45, c = 24, at = (a, r) => [c + Math.cos(a) * r, c + Math.sin(a) * r];
      for (let i = 0; i < n2; i++) {
        const a = i / n2 * 6.28319, b = (i + 1) / n2 * 6.28319, [ax, az] = at(a, R1), [bx, bz] = at(b, R1), [cx, cz] = at(a, R0), [dx, dz] = at(b, R0);
        G3.quad([bx, y0, bz], [ax, y0, az], [ax, 3.95, az], [bx, 3.95, bz], 12.1, [1, 0.1], [1, 0.1], [1, 0.04], [1, 0.04]);
        G3.quad([bx, 3.95, bz], [ax, 3.95, az], [ax, Y, az], [bx, Y, bz], 12.1, [1, 0.04], [1, 0.04], [1, 0.4], [1, 0.4]);
        G3.quad([cx, y0, cz], [dx, y0, dz], [dx, Y, dz], [cx, Y, cz], 12.1, [0.35, 0.4], [0.35, 0.4], [0.35, 0.9], [0.35, 0.9]);
        G3.quad([ax, y0, az], [bx, y0, bz], [dx, y0, dz], [cx, y0, cz], 0);
      }
      for (const [x, z] of [[8, 8], [40, 8], [8, 40], [40, 40], [24, 7], [24, 41], [7, 24], [41, 24]]) {
        G3.turn(x, Y - 0.012, z, [[0.13, 0], [0.14, 0.012]], 1, 16);
        G3.ceil(x - 0.09, z - 0.09, x + 0.09, z + 0.09, Y - 0.014, 24.7, () => [0, (x + z) % 3 ? 0.9 : 0]);
      }
    }
    entry(G3, P, block, quad, Y) {
      const E = BLM, y1 = 5.9;
      for (const [a, b, c, d] of [[8, 0, 40, 10], [8, 38, 40, E], [8, 10, 12, 38], [36, 10, 40, 38]]) G3.ceil(a, b, c, d, y1, 10);
      const tray = (x0, z0, x1, z1, y, yy) => {
        const s = (a, b) => {
          G3.quad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], yy, b[1]], [a[0], yy, a[1]], 12.4, [0.62, 0.1], [0.62, 0.1], [0.62, 0.32], [0.62, 0.32]);
        };
        s([x0, z0], [x1, z0]);
        s([x1, z1], [x0, z1]);
        s([x0, z1], [x0, z0]);
        s([x1, z0], [x1, z1]);
      };
      tray(12, 10, 36, 38, y1, 6.4);
      for (const [a, b, c, d] of [[12, 10, 36, 13], [12, 35, 36, 38], [12, 13, 15, 35], [33, 13, 36, 35]]) G3.ceil(a, b, c, d, 6.4, 12.4, (p) => [0.4, Math.min(p[0] - 12, 36 - p[0], p[2] - 10, 38 - p[2]) * 0.3 + 0.05]);
      tray(15, 13, 33, 35, 6.4, Y);
      G3.ceil(15, 13, 33, 35, Y, 10);
      for (const z of [19, 24, 29]) G3.box(12, y1 - 0.32, z - 0.28, 36, y1 + 0.1, z + 0.28, 17.2);
      for (const x of [24]) G3.box(x - 0.28, y1 - 0.3, 10, x + 0.28, y1 + 0.1, 38, 17.2);
      for (const s of [0, 1]) {
        const a = s ? 40 : 0.2, b = s ? E : 8, e = s ? 40 : 8;
        G3.box(a, 3.3, 0.2, b, 3.72, E, 17.2, "ns" + (s ? "e" : "w"));
        G3.ceil(a, 0, b, E, y1, 9);
        for (const y of [4.72, 4.3]) G3.rod([[e, y, 0.2], [e, y, E]], y > 4.5 ? 0.03 : 0.014, 1, 6);
        for (let z = 1.2; z < E; z += 1.6) G3.rod([[e, 3.72, z], [e, 4.72, z]], 0.016, 1, 5);
      }
      for (const n2 of [0, 2]) {
        quad(n2, 24 - 8.75, 24 + 8.75, 3.34, 5.895, 0.05, 0);
        const U5 = [[0, 0.75], [1, 0.75], [1, 1], [0, 1]], V = [[0, 0.63], [1, 0.63], [1, 0.745], [0, 0.745]];
        quad(n2, 24 - 3.85, 24 + 3.85, 3.46, 5.385, 0.12, 14.5, U5);
        quad(n2, 24 - 1.86, 24 + 1.86, 5.4, 5.82, 0.12, 14.4, V);
        quad(n2, 24 - 8.75, 24 + 8.75, 3.12, 3.34, 0.1, 1);
        for (const x of [-5.4, -1.8, 1.8, 5.4]) {
          const z = n2 === 2 ? 0.2 : 48;
          const p = wallOf(n2, 24 + x, 0, 0.06);
          G3.box(p[0] - 0.05, 0, p[2] - 0.05, p[0] + 0.05, LOW, p[2] + 0.05, 1, "tb");
          block(p[0], p[2], 0.12, 0.12, 0, LOW);
        }
      }
    }
    cine(G3, P, block, quad, Y) {
      G3.ceil(0, 0, BLM, BLM, Y, 16);
      for (let n2 = 0; n2 < 4; n2++) {
        const run = (y0, y1, o, c, on = 1) => {
          const p = (u, y, q) => wallOf(n2, u, y, q), a = 0.2, b = BLM;
          const f = (A, B, C, D, kd, ...u) => {
            const nx = [0, -1, 0, 1][n2], nz = [-1, 0, 1, 0][n2];
            G3.quad(A, B, C, D, kd, ...u);
          };
          f(p(a, y0, o), p(b, y0, o), p(b, y1, o), p(a, y1, o), 10);
          f(p(a, y0, 0), p(b, y0, 0), p(b, y0, o), p(a, y0, o), 10);
          f(p(a, y1, o), p(b, y1, o), p(b, y1, 0), p(a, y1, 0), 12 + c / 10, [on, 0.1], [on, 0.1], [on, 0.35], [on, 0.35]);
          f(p(a, y1, 4e-3), p(b, y1, 4e-3), p(b, y1 + 0.75, 4e-3), p(a, y1 + 0.75, 4e-3), 12 + c / 10, [on, 0.06], [on, 0.06], [on, 0.8], [on, 0.8]);
        };
        run(3.12, 3.32, 0.3, PURP);
        run(3.62, 3.82, 0.3, YEL);
        run(4.02, 4.2, 0.3, PURP);
      }
    }
    // ---- what hangs on the walls where nothing stands: posters, murals
    walls(G3, P, quad, block) {
      const k = P.kind, free = (n2, a, b, y) => !P.gaps[n2].some((g) => g[1] > a - 1 && g[0] < b + 1) && ![...P.exits, ...P.backs].some((e) => n2 === 0 ? e.sz && e.x1 + 1 > a && e.x0 - 1 < b : n2 === 2 ? !e.sz && e.x1 + 1 > a && e.x0 - 1 < b : n2 === 1 ? e.sx && e.z1 + 1 > a && e.z0 - 1 < b : !e.sx && e.z1 + 1 > a && e.z0 - 1 < b), h = (n2, i) => {
        let q = Math.imul(P.bx * 73856093 ^ P.bz * 19349663 ^ n2 * 83492791 ^ i * 2971215073, 1540483477);
        q ^= q >>> 13;
        q = Math.imul(q, 1540483477);
        return ((q ^ q >>> 15) >>> 0) / 4294967296;
      };
      const poster = (n2, u, y0, w2, i, lit) => {
        const hh = w2 * 1.5, U0 = i / 8, v1 = 1 - 0.6875, v0 = v1 - 0.1875, U5 = [[U0 + 1e-3, v0], [U0 + 0.124, v0], [U0 + 0.124, v1], [U0 + 1e-3, v1]];
        if (lit) {
          quad(n2, u - w2 / 2 - 0.06, u + w2 / 2 + 0.06, y0 - 0.06, y0 + hh + 0.06, 0.05, k === "cine" ? 17.3 : 1);
          quad(n2, u - w2 / 2 - 0.03, u + w2 / 2 + 0.03, y0 - 0.03, y0 + hh + 0.03, 0.056, k === "cine" ? 24.5 : 0, [[0, 0.55], [0, 0.55], [0, 0.55], [0, 0.55]]);
          quad(n2, u - w2 / 2, u + w2 / 2, y0, y0 + hh, 0.062, 13, U5);
        } else quad(n2, u - w2 / 2, u + w2 / 2, y0, y0 + hh, 8e-3, 13.1, U5);
      };
      const boxAt = (n2, u0, u1, y0, y1, o0, o1, kd) => {
        const a = wallOf(n2, u0, y0, o0), b = wallOf(n2, u1, y1, o1);
        G3.box(Math.min(a[0], b[0]), y0, Math.min(a[2], b[2]), Math.max(a[0], b[0]), y1, Math.max(a[2], b[2]), kd);
      }, shop = (n2, a, b) => {
        const u0 = m(a), u1 = m(b);
        quad(n2, u0, u1, 0, 2.52, 0.015, 26, [[0, 0], [u1 - u0, 0], [u1 - u0, 2.52], [0, 2.52]]);
        boxAt(n2, u0 - 0.08, u0, 0, 2.6, 1e-3, 0.07, 1);
        boxAt(n2, u1, u1 + 0.08, 0, 2.6, 1e-3, 0.07, 1);
        boxAt(n2, u0 - 0.08, u1 + 0.08, 2.52, 2.98, 1e-3, 0.16, 0);
        boxAt(n2, u0 - 0.08, u1 + 0.08, 2.98, 3.02, 1e-3, 0.17, 1);
        boxAt(n2, u0, u1, 0, 0.05, 1e-3, 0.05, 1);
      };
      const stall = (n2, a, b, i) => {
        const u0 = m(a), u1 = m(b), L = u1 - u0;
        quad(n2, u0, u1, 0.9, 2.98, 0.012, 0);
        boxAt(n2, u0, u1, 0, 1.02, 0.55, 1.15, 0);
        boxAt(n2, u0 - 0.04, u1 + 0.04, 1.02, 1.06, 0.5, 1.22, 1);
        boxAt(n2, u0, u1, 0.2, 0.26, 1.15, 1.17, 1);
        boxAt(n2, u0 - 0.1, u1 + 0.1, 2.6, 3.02, 1e-3, 0.6, 0);
        boxAt(n2, u0 - 0.1, u0, 0, 3.02, 1e-3, 0.6, 0);
        boxAt(n2, u1, u1 + 0.1, 0, 3.02, 1e-3, 0.6, 0);
        const w2 = Math.min(1.5, (L - 0.5) / 3), v1 = 1 - 0.625, v0 = v1 - 0.0625;
        for (let j = 0; j < 3; j++) {
          const c = (u0 + u1) / 2 + (j - 1) * (w2 + 0.08), q = (i + (j === 1 ? 0 : 0)) % 3;
          quad(n2, c - w2 / 2, c + w2 / 2, 1.78, 1.78 + w2 / 2, 0.022, 13, [[0.6255 + q * 0.125, v0 + 5e-4], [0.7495 + q * 0.125, v0 + 5e-4], [0.7495 + q * 0.125, v1 - 5e-4], [0.6255 + q * 0.125, v1 - 5e-4]]);
        }
        for (let j = 0; j < 2; j++) boxAt(n2, u0 + 0.5 + j * (L - 1.5), u0 + 1 + j * (L - 1.5), 1.06, 1.4, 0.62, 0.95, 1);
        const C = wallOf(n2, (u0 + u1) / 2, 0, 0.6), al = n2 % 2;
        block(C[0], C[2], al ? 1.2 : L + 0.2, al ? L + 0.2 : 1.2, 0, 1.06);
      };
      for (let n2 = 0; n2 < 4; n2++) {
        if (k === "walk" || k === "entry") {
          for (const [a, b] of k === "walk" ? [[9, 35], [205, 231]] : n2 % 2 ? [[14, 42], [48, 74], [166, 192], [198, 226]] : [[14, 40], [200, 226]]) if (free(n2, a - 2, b + 2) && h(n2, a) > 0.16) shop(n2, a, b);
        }
        if (k === "cine") {
          let i = 0;
          for (let p = 12; p < 232; p += 8.4) {
            i++;
            if (!free(n2, p - 3.5, p + 3.5)) continue;
            if (h(n2, i) < 0.1) continue;
            poster(n2, m(p), 0.98, 0.98, Math.floor(h(n2, i + 50) * 8), h(n2, i + 90) > 0.08);
          }
        } else if (k === "food") {
          const S = [];
          for (const [a, b] of [[14, 44], [196, 226]]) if (n2 % 2 === 0 && free(n2, a - 3, b + 3) && !P.vend[n2]) {
            S.push([a, b]);
            stall(n2, a, b, Math.floor(h(n2, a) * 3));
          }
          for (let p = 2; p + 28 < 240; p += 28) if (free(n2, p, p + 28) && !S.some((q) => q[1] + 2 > p && q[0] - 2 < p + 28)) {
            const w2 = Math.floor(h(n2, 1) * 2), i = Math.round((p - 2) / 28) % 2;
            quad(n2, Math.max(0.3, m(p) - 0.05), Math.min(47.9, m(p + 28) + 0.05), 0.97, 2.55, 4e-3, 0);
            quad(n2, m(p), m(p + 28) - 0, 1.02, 2.5, 0.018, 15, [[i * 0.5, w2 ? 0 : 0.5], [i * 0.5 + 0.5, w2 ? 0 : 0.5], [i * 0.5 + 0.5, w2 ? 0.5 : 1], [i * 0.5, w2 ? 0.5 : 1]]);
          }
        } else if (P.game) {
          let i = 0;
          for (let p = 6; p < 236; p += 4.6) {
            i++;
            if (!free(n2, p - 2, p + 2)) continue;
            const u = m(p), q = wallOf(n2, u, 0, 0.4);
            if (P.mach.some((c) => Math.hypot(c.x - q[0], c.z - q[2]) < 1.15)) continue;
            if (h(n2, i) < 0.3) continue;
            poster(n2, u, 1.12, 0.62, Math.floor(h(n2, i + 50) * 8), h(n2, i + 90) > 0.72);
          }
        } else if (k === "walk") {
          for (const w2 of P.waves) if (w2.s === n2) {
            const L = m(w2.b - w2.a), a0 = m(w2.a);
            for (let i = 0; i < 4; i++) {
              const u0 = a0 + 0.35 + i * (L - 0.5) / 4, u1 = u0 + (L - 0.5) / 4 - 0.3, sl = 0.55, p = (u, y, o) => wallOf(n2, u, y, o), A = p(u0, 0.55, 0.05), B = p(u1, 0.55, 0.05), C = p(u1 + sl, 2.86, 0.14), D = p(u0 + sl, 2.86, 0.14);
              (n2 === 2 || n2 === 1 ? 1 : 0) ? G3.quad(A, B, C, D, 21, [1, 0], [1, 0], [1, 2.3], [1, 2.3]) : G3.quad(B, A, D, C, 21, [1, 0], [1, 0], [1, 2.3], [1, 2.3]);
            }
          }
        }
      }
    }
  };

  // src/world/pool.js
  var CELL = 80;
  var TW = 3;
  var CM = 0.05;
  var POOLH = 4.05;
  var WATER = -0.13;
  var COLR = 0.4456;
  var isPool = (bz) => bz >= POOLB && bz < HILB;
  var DEEP = 25;
  var inside3 = (P, x, z) => {
    let o = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > z !== P[j][1] > z && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) o = !o;
    return o;
  };
  function basin(poly, deep, sd, base) {
    const X = poly.map((p) => p[0]), Z2 = poly.map((p) => p[1]), e = [Math.min(...Z2), Math.max(...X), Math.max(...Z2), Math.min(...X)][sd], v = sd === 0 ? (x, z) => z - e : sd === 1 ? (x, z) => e - x : sd === 2 ? (x, z) => e - z : (x, z) => x - e, n2 = Math.round((deep - base) / 5) - 1, cut = [], d = [];
    for (let i = 0; i < n2; i++) {
      cut.push(0.62 + i * 0.42);
      d.push(base + 5 * (i + 1));
    }
    d.push(deep);
    const at = (q) => {
      let i = 0;
      while (i < n2 && q >= cut[i]) i++;
      return d[i];
    };
    return { poly, deep, sd, base, cut, d, v, at, e, x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z2), z1: Math.max(...Z2) };
  }
  var mid = (gx, gz) => (gx % 3 + 3) % 3 === 1 && (gz % 3 + 3) % 3 === 1;
  function outsideAt(seed, gx, gz) {
    if (mid(gx, gz) || gz <= POOLB * 3) return false;
    const h = hash(seed, gx, gz, 3730);
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if ((a || b) && !mid(gx + a, gz + b)) {
      const q = hash(seed, gx + a, gz + b, 3730);
      if (q < h || q === h && (b < 0 || !b && a < 0)) return false;
    }
    return true;
  }
  var DX = [0, 1, 0, -1];
  var DZ = [-1, 0, 1, 0];
  function hallKind(seed, gx, gz) {
    if (outsideAt(seed, gx, gz)) return { kind: "out", S: -1 };
    const bx = Math.floor(gx / 3), bz = Math.floor(gz / 3), h = hash(seed, gx, gz, 3704), k = hash(seed, gx, gz, 3702) % 1e3 / 1e3, w2 = [0, 1, 2, 3].filter((d) => outsideAt(seed, gx + DX[d], gz + DZ[d])), S = w2.length ? w2[0] : -1;
    if (mid(gx, gz) && hash(seed, bx >> 1, bz >> 1, 3703) % 4 === (bx & 1) + 2 * (bz & 1)) return { kind: "exit", S };
    if (w2.length === 1 && h % 7 < 3) return { kind: "canal", S };
    if (w2.length === 1 && h % 7 < 5) return { kind: "arcade", S };
    return { kind: k < 0.36 ? "big" : k < 0.52 ? "flood" : k < 0.7 ? "cols" : k < 0.82 ? "play" : k < 0.88 ? "steps" : "spiral", S };
  }
  var LONG = /* @__PURE__ */ new Set(["canal", "arcade"]);
  var SPAN = CELL - TW;
  var INW = 30;
  function gateOf(seed, gx, gz, s) {
    const A = hallKind(seed, gx, gz), B = hallKind(seed, s ? gx : gx - 1, s ? gz - 1 : gz);
    if (A.kind === "out") return { out: 1, open: [], hall: B };
    if (B.kind === "out") return { out: 2, open: [], hall: A };
    if (s && gz === POOLB * 3) return { out: 0, open: [] };
    const across = (q) => LONG.has(q.kind) && q.S % 2 === 0 !== !!s ? q.S === 0 || q.S === 3 ? 1 : 2 : 0, a = across(A), b = across(B);
    if (a || b) return { out: 0, open: a && b && a !== b ? [[33, 44]] : (a || b) === 1 ? [[10, 20], [46, 66]] : [[SPAN - 66, SPAN - 46], [SPAN - 20, SPAN - 10]] };
    const v = hash(seed, gx, gz, 3710 + s) % 1e3 / 1e3, h = hash(seed, gx, gz, 3704), open = [];
    if (v < 0.64) {
      const n2 = 1 + (h >>> 3 + s) % 3, w2 = [22, 18, 14][n2 - 1], gap = (SPAN - n2 * w2) / (n2 + 1);
      for (let k = 0; k < n2; k++) {
        const p = Math.round(gap + k * (w2 + gap));
        open.push([p, p + w2]);
      }
    } else {
      const w2 = (SPAN - 16 - 12) / 4;
      for (let k = 0; k < 4; k++) open.push([8 + Math.round(k * (w2 + 4)), 8 + Math.round(k * (w2 + 4) + w2)]);
    }
    return { out: 0, open };
  }
  var ROUND = 1.45;
  var plans3 = /* @__PURE__ */ new Map();
  function poolPlan(seed, bx, bz) {
    const key = seed + ":" + bx + ":" + bz;
    if (plans3.has(key)) return plans3.get(key);
    const P = { bx, bz, cells: [], gates: [], cols: [], exit: null, wins: [], spiral: [], doors: [], stairs: [] };
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const gx = bx * 3 + i, gz = bz * 3 + j, x0 = i * CELL + TW, z0 = j * CELL + TW, x1 = (i + 1) * CELL, z1 = (j + 1) * CELL, h = hash(seed, gx, gz, 3704), { kind, S } = hallKind(seed, gx, gz), r = rand(seed, gx, gz, 3705);
      const c = { n: j * 3 + i, gx, gz, i, j, x0, z0, x1, z1, kind, S, h, base: kind === "flood" ? 5 : 0, pools: [], sky: [], areas: [] };
      P.cells.push(c);
      for (const s of [0, 1]) {
        const g = gateOf(seed, gx, gz, s), a0 = s ? x0 : z0;
        P.gates.push({ s, line: s ? z0 - TW : x0 - TW, a0, open: g.open.map((q) => [q[0] + a0, q[1] + a0]), out: g.out, cell: c });
        if (g.out) windows(P, g.hall.kind, hash(seed, gx, gz, 3712 + s), s, s ? z0 - TW : x0 - TW, a0, g.out === 1 ? 0 : 1);
      }
      if (kind === "out") continue;
      const X0 = x0 * PX, Z0 = z0 * PX, X1 = x1 * PX, Z1 = z1 * PX, mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2, sd = (h >>> 5) % 4, L = SPAN * PX / 2;
      c.sd = sd;
      c.slide = kind === "big" && h % 5 < 2;
      const curve = (cx, cz, hx, hz, wave, bay) => {
        const o = [], a1 = r() * 6.28, a2 = r() * 6.28, pw = 2.5 + r() * 1.3, N = 64, ba = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][(sd + 1) % 4] + (r() - 0.5) * 0.5;
        for (let q = 0; q < N; q++) {
          const a = q / N * 6.28318, C = Math.cos(a), E = Math.sin(a);
          let R = 1 / Math.pow(Math.pow(Math.abs(C), pw) + Math.pow(Math.abs(E), pw), 1 / pw);
          R *= 1 - wave * (0.5 + 0.5 * Math.sin(2 * a + a1)) - wave * 0.7 * (0.5 + 0.5 * Math.sin(3 * a + a2));
          if (bay) {
            const d = Math.atan2(Math.sin(a - ba), Math.cos(a - ba));
            R *= 1 - bay * Math.exp(-d * d / 0.16);
          }
          o.push([cx + C * R * hx, cz + E * R * hz]);
        }
        if (bay) {
          const R = 1 - bay;
          c.bay = [cx + Math.cos(ba) * hx * (R + 0.19), cz + Math.sin(ba) * hz * (R + 0.19)];
        }
        return o;
      }, ring2 = (cx, cz, R, n2 = 64) => {
        const o = [];
        for (let q = 0; q < n2; q++) o.push([cx + Math.cos(q / n2 * 6.28318) * R, cz + Math.sin(q / n2 * 6.28318) * R]);
        return o;
      };
      const box = (a, b, d, e, q) => {
        const o = [];
        for (const [cx, cz, t] of [[d - q, b + q, -Math.PI / 2], [d - q, e - q, 0], [a + q, e - q, Math.PI / 2], [a + q, b + q, Math.PI]]) for (let k = 0; k <= 6; k++) o.push([cx + Math.cos(t + k / 12 * Math.PI) * q, cz + Math.sin(t + k / 12 * Math.PI) * q]);
        return o;
      };
      if ((h >>> 9) % 9 && !LONG.has(kind) && kind !== "spiral") c.sky.push([8.4, 8.4]);
      if (kind === "big") {
        const m2 = c.slide ? 2.35 : 1.5 + r() * 0.8, bay = !c.slide && r() < 0.62 ? 0.42 : 0;
        c.pools.push(basin(curve(mx, mz, L - m2, L - m2, 0.05, bay), DEEP, sd, 0));
        if (bay) P.cols.push(c.bay);
      } else if (kind === "cols") {
        c.pools.push(basin(curve(mx, mz, L - 1.6, L - 1.6, 0.1, 0), DEEP, sd, 0));
        for (const [a, b] of [[2.2, 2.2], [14.6, 2.2], [2.2, 14.6], [14.6, 14.6], [8.4, 4.5], [4.5, 8.4], [12.3, 8.4], [8.4, 12.3]]) if (r() < 0.92) P.cols.push([X0 - 0.6 + a, Z0 - 0.6 + b]);
      } else if (kind === "flood") {
        if (h % 3) c.pools.push(basin(curve(mx, mz, L - 3.4, L - 3.4, 0.08, 0), DEEP + 5, sd, 5));
        if (h % 2) for (const a of [2.6, 14.2]) for (const b of [2.6, 14.2]) P.cols.push([X0 - 0.6 + a, Z0 - 0.6 + b]);
      } else if (kind === "steps" || kind === "spiral") {
        const n2 = kind === "steps" ? 5 : 4;
        for (let q = 0; q < n2; q++) {
          const b = basin(ring2(mx, mz, (n2 === 5 ? 6 : 6.2) - q * (n2 === 5 ? 0.62 : 0.55)), 5 * (q + 1), 0, 5 * q);
          b.cut = [];
          b.d = [5 * (q + 1)];
          c.pools.push(b);
        }
        c.nest = true;
        if (n2 === 4) P.spiral.push({ x: mx, z: mz, r: SPIRAL.r0, k: (h >>> 7) % 4, a0: (h >>> 7) % 4 * Math.PI / 2 - (SPIRAL.n - 1) * SPIRAL.turn - SPIRAL.land * 0.72, c });
      } else if (kind === "play") c.pools.push(basin(curve(mx + 3.2, mz, 3.3, 5.6, 0.06, 0), 15, 3, 0));
      if (LONG.has(kind)) {
        const low = S === 0 || S === 3, tf = (u, v) => S === 0 ? [X0 + u, Z0 + v] : S === 2 ? [X0 + u, Z1 - v] : S === 3 ? [X0 + v, Z0 + u] : [X1 - v, Z0 + u], R4 = (u0, v0, u1, v1, q) => {
          const a = tf(u0, v0), b = tf(u1, v1);
          return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), q];
        }, w2 = INW * PX, far = 2 * L, line = low ? (S === 0 ? z0 : x0) + INW : (S === 2 ? z1 : x1) - INW - TW, a0 = S % 2 ? z0 : x0, e = h & 16 ? 5 : SPAN - 19;
        c.tf = tf;
        P.gates.push({ s: S % 2 ? 0 : 1, line, a0, open: [[a0 + e, a0 + e + 14]], out: 0, cell: c, inner: 1 });
        c.areas.push(R4(0, 0, far, w2, 1.2), R4(0, w2 + 0.6, far, far, ROUND));
        const end = h & 16 ? S % 2 ? 2 : 1 : S % 2 ? 0 : 3;
        if (kind === "canal") c.pools.push(basin(box(...R4(0.9, 1.9, far - 0.9, 4.1, 0.35)), 15, end, 0));
        else c.pools.push(basin(box(...R4(0.8, 0.95, far - 0.8, w2 - 0.55, 0.5)), DEEP, end, 0));
        const m2 = tf(L, w2 + 0.6 + (far - w2 - 0.6) / 2);
        c.pools.push(basin(ring2(m2[0], m2[1], 2.7), 15, (S + 2) % 4, 0));
        c.sky.push([m2[0] - X0 + 0.6, m2[1] - Z0 + 0.6]);
      } else c.areas.push([X0, Z0, X1, Z1, ROUND]);
    }
    const G3 = (gx, gz, s) => {
      const g = gateOf(seed, gx, gz, s);
      return g.open.map((q) => [q[0] * PX, q[1] * PX]);
    };
    for (const c of P.cells) {
      if (c.kind === "out") continue;
      const X0 = c.x0 * PX, Z0 = c.z0 * PX, side = [G3(c.gx, c.gz, 1), G3(c.gx + 1, c.gz, 0), G3(c.gx, c.gz + 1, 1), G3(c.gx, c.gz, 0)], inn = P.gates.find((g) => g.cell === c && g.inner);
      c.areas = c.areas.map(([x0, z0, x1, z1, R], ai) => {
        const wall = [z0, x1, z1, x0], outer = [Math.abs(z0 - Z0) < 0.01, Math.abs(x1 - c.x1 * PX) < 0.01, Math.abs(z1 - c.z1 * PX) < 0.01, Math.abs(x0 - X0) < 0.01], hits = (sd, at) => {
          const L = outer[sd] ? side[sd] : inn.open.map((q) => [(q[0] - inn.a0) * PX, (q[1] - inn.a0) * PX]), p = at - (sd % 2 ? Z0 : X0);
          return L.some((q) => p > q[0] - R && p < q[1] + R);
        };
        const cs = [[x1, z0, 0, 1], [x1, z1, 2, 1], [x0, z1, 2, 3], [x0, z0, 0, 3]].map(([x, z, a, b]) => hits(a, x) || hits(b, z) ? 0 : R);
        return { x0, z0, x1, z1, cs };
      });
    }
    P.solid = (x, z) => {
      for (const c of P.cells) for (const q of c.areas) {
        if (x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) continue;
        const [a, b, d, e] = q.cs, R = Math.max(a, b, d, e);
        if (!R) continue;
        const k = x > q.x1 - a && z < q.z0 + a && a ? [q.x1 - a, q.z0 + a, a] : b && x > q.x1 - b && z > q.z1 - b ? [q.x1 - b, q.z1 - b, b] : d && x < q.x0 + d && z > q.z1 - d ? [q.x0 + d, q.z1 - d, d] : e && x < q.x0 + e && z < q.z0 + e ? [q.x0 + e, q.z0 + e, e] : null;
        if (k && Math.hypot(x - k[0], z - k[1]) > k[2] + 0.02) return true;
      }
      return false;
    };
    P.low = (x, z) => {
      const i = Math.floor(x / PX / CELL), j = Math.floor(z / PX / CELL), c = P.cells[j * 3 + i];
      if (!c || x < c.x0 * PX || z < c.z0 * PX) return 0;
      let d = c.base;
      for (const b of c.pools) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && inside3(b.poly, x, z)) d = b.at(b.v(x, z));
      return d;
    };
    const tone = (h) => (h >>> 13) % 6;
    for (const c of P.cells) {
      const W0 = c.x0 * PX, Z0 = c.z0 * PX, mz = (c.z0 + c.z1) / 2 * PX, h = c.h, q = rand(seed, c.gx, c.gz, 3760), ajar = () => q() < 0.3 ? 0.25 + q() * 1.1 : 0, D = (x, z, r, y, t = 0, open = 0) => P.doors.push({ x, z, r, y, tone: (tone(h) + t) % 6, open });
      if (c.kind === "play") {
        if (h % 3 === 0) {
          P.stairs.push({ x: W0 + 2.2, z: Z0 + 3, w: 1.6, n: 7, run: 0.34, rise: 0.25, top: 2.3 });
          D(W0 + 3, Z0 + 3 + 7 * 0.34 + 1, 0, 1.75, 0, ajar());
        } else if (h % 3 === 1) {
          if (h % 2) D(W0 + 4.2, mz, q.int(0, 3), 0.155, 0, ajar());
        } else {
          const n2 = 2 + q.int(0, 2);
          for (let i = 0; i < n2; i++) D(W0 + 3 + i % 2 * 1.5, mz + (i - (n2 - 1) / 2) * 2.7, q.int(0, 3), 0, i, ajar());
        }
      } else if (c.kind === "flood" && h % 4 === 0) for (let k = 0; k < 6; k++) {
        const x = W0 + 1.75 + q() * 0.5, z = Z0 + 4 + q() * 7.4;
        let ok = true;
        for (let a = 0; a < 8; a++) if (P.low(x + Math.cos(a * 0.785) * 1.35, z + Math.sin(a * 0.785) * 1.35) !== 5) ok = false;
        if (!ok || P.cols.some((e) => Math.hypot(e[0] - x, e[1] - z) < 1.9)) continue;
        D(x, z, q.int(0, 3), -5 * CM, 0, ajar());
        break;
      }
      else if (c.kind === "spiral") {
        const p = P.spiral.find((e) => e.c === c), dx = [1, 0, -1, 0][p.k], dz = [0, 1, 0, -1][p.k];
        p.door = [p.x + dx * (SPIRAL.hole - 0.13), p.z + dz * (SPIRAL.hole - 0.13), [3, 2, 1, 0][p.k]];
        D(...p.door, SPIRAL.y0 + (SPIRAL.n - 1) * SPIRAL.rise);
      }
    }
    const ce = P.cells[4];
    if (ce.kind === "exit") P.exit = { x: (ce.x0 + 24) * PX, z: (ce.z0 + 40) * PX, r: hash(seed, bx, bz, 3706) % 4 };
    plans3.set(key, P);
    if (plans3.size > 120) plans3.delete(plans3.keys().next().value);
    return P;
  }
  function windows(P, kind, h, s, line, a0, side) {
    const slit = kind === "canal" || kind !== "arcade" && h % 2;
    if (slit) for (let q = 0; q < 11; q++) P.wins.push({ s, line, u: a0 + 9 + q * 6 - 0.5, w: 2, side, y0: 0.32, y1: 3.42, arch: 0 });
    else for (let q = 0; q < 4; q++) P.wins.push({ s, line, u: a0 + 13.5 + q * 16.6667, w: 11, side, y0: 0.3, y1: 3.52, arch: 1 });
  }
  var SPIRAL = { r0: 1.28, r: 3.15, hole: 3.55, top: 7.6, n: 22, rise: 0.25, turn: 0.33, y0: -0.75, land: 1.75, slab: 0.27 };

  // src/world/pooldoor.js
  var LW = 0.9;
  var LH = 2.03;
  var LT = 0.02;
  var G2 = class {
    constructor() {
      this.p = [];
      this.n = [];
      this.k = [];
      this.c = [];
      this.u = [];
      this.i = [];
    }
    v(p, n2, k, c) {
      const l = Math.hypot(...n2) || 1;
      this.p.push(...p);
      this.n.push(n2[0] / l, n2[1] / l, n2[2] / l);
      this.k.push(k);
      this.c.push(c[0], c[1], c[2], 0);
      this.u.push(0, 0);
      return this.k.length - 1;
    }
    face(a, k, c, n2) {
      const t = [0, 1, 2].map((j) => a[1][j] - a[0][j]), w2 = [0, 1, 2].map((j) => a[2][j] - a[0][j]), m2 = [t[1] * w2[2] - t[2] * w2[1], t[2] * w2[0] - t[0] * w2[2], t[0] * w2[1] - t[1] * w2[0]], N = n2 || m2, s = a.map((q) => this.v(q, N, k, c)), f = m2[0] * N[0] + m2[1] * N[1] + m2[2] * N[2] >= 0;
      for (let j = 1; j + 1 < s.length; j++) f ? this.i.push(s[0], s[j], s[j + 1]) : this.i.push(s[0], s[j + 1], s[j]);
    }
    box(x0, y0, z0, x1, y1, z1, k, c, b = 2e-3) {
      const X = [x0, x1], Y = [y0, y1], Z2 = [z0, z1], q = (i, j, l, ax) => [X[i] + (ax === 0 ? 0 : i ? -b : b), Y[j] + (ax === 1 ? 0 : j ? -b : b), Z2[l] + (ax === 2 ? 0 : l ? -b : b)], N = (ax, s) => [0, 1, 2].map((m2) => m2 === ax ? s ? 1 : -1 : 0);
      for (const s of [0, 1]) {
        this.face([q(s, 0, 0, 0), q(s, 1, 0, 0), q(s, 1, 1, 0), q(s, 0, 1, 0)], k, c, N(0, s));
        this.face([q(0, s, 0, 1), q(1, s, 0, 1), q(1, s, 1, 1), q(0, s, 1, 1)], k, c, N(1, s));
        this.face([q(0, 0, s, 2), q(1, 0, s, 2), q(1, 1, s, 2), q(0, 1, s, 2)], k, c, N(2, s));
      }
      const mix = (a, b2) => a.map((v, i) => v + b2[i]);
      for (const s of [0, 1]) for (const t of [0, 1]) {
        this.face([q(s, t, 0, 0), q(s, t, 1, 0), q(s, t, 1, 1), q(s, t, 0, 1)], k, c, mix(N(0, s), N(1, t)));
        this.face([q(s, 0, t, 0), q(s, 1, t, 0), q(s, 1, t, 2), q(s, 0, t, 2)], k, c, mix(N(0, s), N(2, t)));
        this.face([q(0, s, t, 1), q(1, s, t, 1), q(1, s, t, 2), q(0, s, t, 2)], k, c, mix(N(1, s), N(2, t)));
      }
    }
    lathe(prof, at, dir, k, c, n2 = 20, ax = 2) {
      const s0 = this.k.length, m2 = prof.length;
      for (let i = 0; i <= n2; i++) {
        const a = i / n2 * 6.283185, C = Math.cos(a), S = Math.sin(a);
        prof.forEach(([r, l], j) => {
          const p = prof[Math.max(0, j - 1)], q = prof[Math.min(m2 - 1, j + 1)], dr = q[0] - p[0], dl = q[1] - p[1], nr = dl, nl = -dr;
          this.v(ax === 2 ? [at[0] + C * r, at[1] + S * r, at[2] + l * dir] : [at[0] + C * r, at[1] + l * dir, at[2] + S * r], ax === 2 ? [C * nr, S * nr, nl * dir] : [C * nr, nl * dir, S * nr], k, c);
        });
      }
      const flip = dir > 0 === (ax === 2);
      for (let i = 0; i < n2; i++) for (let j = 0; j + 1 < m2; j++) {
        const e = s0 + i * m2 + j;
        flip ? this.i.push(e, e + m2, e + m2 + 1, e, e + m2 + 1, e + 1) : this.i.push(e, e + m2 + 1, e + m2, e, e + 1, e + m2 + 1);
      }
    }
    done() {
      const g = new BufferGeometry();
      for (const [n2, a, s] of [["position", this.p, 3], ["normal", this.n, 3], ["kind", this.k, 1], ["col", this.c, 4], ["uv", this.u, 2]]) g.setAttribute(n2, new Float32BufferAttribute(a, s));
      g.setIndex(this.i);
      g.computeBoundingSphere();
      return g;
    }
  };
  var PAINT = 7;
  var METAL = 5;
  var ONE = [1, 1, 1];
  var BRASS = [0.8, 0.56, 0.24];
  var DARK = [0.05, 0.04, 0.03];
  var PANEL2 = [[0, 0, 1], [25e-4, 3e-3, 0.92], [75e-4, 45e-4, 0.9], [0.0135, 85e-4, 0.72], [0.017, 0.0125, 0.52], [0.02, 0.013, 0.5], [0.043, 0.0118, 0.86], [0.048, 0.0112, 0.92], [0.08, 5e-3, 1], [0.083, 4e-3, 1.02]];
  function leaf() {
    const g = new G2(), X = [[0.115, 0.4], [0.5, 0.785]], Y = [[0.235, 0.84], [1.075, 1.6], [1.705, 1.915]];
    for (const s of [-1, 1]) {
      const z = (d) => s * (LT - d), R = (x0, y0, x1, y1) => g.face([[x0, y0, z(0)], [x1, y0, z(0)], [x1, y1, z(0)], [x0, y1, z(0)]], PAINT, ONE, [0, 0, s]), b = 25e-4;
      R(b, b, 0.115, LH - b);
      R(0.785, b, LW - b, LH - b);
      R(0.4, b, 0.5, LH - b);
      const ys = [b, 0.235, 0.84, 1.075, 1.6, 1.705, 1.915, LH - b];
      for (const [x0, x1] of X) for (let i = 0; i < 8; i += 2) R(x0, ys[i], x1, ys[i + 1]);
      for (const [x0, x1] of X) for (const [y0, y1] of Y) {
        const at = (q, c) => {
          const [o, d] = q;
          return [[x0 + o, y0 + o, z(d)], [x1 - o, y0 + o, z(d)], [x1 - o, y1 - o, z(d)], [x0 + o, y1 - o, z(d)]][c];
        }, IN = [[0, 1], [-1, 0], [0, -1], [1, 0]];
        for (let c = 0; c < 4; c++) {
          const e = g.k.length, [nx, ny] = IN[c];
          PANEL2.forEach((q, j) => {
            const p = PANEL2[Math.max(0, j - 1)], t = PANEL2[Math.min(PANEL2.length - 1, j + 1)], o = t[0] - p[0], d = t[1] - p[1];
            for (const w2 of [c, (c + 1) % 4]) g.v(at(q, w2), [nx * d, ny * d, s * o], PAINT, [q[2], q[2], q[2]]);
          });
          for (let j = 0; j + 1 < PANEL2.length; j++) {
            const a = e + j * 2;
            s > 0 ? g.i.push(a, a + 1, a + 3, a, a + 3, a + 2) : g.i.push(a, a + 3, a + 1, a, a + 2, a + 3);
          }
        }
        const L = PANEL2[PANEL2.length - 1];
        g.face([0, 1, 2, 3].map((c) => at(L, c)), PAINT, ONE, [0, 0, s]);
      }
      const E = [[0, 0], [LW, 0], [LW, LH], [0, LH]], I = [[b, b], [LW - b, b], [LW - b, LH - b], [b, LH - b]], N = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      for (let c = 0; c < 4; c++) {
        const d = (c + 1) % 4;
        g.face([[...E[c], z(b)], [...E[d], z(b)], [...I[d], z(0)], [...I[c], z(0)]], PAINT, ONE, [N[c][0], N[c][1], s]);
        if (s > 0) g.face([[...E[c], z(b)], [...E[d], z(b)], [...E[d], -z(b)], [...E[c], -z(b)]], PAINT, [0.9, 0.9, 0.9], [N[c][0], N[c][1], 0]);
      }
      const kx = 0.78, f = s * LT;
      g.lathe([[0.0315, 0], [0.0315, 25e-4], [0.0295, 5e-3], [0.0225, 65e-4], [0.0165, 85e-4], [0.012, 0.011], [0.0105, 0.016], [0.0105, 0.027], [0.0135, 0.031], [0.0215, 0.035], [0.0268, 0.041], [0.0285, 0.048], [0.027, 0.0555], [0.0215, 0.0615], [0.0125, 0.065], [0, 0.066]], [kx, 1, f], s, METAL, BRASS, 28);
      g.lathe([[0.017, 0], [0.017, 2e-3], [0.015, 36e-4], [0, 4e-3]], [kx, 0.905, f], s, METAL, BRASS, 20);
      g.lathe([[42e-4, 41e-4], [0, 42e-4]], [kx, 0.909, f], s, 4, DARK, 10);
      g.face([[kx - 26e-4, 0.908, f + s * 425e-5], [kx + 26e-4, 0.908, f + s * 425e-5], [kx + 34e-4, 0.894, f + s * 425e-5], [kx - 34e-4, 0.894, f + s * 425e-5]], 4, DARK, [0, 0, s]);
    }
    g.box(LW - 15e-4, 0.945, -0.012, LW + 12e-4, 1.055, 0.012, METAL, BRASS, 4e-4);
    g.box(LW, 0.985, -7e-3, LW + 8e-3, 1.012, 7e-3, METAL, BRASS, 2e-3);
    for (const y of [0.22, 1.02, 1.8]) {
      g.lathe([[0, -0.056], [35e-4, -0.054], [45e-4, -0.05], [68e-4, -0.047], [68e-4, -0.016], [62e-4, -0.0155], [62e-4, -0.015], [68e-4, -0.0145], [68e-4, 0.0145], [62e-4, 0.015], [62e-4, 0.0155], [68e-4, 0.016], [68e-4, 0.047], [45e-4, 0.05], [35e-4, 0.054], [0, 0.056]], [-2e-3, y, LT + 45e-4], 1, METAL, BRASS, 14, 1);
      g.box(5e-4, y - 0.046, LT - 2e-4, 0.03, y + 0.046, LT + 14e-4, METAL, BRASS, 5e-4);
      for (const o of [-0.032, 0, 0.032]) g.lathe([[36e-4, 14e-4], [3e-3, 22e-4], [0, 24e-4]], [0.018, y + o, LT], 1, METAL, [0.62, 0.44, 0.19], 8);
    }
    return g.done();
  }
  var BACK = -0.044;
  var PIVOT = [-2e-3, LT + 45e-4];
  function frame() {
    const g = new G2(), a = LW / 2 + 4e-3, top = LH + 0.01, d = 0.064;
    g.box(-a - 0.089, 0, -d, -a, top + 0.089, d, PAINT, ONE);
    g.box(a, 0, -d, a + 0.089, top + 0.089, d, PAINT, ONE);
    g.box(-a, top, -d, a, top + 0.089, d, PAINT, ONE);
    const M = [[0, 0, 0.6], [0, 95e-4, 0.95], [4e-3, 0.0135, 1], [0.01, 0.0135, 1], [0.014, 95e-4, 0.74], [0.018, 9e-3, 0.74], [0.052, 0.0115, 1], [0.057, 0.0125, 0.84], [0.062, 0.018, 1], [0.068, 0.0205, 1.02], [0.085, 0.0205, 1.02], [0.0885, 0.017, 1], [0.0885, 0, 0.9]], i0 = a + 6e-3, t0 = top + 6e-3;
    for (const s of [-1, 1]) {
      const at = (o, z, c) => [[-i0 - o, 0.145, s * (d + z)], [-i0 - o, t0 + o, s * (d + z)], [i0 + o, t0 + o, s * (d + z)], [i0 + o, 0.145, s * (d + z)]][c];
      for (let c = 0; c < 3; c++) {
        const nx = [-1, 0, 1][c], ny = c === 1 ? 1 : 0;
        for (let j = 0; j + 1 < M.length; j++) {
          const p = M[j], q = M[j + 1], o = q[0] - p[0], z = q[1] - p[1];
          const k = g.k.length, n2 = [-nx * z * -1 * -1, -ny * z, s * o];
          for (const [m2, w2] of [[p, c], [p, c + 1], [q, c + 1], [q, c]]) g.v(at(m2[0], m2[1], w2), n2, PAINT, [m2[2], m2[2], m2[2]]);
          const A = [0, 1, 2, 3].map((e) => [g.p[(k + e) * 3], g.p[(k + e) * 3 + 1], g.p[(k + e) * 3 + 2]]), u = A[1].map((v, e) => v - A[0][e]), v2 = A[2].map((v, e) => v - A[0][e]), cr = [u[1] * v2[2] - u[2] * v2[1], u[2] * v2[0] - u[0] * v2[2], u[0] * v2[1] - u[1] * v2[0]];
          cr[0] * n2[0] + cr[1] * n2[1] + cr[2] * n2[2] >= 0 ? g.i.push(k, k + 1, k + 2, k, k + 2, k + 3) : g.i.push(k, k + 2, k + 1, k, k + 3, k + 2);
        }
      }
      for (const e of [-1, 1]) {
        const x0 = e * (i0 - 2e-3), x1 = e * (i0 + 0.0915);
        g.box(Math.min(x0, x1), 0, s > 0 ? d - 1e-3 : -d - 0.0245, Math.max(x0, x1), 0.15, s > 0 ? d + 0.0245 : -d + 1e-3, PAINT, ONE, 4e-3);
      }
    }
    for (const e of [-1, 1]) g.box(Math.min(e * a, e * (a - 0.013)), 0, d - 0.068, Math.max(e * a, e * (a - 0.013)), top, d - 0.043, PAINT, ONE, 3e-3);
    g.box(-a, top - 0.013, d - 0.068, a, top, d - 0.043, PAINT, ONE, 3e-3);
    g.box(-a, 0, -d - 0.01, a, 8e-3, d + 0.01, PAINT, [0.55, 0.55, 0.55], 3e-3);
    g.box(a - 12e-4, 0.945, 0.031, a + 1e-3, 1.055, 0.057, METAL, BRASS, 4e-4);
    for (let i = 2; i < g.p.length; i += 3) g.p[i] += BACK;
    return g.done();
  }
  var poolDoor = () => ({ leaf: leaf(), frame: frame() });

  // src/gfx/poolmat.js
  var WT = null;
  function waterTex() {
    if (WT) return WT;
    WT = new DataTexture(new Uint8Array(256 * 256 * 4).fill(128), 256, 256, RGBAFormat);
    WT.wrapS = WT.wrapT = RepeatWrapping;
    WT.magFilter = LinearFilter;
    WT.minFilter = LinearMipmapLinearFilter;
    WT.generateMipmaps = true;
    WT.anisotropy = 4;
    WT.needsUpdate = true;
    return WT;
  }
  var sun = new Vector3(0.66, 0.4, 0.47).normalize();
  var POOLF = (
    /* glsl */
    `uniform sampler2D tW; uniform vec4 uHole[2]; const float WATER = ${WATER.toFixed(3)}; const vec3 SUN = vec3(${sun.toArray().map((v) => v.toFixed(4)).join(",")}), SUNC0 = vec3(1.55, 1.30, .98);
#define SUNC (SUNC0 * uPow)

float ln(float x, float w) { float f = max(fwidth(x), .002), a = x - f * .5, b = x + f * .5; return clamp((floor(b) * w + min(fract(b), w) - floor(a) * w - min(fract(a), w)) / f, 0., 1.); }
float caus(vec2 p) { float a = texture2D(tW, p * .30 + uTime * vec2(.010, .014)).r, b = texture2D(tW, p.yx * .26 + .37 - uTime * vec2(.013, -.007)).r; return min(a, b) * 4.1; }          // about 1 on average
vec4 hall(vec2 p) { vec2 c = mod(floor((p - .4) / 16.), 61.); return vec4(hash12(c + 7.), hash12(c + 19.3), hash12(c + 41.7), hash12(c + 3.1)); }
vec3 glaze(vec2 p) { float h = hall(p).y; return h < .66 ? vec3(.80, .755, .625) : (h < .78 ? vec3(.80, .80, .76) : (h < .87 ? vec3(.68, .77, .69) : (h < .91 ? vec3(.80, .69, .62) : vec3(.68, .75, .77)))); }
vec4 plan(vec2 p) { vec4 v = texture2D(uSM, (p + uBase) / SPAN); v.g *= uPow; return v; }
float soft(float L) { return .34 * gOut + 1.02 * L / (1. + .35 * L); }
// light that comes in flat through the tall windows: the light map tells how far away the opening is
float slant(vec2 p, float y) { float d = texture2D(uLM, (p + uBase) / SPAN).a * 10.; if (d < .25) return 0.; float h = y + d * .13; return smoothstep(.15, .55, h) * (1. - smoothstep(3.05, 3.5, h)) * smoothstep(.25, .9, d) * exp(-d * .055) * gOut; }
#define WINC (vec3(1.30, 1.32, 1.20) * uPow)
// daylight that falls down through the round hole in a ceiling
float shaft(vec3 p) { float o = 0.; for (int i = 0; i < 2; i++) if (uHole[i].z > .5) o = max(o, smoothstep(uHole[i].z + .9, uHole[i].z - 1.2, distance(p.xz, uHole[i].xy))); return o * gOut * (p.y > CEIL ? .85 : .9 * exp((p.y - CEIL) * .10)); }
// is the sun here? q = the point, n steps on the way up
float sunAt(vec3 q) { if (q.y > CEIL - .02) return 0.; float t = (CEIL - q.y) / SUN.y; float o = smoothstep(.12, .95, plan(q.xz + SUN.xz * t).g) * gOut; if (o < .01) return 0.;
  #if NORMALS == 1
  const int N = 11;
  #else
  const int N = 6;
  #endif
  for (int i = 0; i < N; i++) { float k = (float(i) + .5) / float(N); vec3 r = q + SUN * t * k; float b = plan(r.xz).b; o *= 1. - .85 * smoothstep(.55, 1., b); if (r.y > 3.15) o *= 1. - smoothstep(.55, .68, b); if (o < .01) return 0.; } return o; }
float sunQuick(vec3 q) { return smoothstep(.12, .95, plan(q.xz + SUN.xz * (CEIL - q.y) / SUN.y).g) * gOut; }
// the sun once more, thrown up from the water onto walls and ceilings
vec3 glint(vec3 p, vec3 n) { float up = p.y - WATER; if (up < .02) return vec3(0.); vec2 w = p.xz + SUN.xz * up / SUN.y; vec4 a = plan(w); if (a.a < .02) return vec3(0.); float s = sunQuick(vec3(w.x, WATER, w.y)); if (s < .01) return vec3(0.); vec3 d = vec3(-SUN.x, SUN.y, -SUN.z); float c = caus(w * .62); return SUNC * s * smoothstep(.02, .10, a.a) * max(0., dot(n, -d)) * .42 * (.15 + c * c * .62); }
// how a tile looks from far away, with its light: for what is mirrored
vec3 far(vec3 h, vec3 d) { vec3 c = glaze(h.xz - d.xz * .4); float g = 1. - .13 * step(.93, fract(h.y * 5.)) - .10 * step(.93, fract((h.x + h.z) * 5.)); vec4 l = lightAt(h.xz - d.xz * .35); vec3 q = h - d * .12; float win = plan(h.xz + d.xz * .12).a; if (win > .955 && h.y > .30 && h.y < 3.46) return vec3(2.3, 2.45, 2.38) * gOut; return c * g * (WINC * slant(h.xz - d.xz * .35, h.y) * .8 + LAMP * soft(l.x) * .92 + SUNC * sunQuick(q) * .42 + glint(q, -normalize(vec3(d.x, 0., d.z))) * .8); }
vec3 skyc(vec2 p) { float c = texture2D(tW, p * .021 + uTime * .0011).g, e = texture2D(tW, p * .047 - uTime * .0007 + .4).g, d = smoothstep(.50, .78, c * .7 + e * .36); return mix(vec3(.46, .70, 1.05), vec3(1.18, 1.14, 1.08), d) * mix(.012, 1.35, uPow); }
// follow a mirrored ray through the room: walls, columns, arches, the ceiling and its openings
vec3 room(vec3 p, vec3 r) { r.y = max(r.y, .015); float tc = (CEIL - p.y) / r.y, t = .12, pt = 0., hl = max(length(r.xz), .05); bool hit = false; vec3 h = p;
  #if NORMALS == 1
  const int N = 16;
  #else
  const int N = 9;
  #endif
  for (int i = 0; i < N; i++) { h = p + r * t; if (h.y > CEIL) break; float b = plan(h.xz).b; if (b > .86 || (b > .62 && h.y > 3.15)) { hit = true; break; } pt = t; t += max(.16, (b > .5 ? .2 : mix(1.25, .26, smoothstep(.0, .42, b)))) / hl * (NORMALS == 1 ? 1. : 1.7); }
  if (hit) { float a = pt, b = t; for (int i = 0; i < 3; i++) { float m = (a + b) * .5; vec3 q = p + r * m; float s = plan(q.xz).b; if (s > .86 || (s > .62 && q.y > 3.15)) b = m; else a = m; } h = p + r * b; vec3 c = far(h, r); return mix(c, uHaze * mix(.01, 1., uPow), 1. - exp(-b * .012)); }
  if (tc < t + 6.) { h = p + r * tc; vec4 q = plan(h.xz); vec4 l = lightAt(h.xz); vec3 c = glaze(h.xz) * (LAMP * (soft(l.x) * .55 + q.g * .3) + glint(vec3(h.x, CEIL - .01, h.z), vec3(0., -1., 0.)) * .8); return mix(c, skyc(h.xz + r.xz / r.y * 7.), smoothstep(.45, .75, q.r) * gOut); }
  return uHaze * .8 * mix(.01, 1., uPow); }
vec3 sunk(vec3 c, float y, vec3 V, float L, vec2 p, float s) { if (y > WATER) return c; float d = WATER - y, way = d * (1. + 1. / max(.30, abs(V.y))); if (cameraPosition.y < WATER) way = d * .6 + vD * .7; c *= exp(-way * vec3(.80, .125, .20)); return mix(c, vec3(.012, .150, .128) * (L + s * 1.6), 1. - exp(-way * .25)); }
vec2 rip(vec2 p) { return (texture2D(tW, p * .13 + uTime * vec2(.009, .012)).ba - .5) + (texture2D(tW, p.yx * .31 - uTime * vec2(.017, .011)).ba - .5) * .55; }
`
  );
  var HOLES = U2.uHole;

  // src/world/poolview.js
  var PAS = [[0.24, 0.5, 0.52], [0.72, 0.32, 0.34], [0.34, 0.54, 0.38], [0.45, 0.42, 0.6], [0.8, 0.62, 0.26]];
  var WHITE = [0.8, 0.785, 0.72];
  var TOPA = 3.15;
  var LINES = ["it is okay now", "you have been here before", "stay as long as you like", "do you remember the water", "nobody is looking for you", "it was always sunday", "mom is almost here", "you can wake up later"];
  var Geo2 = class {
    constructor() {
      this.p = [];
      this.n = [];
      this.k = [];
      this.c = [];
      this.i = [];
      this.t = [];
    }
    v(p, n2, k, c, t) {
      this.p.push(...p);
      this.n.push(...n2);
      this.k.push(k);
      this.c.push(c[0], c[1], c[2], c[3] || 0);
      this.t.push(...t || [0, 0]);
      return this.k.length - 1;
    }
    quad(a, b, c, d, k, col = WHITE, uv) {
      const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w2 = [d[0] - b[0], d[1] - b[1], d[2] - b[2]], n2 = [u[1] * w2[2] - u[2] * w2[1], u[2] * w2[0] - u[0] * w2[2], u[0] * w2[1] - u[1] * w2[0]], l = Math.hypot(...n2) || 1, N = n2.map((q) => q / l), s = [a, b, c, d].map((q, i) => this.v(q, N, k, col, uv && uv[i]));
      this.i.push(s[0], s[1], s[2], s[0], s[2], s[3]);
    }
    box(x0, y0, z0, x1, y1, z1, k, col, top = k) {
      this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], top, col);
      this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], k, col);
      this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], k, col);
      this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], k, col);
      this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], k, col);
      this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], k, col);
    }
    grid(nu, nv, f, k, col) {
      const s = this.k.length;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        const [p, n2, c] = f(i / nu, j / nv);
        this.v(p, n2, k, c || col);
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const a = s + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
        this.i.push(a, b, d, a, d, c);
      }
    }
    tbox(x0, y0, z0, x1, y1, z1) {
      const s = this.k.length;
      this.box(x0, y0, z0, x1, y1, z1, 0, WHITE, 8);
      for (let i = s; i < this.k.length; i++) {
        const n2 = [this.n[i * 3], this.n[i * 3 + 1], this.n[i * 3 + 2]], p = [this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]];
        this.t[i * 2] = Math.abs(n2[0]) > 0.5 ? p[2] : p[0];
        this.t[i * 2 + 1] = Math.abs(n2[1]) > 0.5 ? p[2] : p[1];
      }
    }
    tube(pts, r, k, col, n2 = 8) {
      this.grid(n2, pts.length - 1, (u, v) => {
        const i = Math.round(v * (pts.length - 1)), a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), s = Math.abs(d.y) > 0.9 ? new Vector3(this.ref || 1, 0, 0.01).normalize() : new Vector3(0, 1, 0), t = new Vector3().crossVectors(d, this.side || s).normalize(), w2 = new Vector3().crossVectors(t, d), q = u * 6.2832, N = t.multiplyScalar(Math.cos(q)).addScaledVector(w2, Math.sin(q));
        return [[pts[i][0] + N.x * r, pts[i][1] + N.y * r, pts[i][2] + N.z * r], N.toArray()];
      }, k, col);
    }
    ball(x, y, z, r, k, col, o = {}) {
      const sy = o.sy || 1, stripes = o.stripes;
      this.grid(o.n || 12, o.m || 8, (u, v) => {
        const a = u * 6.2832, b = (v - 0.5) * 3.1416, n2 = [Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)];
        return [[x + n2[0] * r, y + n2[1] * r * sy, z + n2[2] * r], n2, stripes ? [...stripes[Math.min(stripes.length - 1, Math.floor(u * stripes.length * 0.999))], col[3] || 0] : null];
      }, k, col);
    }
    ring(x, y, z, R, r, k, c1, c2) {
      this.grid(40, 12, (u, v) => {
        const a = u * 6.2832, b = v * 6.2832, n2 = [Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)];
        return [[x + Math.cos(a) * (R + Math.cos(b) * r), y + Math.sin(b) * r, z - Math.sin(a) * (R + Math.cos(b) * r)], n2, Math.floor(u * 7.999) % 2 ? c1 : c2];
      }, k, c1);
    }
    done(uv) {
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(this.p, 3));
      g.setAttribute("normal", new Float32BufferAttribute(this.n, 3));
      g.setAttribute("kind", new Float32BufferAttribute(this.k, 1));
      g.setAttribute("col", new Float32BufferAttribute(this.c, 4));
      if (uv) g.setAttribute("uv", new Float32BufferAttribute(this.t, 2));
      g.setIndex(this.i);
      g.computeBoundingSphere();
      return g;
    }
  };
  var DV = (
    /* glsl */
    `varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; attribute float kind; attribute vec4 col; varying float vK; varying vec3 vC; varying vec2 vUv; uniform float uTime;
void main() { vec3 p = position; vC = col.rgb; vec3 nn = normal;
#ifdef USE_INSTANCING
 p = (instanceMatrix * vec4(p, 1.)).xyz; nn = mat3(instanceMatrix) * nn; if (kind > 6.5) vC *= instanceColor;
#endif
 if (col.a > 0.) p.y += (sin(uTime * .8 + col.a * 47.) + .5 * sin(uTime * 1.37 + col.a * 91.)) * .022; vL = p; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vN = nn;
#ifdef USE_INSTANCING
 vL = position;
#endif
 vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`
  );
  var TONES = [[0.27, 0.5, 0.5], [0.66, 0.3, 0.29], [0.36, 0.5, 0.33], [0.43, 0.4, 0.58], [0.74, 0.56, 0.22], [0.7, 0.68, 0.6]];
  var M1 = new Matrix4();
  var M2 = new Matrix4();
  var C1 = new Color();
  var DF = "varying vec3 vC; varying vec2 vUv;" + POOLF + /* glsl */
  `void main() { vec3 n = normalize(vN); if (!gl_FrontFacing && vK < 5.5) n = -n; vec3 V = normalize(vP - cameraPosition); vec4 l = lightAt(vP.xz + n.xz * .15); float L = soft(l.x); vec3 c; float S = dot(n, SUN) > 0. ? sunAt(vP + n * .05) : 0.;
  if (vK > 1.5 && vK < 2.5) { float cr = texture2D(tW, vL.xy * .7 + vL.zz * .4).g; c = vC * (1.15 + .5 * cr) * (.75 + .35 * abs(dot(V, n))); }
  else if (vK > 2.5 && vK < 3.5) { // a corridor of Level 0, drawn only where one looks into it
    vec2 q = vec2((vUv.x - .5) * .90, vUv.y * 2.03); vec3 sd = vec3(vC.z, 0., -vC.x), fw = vec3(vC.x, 0., vC.z); float a = dot(V, sd), b = V.y, z = abs(dot(V, fw)); if (dot(V, fw) < 0.) { } vec3 o = vec3(q, 0.), d = vec3(a, b, max(z, .02)); float tx = ((d.x > 0. ? 1.3 : -1.3) - o.x) / (d.x > 0. ? max(d.x, 1e-4) : min(d.x, -1e-4)), ty = ((d.y > 0. ? 2.7 : 0.) - o.y) / (d.y > 0. ? max(d.y, 1e-4) : min(d.y, -1e-4)), t = min(min(tx, ty), 13. / d.z); vec3 h = o + d * t; float lamp = .55 + .6 * exp(-abs(fract(h.z / 3.6) - .5) * 3.);
    if (t == ty) c = d.y > 0. ? mix(vec3(.60, .56, .36), vec3(2.4, 2.3, 1.7), step(abs(fract(h.z / 3.6) - .5), .09) * step(abs(h.x), .6)) : vec3(.50, .43, .22) * (.8 + .4 * hash12(floor(h.xz * 40.))); else c = vec3(.72, .62, .28) * (.9 + .1 * step(.5, fract((t == tx ? h.z : h.x) * 5.)));
    c *= lamp * mix(1., .45, smoothstep(2., 13., h.z)); c *= mix(1., .82 + .18 * sin(uTime * 31.), step(.985, hash12(vec2(floor(uTime * 9.), 3.)))); gl_FragColor = vec4(finish(c, vD * .5, vP, 1.), 1.);
    #include <colorspace_fragment>
    return; }
  else if (vK > 5.5 && vK < 6.5) { // a window: only light, and a deep edge of tile that it runs over
    vec3 f = -normalize(vN); vec3 rt = abs(f.x) > .5 ? vec3(0., 0., 1.) : vec3(1., 0., 0.); vec3 d = vec3(dot(V, rt), V.y, max(.04, dot(V, f))); float dp = vC.x < .3 ? .16 : .42; vec2 p = vUv, q = p + d.xy / d.z * dp; float hw = vC.x, ys = vC.y, rs = vC.z; float yy = vP.y + d.y / d.z * dp, in1 = yy > ys ? 1. - length(vec2(q.x / hw, (yy - ys) / rs)) : min(1. - abs(q.x) / hw, q.y * 4.);
    if (hw > 8.) c = vec3(2.3, 2.42, 2.36); else if (in1 < 0.) { vec3 t = glaze(vP.xz - f.xz * .6); float side = smoothstep(0., dp, d.z * min(abs((abs(p.x) - hw) / d.x), .6)); c = t * vec3(1.30, 1.38, 1.32) * mix(.85, 1.8, side); } else c = vec3(2.5, 2.62, 2.56);
    c *= mix(.3, 1., gOut); gl_FragColor = vec4(finish(c, vD * .5, vP, 1.), 1.);
    #include <colorspace_fragment>
    return; }
  else if (vK > 4.5 && vK < 5.5) { vec3 r = reflect(V, n); vec3 e = room(vP + n * .03, r.y < 0. ? vec3(r.x, .02 + abs(r.y) * .3, r.z) : r); if (r.y < 0.) e = mix(e, glaze(vP.xz) * LAMP * L * .8, smoothstep(0., -.5, r.y)); c = vC * e * (.95 + .4 * pow(1. - abs(dot(V, n)), 5.)); c += SUNC * S * pow(max(0., dot(r, SUN)), 90.) * 2.5; c = sunk(c, vP.y, V, L, vP.xz, S * .5); c += vC * torch(vP, n) * .5; }
  else { float up = n.y, sh = L * (.62 + .5 * dot(n.xz, l.yz) + .34 * up); sh = max(sh, L * .25); vec3 col = vC; float rough = .25; if (vK > .5 && vK < 1.5) { float g = hash12(floor(vL.xz * 90.)), g2 = texture2D(tW, vL.xz * .6).g; col *= .55 + .6 * g + .4 * g2; rough = .95; } else if (vK > 6.5) { float br = texture2D(tW, vec2(vL.x * 2.3, vL.y * .11)).g * .5 + texture2D(tW, vec2(vL.x * 6.1 + .3, vL.y * .23)).g * .5, bl = texture2D(tW, vL.xy * .37).g; col *= .93 + .10 * br; col *= .95 + .08 * bl; col *= mix(vec3(.84, .82, .76), vec3(1.), smoothstep(0., .22, vL.y + bl * .08)); rough = .36; } else if (vK > 3.5) { col *= .90 + .2 * texture2D(tW, vec2(vL.x + vL.z, vL.y * .08) * 1.7).g; rough = .6; }
    c = col * (LAMP * sh * 1.35 + SUNC * S * max(0., dot(n, SUN)) + glint(vP, n)); float fr = .04 + .5 * pow(1. - abs(dot(V, n)), 4.); c += (mirror(vP, V, n, rough) * 1.4 + vec3(.62, .60, .52) * L * .55) * fr * (1. - rough) + SUNC * S * pow(max(0., dot(reflect(V, n), SUN)), 60.) * .5 * (1. - rough); c = sunk(c, vP.y, V, L, vP.xz, S * .5); c += col * torch(vP, n); }
  gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`;
  var SF = "varying vec3 vC; varying vec2 vUv; uniform sampler2D tT;" + POOLF + /* glsl */
  `void main() { vec3 n = normalize(vN), V = normalize(vP - cameraPosition); float L = soft(lightAt(vP.xz).x), f = abs(dot(V, n)), a; vec3 c;
  if (vK < .5) { float w = texture2D(tW, vL.xz * .35 + vL.y * .4 + uTime * .004).g; a = smoothstep(.12, .75, f + (w - .5) * .5) * .85; c = mix(vC, vec3(1.), smoothstep(-.5, .7, n.y) * .8 + .1) * (.55 + .6 * L); }
  else if (vK < 1.5) { a = .34 * smoothstep(0., .25, vUv.y) * smoothstep(1., .75, vUv.y) * (.7 + .3 * texture2D(tW, vP.xy * .1).g) * smoothstep(-.1, .8, vP.y); c = vC * 1.25; }
  else if (vK > 2.5) { // light that hangs in the damp air in front of the windows
    vec2 p = vUv; float dx, dy; if (vC.x > .5) { float k = (p.x - 2.7) / 3.3333; dx = abs(p.x - 2.7 - 3.3333 * clamp(floor(k + .5), 0., 3.)) - 1.1; dy = max(p.y - 3.5 + max(0., 1. - sqrt(max(0., 1. - min(1., pow(max(0., dx + 1.1) / 1.1, 2.))))), .30 - p.y); } else { float k = (p.x - 1.7) / 1.2; dx = abs(p.x - 1.7 - 1.2 * clamp(floor(k + .5), 0., 10.)) - .2; dy = max(p.y - 3.42, .32 - p.y); }
    float g = length(max(vec2(dx, dy), 0.)); a = (exp(-g * 5.0) * .46 + exp(-g * 1.7) * .26) * smoothstep(1.46, 1.9, p.x) * smoothstep(13.94, 13.5, p.x) * smoothstep(3.61, 3.45, p.y) * smoothstep(.03, .20, p.y) * smoothstep(.05, .45, f) * smoothstep(.2, 1.6, vD); c = vec3(1.55, 1.68, 1.60); a *= mix(.2, 1., gOut); }
  else { a = texture2D(tT, vUv).r * .78; c = vC * L * 1.1; }
  if (a < .01) discard; gl_FragColor = vec4(finish(c, vD, vP, L), a);
  #include <colorspace_fragment>
}`;
  var Pools = class {
    constructor(world, scene, tex) {
      this.w = world;
      this.scene = scene;
      this.on = /* @__PURE__ */ new Map();
      this.at = "";
      this.cell = /* @__PURE__ */ new Map();
      this.doors = [];
      this.slides = [];
      this.crew = new Crew("pools");
      this.todo = [];
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 512;
      const x = cv.getContext("2d");
      x.fillStyle = "#000";
      x.fillRect(0, 0, 1024, 512);
      x.fillStyle = "#fff";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.font = 'italic 62px Georgia, "Times New Roman", serif';
      LINES.forEach((s, i) => {
        x.fillText(s, 512, 32 + i * 64);
      });
      const t = new CanvasTexture(cv);
      t.anisotropy = 4;
      const u = { uHole: HOLES, tW: { value: waterTex() }, tT: { value: t } };
      this.mt = world.pm.arch;
      this.md = make({ vs: DV, fs: DF, u, m: { side: DoubleSide } });
      this.ms = make({ vs: DV, fs: SF, u, m: { transparent: true, depthWrite: false, side: DoubleSide } });
    }
    update() {
      const c = this.w.center, k = c && this.w.pool ? this.w.seed + ":" + Math.floor(c[0] / 2) + "," + Math.floor(c[1] / 2) : "";
      if (k === this.at) {
        if (this.left) {
          this.next();
          this.sum();
        }
        return;
      }
      this.at = k;
      const want = /* @__PURE__ */ new Map();
      if (k) {
        const bx = Math.floor(c[0] / 2), bz = Math.floor(c[1] / 2);
        for (let z = bz - 1; z <= bz + 1; z++) for (let x = bx - 1; x <= bx + 1; x++) if (isPool(z)) want.set(this.w.seed + ":" + x + ":" + z, [x, z]);
      }
      for (const [q, g] of this.on) if (!want.has(q)) {
        g.group.traverse((o) => o.geometry && o.geometry.dispose());
        g.group.removeFromParent();
        this.on.delete(q);
      }
      const C = this.crew;
      C.keep(want);
      this.todo = [...want].filter(([q]) => !this.on.has(q) && !C.has(q));
      if (!this.w.fast && C.send(this.w.seed, this.todo)) this.todo = [];
      else this.all();
      this.sum();
    }
    next() {
      const C = this.crew;
      if (C.got.length) this.hang(C.got.shift());
      else if (this.todo.length) this.make(this.todo.shift());
    }
    get left() {
      return this.todo.length + this.crew.left;
    }
    all() {
      const C = this.crew;
      if (!this.left) return;
      while (C.got.length) this.hang(C.got.shift());
      for (const q of C.take()) this.make(q);
      while (this.todo.length) this.make(this.todo.shift());
      this.sum();
    }
    make([q, [x, z]]) {
      this.on.set(q, this.build(poolPlan(this.w.seed, x, z)));
    }
    hang([q, [x, z], d]) {
      if (this.on.has(q)) return;
      if (!d || d.none) {
        this.make([q, [x, z]]);
        return;
      }
      const g = new Group();
      g.position.fromArray(d.at);
      for (const o of d.mesh) g.add(mesh(o, this));
      this.scene.add(g);
      this.on.set(q, { P: poolPlan(this.w.seed, x, z), group: g, floats: d.floats, boxes: d.boxes, slides: d.slides, door: d.door });
    }
    // what is known about all of them together
    sum() {
      const c = this.w.center;
      if (this.sumN === this.at + this.on.size) return;
      this.sumN = this.at + this.on.size;
      const SP = [...this.on.values()].flatMap((g) => g.P.spiral.map((q) => [g.P.bx * BLM + q.x, g.P.bz * BLM + q.z])).sort((a, b) => Math.hypot(a[0] - c[0] * 24, a[1] - c[1] * 24) - Math.hypot(b[0] - c[0] * 24, b[1] - c[1] * 24));
      this.holes = SP;
      for (let i = 0; i < 2; i++) this.w.U.uHole.value[i].set(...SP[i] ? [SP[i][0], SP[i][1], SPIRAL.hole, 0] : [0, 0, 0, 0]);
      const in9 = this.in9 || (this.in9 = /* @__PURE__ */ new Set());
      if ([...in9].some((g) => ![...this.on.values()].includes(g))) {
        in9.clear();
        this.cell.clear();
      }
      this.doors = [];
      this.slides = [];
      for (const g of this.on.values()) {
        if (g.door) this.doors.push(g.door);
        this.slides.push(...g.slides);
        if (in9.has(g)) continue;
        in9.add(g);
        for (const b of g.boxes) {
          const r = Math.hypot(b.w, b.d) + 0.45;
          for (let z = Math.floor((b.z - r) / 3); z <= Math.floor((b.z + r) / 3); z++) for (let x = Math.floor((b.x - r) / 3); x <= Math.floor((b.x + r) / 3); x++) {
            const q = x + "," + z;
            if (!this.cell.has(q)) this.cell.set(q, []);
            this.cell.get(q).push(b);
          }
        }
      }
    }
    // doors are drawn from two models, however many there are
    putDoor(m2, v, tone, hot) {
      if (!this.dm) {
        const g = poolDoor();
        this.dm = [g.frame, g.leaf].map((q) => {
          const n3 = new InstancedMesh(q, this.md, 48);
          n3.instanceColor = new InstancedBufferAttribute(new Float32Array(48 * 3), 3);
          n3.frustumCulled = false;
          n3.count = 0;
          this.scene.add(n3);
          return n3;
        });
        this.dn = 0;
      }
      const n2 = this.dn;
      if (n2 >= 48) return;
      const o = this.w.center, ox = o[0] * CHM, oz = o[1] * CHM;
      this.dm.forEach((q) => q.position.set(ox, 0, oz));
      M1.copy(m2);
      M1.elements[12] -= ox;
      M1.elements[14] -= oz;
      this.dm[0].setMatrixAt(n2, M1);
      this.dm[0].setColorAt(n2, tone === 9 ? C1.setRGB(0.6, 0.5, 0.22) : C1.setRGB(0.76, 0.745, 0.68));
      M1.multiply(M2.makeTranslation(-LW / 2 + PIVOT[0], 0, PIVOT[1])).multiply(M2.makeRotationY(v)).multiply(M2.makeTranslation(-PIVOT[0], 0, -PIVOT[1]));
      this.dm[1].setMatrixAt(n2, M1);
      const t = tone === 9 ? [0.7, 0.55, 0.14] : TONES[tone % 6];
      this.dm[1].setColorAt(n2, C1.setRGB(...t).multiplyScalar(1 + 0.28 * (hot || 0)));
      this.dn++;
    }
    endDoors() {
      if (this.w.pool) {
        for (const g of this.on.values()) if (g.door) this.putDoor(g.door.m || (g.door.m = new Matrix4().makeRotationY(g.door.r * Math.PI / 2).setPosition(g.door.x, 0, g.door.z)), -1.75, 9, 0);
      }
      if (!this.dm) return;
      for (const q of this.dm) {
        q.count = this.dn;
        q.visible = this.dn > 0;
        if (this.dn) {
          q.instanceMatrix.needsUpdate = true;
          q.instanceColor.needsUpdate = true;
        }
      }
      this.dn = 0;
    }
    hole(x, z) {
      return (this.holes || []).some((q) => Math.hypot(q[0] - x, q[1] - z) < SPIRAL.hole);
    }
    boxes(x, z) {
      return this.cell.size ? this.cell.get(Math.floor(x / 3) + "," + Math.floor(z / 3)) || [] : [];
    }
    build(P) {
      const floats = [], X = P.bx * BLM, Z2 = P.bz * BLM, A = new Geo2(), D = new Geo2(), C = new Geo2(), B = [], S = [], r = rand(this.w.seed, P.bx, P.bz, 3750), solid = (x0, z0, x1, z1, y, h, low) => B.push({ x: X + (x0 + x1) / 2, z: Z2 + (z0 + z1) / 2, w: Math.abs(x1 - x0) / 2, d: Math.abs(z1 - z0) / 2, c: 1, s: 0, y, h, low }), pas = (n2) => PAS[(n2 % 5 + 5) % 5], fl = (c) => [...c, 0.02 + r() * 0.97];
      const K2 = this.shape || (this.shape = (out, holes) => {
        const v = (p) => p.map((q) => new Vector2(q[0], q[1])), c = v(out), h = holes.map(v);
        if (ShapeUtils.isClockWise(c)) {
          c.reverse();
          out = [...out].reverse();
        }
        holes = holes.map((q, i) => {
          if (!ShapeUtils.isClockWise(h[i])) {
            h[i].reverse();
            return [...q].reverse();
          }
          return q;
        });
        return [[...out, ...holes.flat()], ShapeUtils.triangulateShape(c, h)];
      }), flat2 = (out, holes, y, k) => {
        if (out.length < 3) return;
        const [p, t] = K2(out, holes), s = A.k.length;
        for (const q of p) A.v([q[0], y, q[1]], [0, 1, 0], k, WHITE, [q[0], q[1]]);
        for (const f of t) A.i.push(s + f[0], s + f[2], s + f[1]);
      };
      const strip = (pts, nor, y0, y1, k, len) => {
        for (let i = 0; i + 1 < pts.length; i++) {
          const a = pts[i], b = pts[i + 1], n2 = nor[i], m2 = nor[i + 1], s = A.k.length, u = len[i], w2 = len[i + 1];
          A.v([a[0], y0, a[1]], [n2[0], 0, n2[1]], k, WHITE, [u, y0]);
          A.v([b[0], y0, b[1]], [m2[0], 0, m2[1]], k, WHITE, [w2, y0]);
          A.v([b[0], y1, b[1]], [m2[0], 0, m2[1]], k, WHITE, [w2, y1]);
          A.v([a[0], y1, a[1]], [n2[0], 0, n2[1]], k, WHITE, [u, y1]);
          A.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
        }
      };
      const clip = (P2, f) => {
        const o = [];
        for (let i = 0; i < P2.length; i++) {
          const a = P2[i], b = P2[(i + 1) % P2.length], u = f(a), v = f(b);
          if (u >= 0) o.push(a);
          if (u >= 0 !== v >= 0) {
            const t = u / (u - v);
            o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
          }
        }
        return o;
      };
      const water = (b) => {
        const Q = b.poly, N = Q.length, Y = (d) => -d * CM, nr = Q.map((p, i) => {
          const a = Q[(i + N - 1) % N], c = Q[(i + 1) % N], x = c[1] - a[1], z = -(c[0] - a[0]), l = Math.hypot(x, z) || 1;
          return [-x / l, -z / l];
        }), ln = [0];
        for (let i = 0; i < N; i++) ln.push(ln[i] + Math.hypot(Q[(i + 1) % N][0] - Q[i][0], Q[(i + 1) % N][1] - Q[i][1]));
        const k = Math.max(1, Math.round(ln[N] / 0.2)) * 0.2 / ln[N], L = ln.map((v) => v * k);
        for (let i = 0; i < b.d.length; i++) {
          const lo = i ? b.cut[i - 1] : -1, hi = i < b.cut.length ? b.cut[i] : 1e6, h = b.next && i === b.d.length - 1 ? [b.next.poly] : [];
          let p = Q;
          if (i) p = clip(p, (q) => b.v(q[0], q[1]) - lo);
          if (i < b.cut.length) p = clip(p, (q) => hi - b.v(q[0], q[1]));
          flat2(p, h, Y(b.d[i]), 9);
          if (i < b.cut.length) {
            const x = [];
            for (let j = 0; j < N; j++) {
              const a = Q[j], c = Q[(j + 1) % N], u = b.v(a[0], a[1]) - hi, w2 = b.v(c[0], c[1]) - hi;
              if (u >= 0 !== w2 >= 0) {
                const t = u / (u - w2);
                x.push([a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]);
              }
            }
            const ax = b.sd % 2 ? 1 : 0;
            x.sort((m2, n2) => m2[ax] - n2[ax]);
            const nn = [[0, 1], [-1, 0], [0, -1], [1, 0]][b.sd];
            for (let j = 0; j + 1 < x.length; j += 2) strip([x[j], x[j + 1]], [nn, nn], Y(b.d[i + 1]), Y(b.d[i]), 10, [x[j][ax], x[j + 1][ax]]);
          }
        }
        for (let i = 0; i < N; i++) {
          const a = Q[i], c = Q[(i + 1) % N], va = b.v(a[0], a[1]), vc = b.v(c[0], c[1]), cuts = [0, 1];
          for (const q of b.cut) if ((va - q) * (vc - q) < 0) cuts.push((q - va) / (vc - va));
          cuts.sort((m2, n2) => m2 - n2);
          for (let j = 0; j + 1 < cuts.length; j++) {
            const t0 = cuts[j], t1 = cuts[j + 1], P0 = [a[0] + (c[0] - a[0]) * t0, a[1] + (c[1] - a[1]) * t0], P1 = [a[0] + (c[0] - a[0]) * t1, a[1] + (c[1] - a[1]) * t1], d = b.at(b.v((P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2));
            if (d > b.base) strip([P0, P1], [nr[i], nr[(i + 1) % N]], Y(d), Y(b.base), 10, [L[i] + (L[i + 1] - L[i]) * t0, L[i] + (L[i + 1] - L[i]) * t1]);
          }
        }
        if (!b.base) {
          const prof = [[-0.012, -0.03, -1, 0.2], [-0.014, 4e-3, -0.75, 0.66], [0.012, 0.02, 0, 1], [0.19, 0.02, 0, 1], [0.2, 0, 1, 0.1]], s = A.k.length, M = prof.length;
          for (let i = 0; i <= N; i++) {
            const q = Q[i % N], n2 = nr[i % N];
            for (let j = 0; j < M; j++) {
              const [o, y, a, u] = prof[j];
              A.v([q[0] - n2[0] * o, y, q[1] - n2[1] * o], [-n2[0] * a, u, -n2[1] * a], 11, WHITE, [L[i], j < 2 ? 0 : j === 2 ? 6e-3 : 0.194]);
            }
          }
          for (let i = 0; i < N; i++) for (let j = 0; j + 1 < M; j++) {
            const e = s + i * M + j;
            A.i.push(e, e + 1, e + M + 1, e, e + M + 1, e + M);
          }
        }
      };
      for (const w2 of P.wins) {
        const sd = w2.side, hw = w2.w * PX / 2, l = (w2.line + (sd ? TW : 0)) * PX + (sd ? 4e-3 : -4e-3), u = w2.u * PX, n2 = w2.s ? [0, 0, sd ? 1 : -1] : [sd ? 1 : -1, 0, 0], N = 18, rs = w2.arch ? hw : 1e-3, ys = w2.y1 - rs, pt = (a, y, o = 0) => w2.s ? [u + a, y, l + n2[2] * o] : [l + n2[0] * o, y, u + a], s = D.k.length, V2 = [[-hw, w2.y0], [hw, w2.y0]];
        if (w2.arch) for (let i = 0; i <= N; i++) {
          const t = i / N * Math.PI;
          V2.push([Math.cos(t) * hw, ys + Math.sin(t) * rs]);
        }
        else V2.push([hw, w2.y1], [-hw, w2.y1]);
        for (const q of V2) D.v(pt(q[0], q[1]), n2, 6, [hw, ys, rs, 0], [q[0], q[1] - w2.y0]);
        for (let i = 1; i + 1 < V2.length; i++) D.i.push(s, s + i, s + i + 1);
      }
      for (const g2 of P.gates) if (g2.out) {
        const W2 = P.wins.filter((w2) => w2.s === g2.s && w2.line === g2.line && w2.u > g2.a0 - 2 && w2.u < g2.a0 + CELL), w0 = W2[0], sd = w0.side, l = (g2.line + (sd ? TW : 0)) * PX, a = g2.a0 * PX + 1.46, b = (g2.a0 + CELL - TW) * PX - 1.46, top = POOLH - 0.44;
        for (const o of [0.035]) {
          const k = l + (sd ? o : -o), Q = g2.s ? [[a, 0.03, k], [b, 0.03, k], [b, top, k], [a, top, k]] : [[k, 0.03, a], [k, 0.03, b], [k, top, b], [k, top, a]];
          C.quad(...Q, 3, [w0.arch, o, 0], [[1.46, 0.03], [b - a + 1.46, 0.03], [b - a + 1.46, top], [1.46, top]]);
        }
      }
      for (const c of P.cells) {
        if (c.kind === "out") continue;
        const X0 = c.x0 * PX, Z0 = c.z0 * PX, X1 = c.x1 * PX, Z1 = c.z1 * PX, w2 = TW * PX, y = -c.base * CM, R4 = [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]];
        flat2([[X0 - w2, Z0 - w2], [X0, Z0 - w2], [X0, Z1], [X0 - w2, Z1]], [], 0, 8);
        flat2([[X0, Z0 - w2], [X1, Z0 - w2], [X1, Z0], [X0, Z0]], [], 0, 8);
        c.pools.forEach((b, i) => {
          b.next = c.nest ? c.pools[i + 1] : null;
        });
        flat2(R4, c.nest ? [c.pools[0].poly] : c.pools.map((b) => b.poly), y, c.base ? 9 : 8);
        for (const q of c.areas) {
          const pts = [], nor = [];
          [[q.x1, q.z0, 1, -1, -Math.PI / 2], [q.x1, q.z1, 1, 1, 0], [q.x0, q.z1, -1, 1, Math.PI / 2], [q.x0, q.z0, -1, -1, Math.PI]].forEach(([x, z, sx, sz, t0], k) => {
            const R2 = q.cs[k];
            if (!R2) {
              const a = [Math.cos(t0), Math.sin(t0)], b = [Math.cos(t0 + Math.PI / 2), Math.sin(t0 + Math.PI / 2)];
              pts.push([x, z], [x, z]);
              nor.push([-a[0], -a[1]], [-b[0], -b[1]]);
              return;
            }
            const cx = x - sx * R2, cz = z - sz * R2, M3 = 10;
            for (let i = 0; i <= M3; i++) {
              const t = t0 + i / M3 * Math.PI / 2, a = Math.cos(t), b = Math.sin(t);
              pts.push([cx + a * R2, cz + b * R2]);
              nor.push([-a, -b]);
            }
            const s02 = pts.length - M3 - 1, P1 = pts.slice(s02), L2 = P1.map((_, i) => i / M3 * Math.round(R2 * Math.PI / 2 / 0.2) * 0.2);
            strip(P1, nor.slice(s02), y, POOLH, 0, L2);
          });
          pts.push(pts[0]);
          nor.push(nor[0]);
          const L = [0];
          for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
          if (c.base) strip(pts, nor, y, 0, 10, L);
          const M = 5, R = 0.42, s0 = A.k.length;
          for (let i = 0; i < pts.length; i++) for (let j = 0; j <= M; j++) {
            const t = j / M * Math.PI / 2, o = R * (1 - Math.cos(t)), h = POOLH - R + R * Math.sin(t);
            A.v([pts[i][0] + nor[i][0] * (o + 2e-3), h, pts[i][1] + nor[i][1] * (o + 2e-3)], [nor[i][0] * Math.cos(t), -Math.sin(t), nor[i][1] * Math.cos(t)], 12, WHITE, [L[i], POOLH - R + j / M * 0.6]);
          }
          for (let i = 0; i + 1 < pts.length; i++) for (let j = 0; j < M; j++) {
            const e = s0 + i * (M + 1) + j;
            A.i.push(e, e + M + 1, e + M + 2, e, e + M + 2, e + 1);
          }
        }
        c.pools.forEach(water);
      }
      for (const [x, z] of P.cols) {
        const N = 28, s = A.k.length, y0 = -Math.max(P.low(x, z), ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => P.low(x + Math.cos(k * 0.785) * COLR, z + Math.sin(k * 0.785) * COLR))) * CM, ys = [y0, WATER, 0.25, 1.5, 2.8, POOLH];
        for (let i = 0; i <= N; i++) {
          const a = i / N * 6.28318, C2 = Math.cos(a), E = Math.sin(a);
          for (const y of ys) A.v([x + C2 * COLR, y, z + E * COLR], [C2, 0, E], 0, WHITE, [-i / N * 2.8, y]);
        }
        const M = ys.length;
        for (let i = 0; i < N; i++) for (let j = 0; j + 1 < M; j++) {
          const e = s + i * M + j;
          A.i.push(e, e + 1, e + M + 1, e, e + M + 1, e + M);
        }
      }
      for (const q of P.spiral) {
        const K3 = SPIRAL, N = 40, tubeW = (R, y0, y1, inn, kind = 0) => {
          const M = Math.round(R * 6.2832 / 0.2) * 0.2, p = [], n2 = [], L = [];
          for (let i = 0; i <= N; i++) {
            const a = i / N * 6.28318, C2 = Math.cos(a), E = Math.sin(a);
            p.push([q.x + C2 * R, q.z + E * R]);
            n2.push(inn ? [-C2, -E] : [C2, E]);
            L.push(i / N * M);
          }
          strip(p, n2, y0, y1, kind, L);
        };
        tubeW(q.r, -1, K3.top, false);
        tubeW(K3.hole, POOLH + 0.24, K3.top, true);
        const at = (R, a, y) => [q.x + Math.cos(a) * R, y, q.z + Math.sin(a) * R], cy = (a, u) => [Math.cos(a) * u, 0, Math.sin(a) * u];
        {
          const M = 5, s0 = A.k.length, NN = 56, U5 = Math.round(K3.hole * 6.2832 / 0.2) * 0.2;
          for (let i = 0; i <= NN; i++) for (let j = 0; j <= M; j++) {
            const a = i / NN * 6.28318, t = j / M * Math.PI / 2;
            A.v(at(K3.hole + 0.24 * (1 - Math.sin(t)), a, POOLH + 0.24 * (1 - Math.cos(t))), [-Math.cos(a) * Math.sin(t), -Math.cos(t), -Math.sin(a) * Math.sin(t)], 13, WHITE, [i / NN * U5, j / M * 0.38]);
          }
          for (let i = 0; i < NN; i++) for (let j = 0; j < M; j++) {
            const e = s0 + i * (M + 1) + j;
            A.i.push(e, e + 1, e + M + 2, e, e + M + 2, e + M + 1);
          }
        }
        const r0 = q.r - 0.03, r1 = K3.r, soff = (a) => K3.y0 + (a - q.a0) / K3.turn * K3.rise - K3.slab, end = q.a0 + (K3.n - 1) * K3.turn, ro = (i) => i === K3.n - 1 ? K3.hole + 0.02 : r1;
        for (let i = 0; i < K3.n; i++) {
          const y = K3.y0 + i * K3.rise, last = i === K3.n - 1, a0 = q.a0 + i * K3.turn, a1 = a0 + (last ? K3.land : K3.turn), M = last ? 18 : 5, R1 = ro(i), nose = 0.022 / 2.2;
          for (let k = 0; k < M; k++) {
            const b0 = a0 + (a1 - a0) * k / M, b1 = a0 + (a1 - a0) * (k + 1) / M, T4 = [at(r0, b0, y), at(r0, b1, y), at(R1, b1, y), at(R1, b0, y)];
            A.quad(...T4, 13, WHITE, T4.map((v) => [v[0], v[2]]));
            const s0 = last ? y - K3.slab : soff(b0), s1 = last ? y - K3.slab : soff(b1), B4 = [at(R1, b0, s0), at(R1, b1, s1), at(r0, b1, s1), at(r0, b0, s0)];
            A.quad(...B4, 13, WHITE, B4.map((v) => [v[0], v[2]]));
            const e2 = A.k.length;
            for (const [b, yy] of [[b0, s0], [b1, s1], [b1, y - 0.012], [b0, y - 0.012]]) A.v(at(R1, b, yy), cy(b, 1), 13, WHITE, [R1 * b, yy]);
            A.i.push(e2, e2 + 2, e2 + 1, e2, e2 + 3, e2 + 2);
            const f = A.k.length;
            for (const [b, yy, R, u] of [[b0, y - 0.012, R1, 1], [b1, y - 0.012, R1, 1], [b1, y, R1 - 0.012, 0], [b0, y, R1 - 0.012, 0]]) A.v(at(R, b, yy), u ? cy(b, 1) : [0, 1, 0], 13, WHITE, [R1 * b, yy]);
            A.i.push(f, f + 2, f + 1, f, f + 3, f + 2);
          }
          const lo = i ? y - K3.rise : soff(a0), P5 = [[0, lo, -1, 0], [0, y - 0.06, -1, 0], [-nose, y - 0.045, -1, 0.1], [-nose * 1.3, y - 0.022, -1, 0.4], [-nose * 0.8, y - 5e-3, -0.5, 1], [0, y, 0, 1]];
          const e = A.k.length;
          for (const [da, yy, t, u] of P5) for (const R of [r0, ro(i)]) {
            const l = Math.hypot(t, u) || 1;
            A.v(at(R, a0 + da * 2.2 / R, yy), [-Math.sin(a0) * t / l, u / l, Math.cos(a0) * t / l], 13, WHITE, [R, yy]);
          }
          for (let k = 0; k + 1 < P5.length; k++) A.i.push(e + k * 2, e + k * 2 + 1, e + k * 2 + 3, e + k * 2, e + k * 2 + 3, e + k * 2 + 2);
          const n2 = last ? 6 : 1;
          for (let k = 0; k < n2; k++) {
            const m2 = a0 + (a1 - a0) * (k + 0.5) / n2, rm = (r0 + R1) / 2, wd = (a1 - a0) / n2 * rm * 0.56;
            B.push({ x: X + q.x + Math.cos(m2) * rm, z: Z2 + q.z + Math.sin(m2) * rm, w: (R1 - r0) / 2, d: wd, c: Math.cos(m2), s: -Math.sin(m2), y: y - K3.slab, h: y, low: 1 });
          }
        }
        {
          const a = end + K3.land, y = K3.y0 + (K3.n - 1) * K3.rise;
          const Q = [at(r0, a, y - K3.slab), at(ro(K3.n - 1), a, y - K3.slab), at(ro(K3.n - 1), a, y), at(r0, a, y)];
          A.quad(...Q, 13, WHITE, [[0, 0], [2, 0], [2, 0.3], [0, 0.3]]);
        }
        for (let i = 0; i < 24; i++) {
          const a = (i + 0.5) / 24 * 6.28318;
          for (const [R, w2] of [[K3.hole + 0.16, 0.15], [q.r - 0.3, 0.3]]) B.push({ x: X + q.x + Math.cos(a) * R, z: Z2 + q.z + Math.sin(a) * R, w: w2, d: R * 0.138, c: Math.cos(a), s: -Math.sin(a), y: POOLH - 0.02, h: 12, low: 0 });
        }
        const s = D.k.length;
        D.v([q.x, K3.top, q.z], [0, -1, 0], 6, [9, 9, 0.5, 0], [0, 1]);
        for (let i = 0; i <= N; i++) {
          const a = i / N * 6.28318;
          D.v([q.x + Math.cos(a) * K3.hole, K3.top, q.z + Math.sin(a) * K3.hole], [0, -1, 0], 6, [9, 9, 0.5, 0], [0, 1]);
        }
        for (let i = 0; i < N; i++) D.i.push(s, s + 1 + i, s + 2 + i);
      }
      for (const [i, g2] of P.gates.entries()) {
        const c = g2.cell;
        if ((c.h >>> 11) % 5 < 1 && !g2.inner) continue;
        for (const [a, b] of g2.open) {
          const u0 = a * PX, u1 = b * PX, w2 = u1 - u0, R = w2 / 2, rise = Math.min(R, 1.25), y0 = TOPA - rise, l0 = g2.line * PX, l1 = (g2.line + TW) * PX, N = 11, pt = (u, y, l) => g2.s ? [u, y, l] : [l, y, u], cy = (t) => y0 + rise * Math.sin(t), cu = (t) => (u0 + u1) / 2 - R * Math.cos(t);
          for (const sd of [0, 1]) {
            for (let q = 0; q < N; q++) {
              const t0 = q / N * Math.PI / 2, t1 = (q + 1) / N * Math.PI / 2, f = (t) => sd ? Math.PI - t : t, p0 = [cu(f(t0)), cy(t0)], p1 = [cu(f(t1)), cy(t1)], E = sd ? u1 : u0;
              for (const [l, s] of [[l0, -1], [l1, 1]]) {
                const Q = [pt(p0[0], p0[1], l), pt(p1[0], p1[1], l), pt(p1[0], TOPA, l), pt(p0[0], TOPA, l)], flip = s > 0 === (sd === 0) === !!g2.s;
                {
                  const V4 = flip ? Q : [Q[1], Q[0], Q[3], Q[2]];
                  A.quad(...V4, 0, WHITE, V4.map((v) => [g2.s ? v[0] : v[2], v[1]]));
                }
              }
              const a0 = pt(p0[0], p0[1], l0), a1 = pt(p1[0], p1[1], l0), b1 = pt(p1[0], p1[1], l1), b0 = pt(p0[0], p0[1], l1);
              const m0 = R * t0, m1 = R * t1, UV2 = [[m0, 0], [m1, 0], [m1, TW * PX], [m0, TW * PX]];
              if (sd === 0 === !!g2.s) A.quad(a0, a1, b1, b0, 2, WHITE, UV2);
              else A.quad(b0, b1, a1, a0, 2, WHITE, [UV2[3], UV2[2], UV2[1], UV2[0]]);
            }
          }
        }
      }
      if (P.exit) {
        const { x, z, r: rot } = P.exit, cs = [1, 0, -1, 0][rot], sn = [0, 1, 0, -1][rot], e = (a2, c2) => [x + a2 * cs + c2 * sn, z - a2 * sn + c2 * cs], q = (a2, b) => {
          const p = e(a2, -0.044);
          return [p[0], b, p[1]];
        };
        D.quad(q(-0.45, 6e-3), q(0.45, 6e-3), q(0.45, 2.036), q(-0.45, 2.036), 3, [sn, 0, cs], [[0, 0], [1, 0], [1, 1], [0, 1]]);
        for (const s2 of [-1, 1]) solid(...e(s2 * 0.45, -0.13), ...e(s2 * 0.56, 0.04), 0, 2.14, 0);
        const a = rot * Math.PI / 2 - 1.75, [hx, hz] = e(-0.45, 0), c = Math.cos(a), s = Math.sin(a);
        B.push({ x: X + hx + 0.45 * c, z: Z2 + hz - 0.45 * s, w: 0.45, d: 0.025, c, s, y: 0, h: 2.03, low: 0 });
      }
      for (const q of P.spiral) {
        const [x, z, rot] = q.door, cs = [1, 0, -1, 0][rot], sn = [0, 1, 0, -1][rot], y = SPIRAL.y0 + (SPIRAL.n - 1) * SPIRAL.rise, p = (a, b) => [x + a * cs - 0.09 * sn, y + b, z - a * sn - 0.09 * cs];
        D.quad(p(-0.46, 0), p(0.46, 0), p(0.46, 2.05), p(-0.46, 2.05), 6, [9, 9, 0.5], [[0, 1], [0, 1], [0, 1], [0, 1]]);
      }
      for (const q of P.stairs) {
        const y = q.n * q.rise, z1 = q.z + q.n * q.run;
        for (let i = 0; i < q.n; i++) {
          const h = (i + 1) * q.rise;
          A.tbox(q.x, 0, q.z + i * q.run, q.x + q.w, h, q.z + (i + 1) * q.run);
          solid(q.x, q.z + i * q.run, q.x + q.w, q.z + (i + 1) * q.run, 0, h, 1);
        }
        A.tbox(q.x, 0, z1, q.x + q.w, y, z1 + q.top);
        solid(q.x, z1, q.x + q.w, z1 + q.top, 0, y, 1);
      }
      for (const c of P.cells) {
        const h = c.h, W0 = c.x0 * PX, Z0 = c.z0 * PX, W1 = c.x1 * PX, Z1 = c.z1 * PX, mx = (W0 + W1) / 2, mz = (Z0 + Z1) / 2, pool = c.pools[0], T1 = pas(h), T2 = pas(h + 2);
        if (c.kind === "out") continue;
        if (c.kind === "exit") continue;
        const busy = P.spiral.filter((q) => q.c === c).map((q) => [q.x, q.z, SPIRAL.r + 0.15]);
        if (c.slide) this.slide(P, c, A, D, S, solid, T1, X, Z2).forEach((q) => busy.push([q[0], q[1], 0.75]));
        const wet = (x, z) => !busy.some((q) => Math.hypot(q[0] - x, q[1] - z) < q[2] + 0.55) && [[0, 0], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => [Math.cos(k * 0.785) * 0.72, Math.sin(k * 0.785) * 0.72])].every(([a, b]) => P.low(x + a, z + b) >= 15) && !P.cols.some((k) => Math.hypot(k[0] - x, k[1] - z) < 1.1), spot = () => {
          for (let i = 0; i < 14; i++) {
            const x = W0 + r() * (W1 - W0), z = Z0 + r() * (Z1 - Z0);
            if (wet(x, z)) return [x, z];
          }
          return null;
        };
        if (pool && !c.nest && h % 4) {
          const sd = (c.sd + (c.slide ? (h >>> 7) % 2 ? 1 : 3 : 2 + (h >>> 7) % 2)) % 4, Q = pool.poly, N = Q.length, want = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][sd];
          let bi = 0, bd = 9;
          Q.forEach((p2, i) => {
            const a2 = Math.atan2(p2[1] - mz, p2[0] - mx), d = Math.abs(Math.atan2(Math.sin(a2 - want), Math.cos(a2 - want)));
            if (d < bd) {
              bd = d;
              bi = i;
            }
          });
          const a = Q[(bi + N - 1) % N], b = Q[(bi + 1) % N], p = Q[bi], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
          let n2 = [-t[1], t[0]];
          if (P.low(p[0] + n2[0] * 0.4, p[1] + n2[1] * 0.4) < pool.deep) n2 = [-n2[0], -n2[1]];
          const y0 = -pool.base * CM, bot = -pool.deep * CM;
          if (P.low(p[0] + n2[0] * 0.5, p[1] + n2[1] * 0.5) === pool.deep && P.low(p[0] - n2[0] * 0.5, p[1] - n2[1] * 0.5) === pool.base && !P.cols.some((k) => Math.hypot(k[0] - p[0], k[1] - p[1]) < 1.1)) {
            busy.push([p[0] + n2[0] * 0.1, p[1] + n2[1] * 0.1, 0.45]);
            const ST = [0.62, 0.62, 0.6];
            for (const e of [-0.25, 0.25]) {
              const at = (v, y) => [p[0] + t[0] * e + n2[0] * v, y, p[1] + t[1] * e + n2[1] * v], L = [at(-0.46, y0), at(-0.46, y0 + 0.5)];
              for (let i = 0; i <= 12; i++) {
                const q = i / 12 * Math.PI * 0.5;
                L.push(at(-0.46 + 0.2 * (1 - Math.cos(q)), y0 + 0.5 + 0.2 * Math.sin(q)));
              }
              L.push(at(-0.12, y0 + 0.7));
              for (let i = 0; i <= 12; i++) {
                const q = i / 12 * Math.PI * 0.46;
                L.push(at(-0.12 + 0.26 * Math.sin(q), y0 + 0.7 - 0.26 * (1 - Math.cos(q))));
              }
              L.push(at(0.16, y0 + 0.1), at(0.16, Math.max(bot + 0.25, y0 - 1.05)));
              D.side = new Vector3(t[0], 0, t[1]);
              D.tube(L, 0.0215, 5, ST, 10);
              D.side = null;
              const f = at(-0.46, y0 + 0.012);
              D.ball(f[0], f[1], f[2], 0.046, 5, ST, { sy: 0.5, n: 12, m: 6 });
              const m2 = [at(-0.46, 0), at(0.16, 0)];
              solid(Math.min(m2[0][0], m2[1][0]) - 0.02, Math.min(m2[0][2], m2[1][2]) - 0.02, Math.max(m2[0][0], m2[1][0]) + 0.02, Math.max(m2[0][2], m2[1][2]) + 0.02, y0, y0 + 0.7, 0);
            }
            for (let y = y0 - 0.3; y > Math.max(bot + 0.2, y0 - 1.06); y -= 0.28) {
              D.side = null;
              D.tube([-0.25, -0.1, 0.1, 0.25].map((e) => [p[0] + t[0] * e + n2[0] * 0.16, y, p[1] + t[1] * e + n2[1] * 0.16]), 0.024, 5, ST, 8);
            }
          }
        }
        const nf = pool ? [0, 0, 1, 1, 2, 3][r.int(0, 5)] : 0;
        for (let i = 0; i < nf; i++) {
          const p = spot();
          if (!p) continue;
          busy.push([...p, 0.55]);
          floats.push([X + p[0], Z2 + p[1], 0.5]);
          const q = r();
          if (q < 0.5) {
            const b = fl(pas(r.int(0, 4)));
            D.ring(p[0], WATER + 0.05, p[1], 0.38 + r() * 0.1, 0.12, 0, b, [...WHITE, b[3]]);
          } else if (q < 0.8) {
            const b = fl(WHITE), R = 0.19 + r() * 0.07, k = r.int(0, 4);
            D.ball(p[0], WATER + R * 0.72, p[1], R, 0, b, { stripes: [pas(k), WHITE, pas(k + 1), WHITE, pas(k + 3), WHITE], n: 18, m: 12 });
          } else {
            const y = WATER + 0.015, b = fl([0.9, 0.66, 0.1]), a = r() * 6.28, f = [Math.cos(a), Math.sin(a)], s = 0.42;
            D.ball(p[0], y + 0.05 * s * 2, p[1], 0.15 * s * 1.6, 0, b, { sy: 0.72 });
            D.ball(p[0] + f[0] * 0.11 * s * 1.6, y + 0.24 * s * 1.5, p[1] + f[1] * 0.11 * s * 1.6, 0.088 * s * 1.6, 0, b);
            D.ball(p[0] + f[0] * 0.2 * s * 1.6, y + 0.225 * s * 1.5, p[1] + f[1] * 0.2 * s * 1.6, 0.034 * s * 1.6, 0, [0.85, 0.3, 0.06, b[3]], { sy: 0.5, n: 8, m: 6 });
          }
        }
        if (c.kind === "play") {
          if (h % 3 === 1) {
            const x = W0 + 4.2, z = mz, R = 2.6;
            D.grid(28, 5, (u, v) => {
              const a = u * 6.2832, q = 1 - v, e = R * q * (1 + 0.1 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 5));
              return [[x + Math.cos(a) * e, 0.012 + 0.16 * (1 - q * q), z - Math.sin(a) * e], [Math.cos(a) * 0.12, 1, -Math.sin(a) * 0.12]];
            }, 1, [0.12, 0.22, 0.055]);
            for (let i = 0; i < 24; i++) {
              const a = r() * 6.28, q = Math.sqrt(h % 2 ? 0.36 + r() * 0.64 : r()) * 0.88, px = x + Math.cos(a) * q * R, pz = z - Math.sin(a) * q * R, y0 = 0.012 + 0.16 * (1 - q * q), H2 = 0.12 + r() * 0.1, pc = r() < 0.7 ? [1, 1, 0.98] : pas(1 + r.int(0, 2));
              D.box(px - 3e-3, y0, pz - 3e-3, px + 3e-3, y0 + H2, pz + 3e-3, 4, [0.14, 0.25, 0.08]);
              for (let k = 0; k < 6; k++) {
                const b = k / 6 * 6.28 + a, t = 0.034, u = [Math.cos(b), Math.sin(b)];
                D.quad([px, y0 + H2, pz], [px + u[0] * t - u[1] * 0.012, y0 + H2 + 8e-3, pz + u[1] * t + u[0] * 0.012], [px + u[0] * t * 1.25, y0 + H2 + 0.01, pz + u[1] * t * 1.25], [px + u[0] * t + u[1] * 0.012, y0 + H2 + 8e-3, pz + u[1] * t - u[0] * 0.012], 4, pc);
              }
              D.ball(px, y0 + H2 + 8e-3, pz, 0.011, 0, [1, 0.8, 0.2], { n: 6, m: 4 });
            }
          }
        }
      }
      for (const [i, g2] of P.gates.entries()) {
        const c = g2.cell;
        if ((c.h >>> 15) % 7 !== i % 2 || g2.out || g2.inner || c.kind === "out") continue;
        const E = [g2.a0, ...g2.open.flat(), g2.a0 + CELL - TW];
        let best = null;
        for (let k = 0; k < E.length; k += 2) if (!best || E[k + 1] - E[k] > best[1] - best[0]) best = [E[k], E[k + 1]];
        if (best[0] === g2.a0) best[0] += 8;
        if (best[1] === g2.a0 + CELL - TW) best[1] -= 8;
        if (best[1] - best[0] < 12) continue;
        const u = (best[0] + best[1]) / 2 * PX, w2 = Math.min(4.6, (best[1] - best[0]) * PX * 0.96), hh = w2 / 16, y = 1.72, l = (g2.line + TW) * PX + 6e-3, t = (c.h >>> 5) % 8, v1 = 1 - t / 8, v0 = 1 - (t + 1) / 8, Q = g2.s ? [[u - w2 / 2, y - hh / 2, l], [u + w2 / 2, y - hh / 2, l], [u + w2 / 2, y + hh / 2, l], [u - w2 / 2, y + hh / 2, l]] : [[l, y - hh / 2, u + w2 / 2], [l, y - hh / 2, u - w2 / 2], [l, y + hh / 2, u - w2 / 2], [l, y + hh / 2, u + w2 / 2]];
        C.quad(...Q, 2, [0.26, 0.36, 0.44], [[0, v0], [1, v0], [1, v1], [0, v1]]);
      }
      const g = new Group();
      g.position.set(X, 0, Z2);
      for (const [q, m2, o, uv] of [[A, this.mt, 0, 1], [D, this.md, 0, 1], [C, this.ms, 8, 1]]) {
        if (!q.i.length) continue;
        const s = new Mesh(q.done(uv), m2);
        s.renderOrder = o;
        g.add(s);
      }
      this.scene.add(g);
      return { P, group: g, floats, boxes: B, slides: S, door: P.exit ? { x: X + P.exit.x, z: Z2 + P.exit.z, r: P.exit.r } : null };
    }
    // a stair, a platform, and a slide into the pool
    slide(P, c, A, D, S, solid, col, X, Z2) {
      const q = c.pools[0], side = (c.sd + 2) % 4, x0 = q.x0, z0 = q.z0, x1 = q.x1, z1 = q.z1, tf = (u, v) => side === 0 ? [x0 + u, z0 + v] : side === 2 ? [x1 - u, z1 - v] : side === 1 ? [x1 - v, z0 + u] : [x0 + v, z1 - u], len = side % 2 ? z1 - z0 : x1 - x0, um = len / 2 - 1.9, bx = (u0, v0, u1, v1, y, k = 0, low = 1) => {
        const a = tf(u0, v0), b = tf(u1, v1), m2 = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
        A.tbox(m2[0], 0, m2[1], m2[2], y, m2[3]);
        solid(...m2, 0, y, low);
      };
      for (let i = 0; i < 8; i++) bx(um + i * 0.32, -1.15, um + (i + 1) * 0.32, -0.05, (i + 1) * 0.25);
      const ps = um + 8 * 0.32, pe = ps + 1.15;
      bx(ps, -1.15, pe, -0.05, 2);
      const uc = (ps + pe) / 2, tall = [[ps, -1.15, pe, -1.1], [pe - 0.05, -1.15, pe, -0.05]];
      for (const t of tall) {
        const a = tf(t[0], t[1]), b = tf(t[2], t[3]), m2 = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
        {
          const cx = (m2[0] + m2[2]) / 2, cz = (m2[1] + m2[3]) / 2, lx = m2[2] - m2[0] > m2[3] - m2[1];
          const e0 = lx ? [m2[0], cz] : [cx, m2[1]], e1 = lx ? [m2[2], cz] : [cx, m2[3]];
          for (const y of [2.45, 2.9]) D.tube([[...e0], [...e1]].map((q2) => [q2[0], y, q2[1]]), 0.02, 5, [0.62, 0.62, 0.6], 8);
          for (const q2 of [e0, e1]) D.tube([[q2[0], 2, q2[1]], [q2[0], 2.45, q2[1]], [q2[0], 2.9, q2[1]]], 0.02, 5, [0.62, 0.62, 0.6], 8);
        }
        solid(...m2, 2, 2.9, 0);
      }
      const path = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26, v = -0.1 + t * 5.2, y = 2 - 1.95 * (t < 0.06 ? 0 : Math.pow((t - 0.06) / 0.94, 0.92)) + 0.16 * Math.sin(t * 9.4) * (1 - t) * t * 4 * 0.5 + (t > 0.85 ? (t - 0.85) * (t - 0.85) * 6 : 0);
        path.push([uc + 0, y, v]);
      }
      const R = 0.44;
      D.grid(12, 26, (w2, t) => {
        const p = path[Math.round(t * 26)], a = Math.PI * (1 + w2), nu = Math.cos(a), ny = Math.sin(a), e = tf(p[0] + nu * R, p[2]), n2 = tf(p[0] - nu, p[2]), o = tf(p[0], p[2]);
        return [[e[0], p[1] + R * 0.82 + ny * R * 0.82, e[1]], [n2[0] - o[0], -ny, n2[1] - o[1]]];
      }, 0, col);
      for (const s of [-1, 1]) D.grid(6, 26, (w2, t) => {
        const p = path[Math.round(t * 26)], a = w2 * 6.283, e = tf(p[0] + s * R + Math.cos(a) * 0.035, p[2]);
        return [[e[0], p[1] + R * 0.82 + Math.sin(a) * 0.035, e[1]], [0, 1, 0]];
      }, 0, WHITE);
      for (const i of [8, 15, 21]) {
        const p = path[i], e = tf(p[0], p[2]), d = -c.pools[0].deep * CM;
        D.tube([[e[0], d, e[1]], [e[0], (d + p[1]) / 2, e[1]], [e[0], p[1], e[1]]], 0.04, 5, [0.62, 0.62, 0.6], 12);
        solid(e[0] - 0.05, e[1] - 0.05, e[0] + 0.05, e[1] + 0.05, d, p[1] - 0.3, 0);
      }
      const W2 = path.map((p) => {
        const e = tf(p[0], p[2]);
        return [X + e[0], p[1], Z2 + e[1]];
      });
      S.push({ path: W2, r: R });
      return path.map((p) => tf(p[0], p[2]));
    }
  };

  // src/world/partwork.js
  var made = (C, mats2) => {
    const o = Object.create(C.prototype);
    o.scene = { add() {
    } };
    o.w = { seed: 0 };
    for (const k of mats2) o[k] = { tag: k };
    return o;
  };
  var K = { hotel: [made(Hotel, ["m"]), hotelPlan], arcade: [made(Arcade, ["m", "h"]), arcadePlan], pools: [made(Pools, ["mt", "md", "ms"]), poolPlan] };
  function flat(m2, B, p = m2.position) {
    const g = m2.geometry, at = [];
    for (const k in g.attributes) {
      const a = g.attributes[k], i = a.isInterleavedBufferAttribute, r = i ? a.data.array : a.array;
      at.push({ k, a: r, s: a.itemSize, n: a.normalized, by: i ? a.data.stride : 0, o: i ? a.offset : 0 });
      B.add(r.buffer);
    }
    if (!g.boundingSphere) g.computeBoundingSphere();
    const s = g.boundingSphere, ix = g.index ? g.index.array : null;
    if (ix) B.add(ix.buffer);
    return { at, ix, b: [s.center.x, s.center.y, s.center.z, s.radius], m: m2.material.tag, r: m2.renderOrder, p: [p.x, p.y, p.z] };
  }
  self.onmessage = (e) => {
    const { id, kind, seed, x, z } = e.data;
    try {
      const [o, plan] = K[kind];
      o.w.seed = seed;
      const P = plan(seed, x, z);
      if (P.none) {
        self.postMessage({ id, none: 1 });
        return;
      }
      const r = o.build(P), B = /* @__PURE__ */ new Set(), d = { id, boxes: r.boxes };
      if (kind === "hotel") {
        d.mesh = flat(r.mesh, B);
        d.glow = r.glow;
        d.sub = r.sub.map((s) => {
          const q = { ...s, mesh: flat(s.mesh, B) };
          if (s.H) q.H = 1;
          if (s.q) q.q = P.rooms.indexOf(s.q);
          return q;
        });
      } else if (kind === "arcade") {
        d.mesh = r.mesh.map((m2) => flat(m2, B));
        d.P = P;
      } else {
        d.mesh = r.group.children.map((m2) => flat(m2, B));
        d.at = r.group.position.toArray();
        d.floats = r.floats;
        d.slides = r.slides;
        d.door = r.door;
      }
      self.postMessage(d, [...B]);
    } catch (err) {
      self.postMessage({ id, err: String(err && err.stack || err).slice(0, 400) });
    }
  };
})();
