export default class GameObject {
  #collisionEnabled = false
  #collisionListeners = []
  #height
  #vector = [0, 0]
  #width
  #x
  #y

  constructor(x, y, width, height) {
    this.#height = height
    this.#width = width
    this.#x = x
    this.#y = y
  }

  addCollisionListener(listener) {
    this.#collisionListeners.push(listener)

    return () => {
      this.#collisionListeners.splice(this.#collisionListeners.indexOf(listener), 1)
    }
  }

  addToVector({ x, y }) {
    if (typeof x !== 'undefined') {
      this.#vector[0] += x
    }

    if (typeof y !== 'undefined') {
      this.#vector[1] += y
    }
  }

  checkCollision(obj) {
    if (!GameObject.rectanglesIntersect(this.#x, this.#y, this.#x + this.#width, this.#y + this.#height, obj.getX(), obj.getY(), obj.getX() + obj.getWidth(), obj.getY() + obj.getHeight())) {
      return false
    }

    this.#collisionListeners.forEach(listener => listener(obj))

    return true
  }

  draw({ canvas, context }) {
    // override me
  }

  getCanvasAndContext() {
    const canvas = document.createElement('canvas')
    canvas.height = this.#height
    canvas.width = this.#width

    const context = canvas.getContext('2d')

    return { canvas, context }
  }

  getCollisionEnabled() {
    return this.#collisionEnabled
  }

  getHeight() {
    return this.#height
  }

  getVector() {
    return this.#vector
  }

  getWidth() {
    return this.#width
  }

  getX() {
    return this.#x
  }

  getY() {
    return this.#y
  }

  static rectanglesIntersect (minAx, minAy, maxAx, maxAy, minBx, minBy, maxBx, maxBy ) {
    const aLeftOfB = maxAx <= minBx;
    const aRightOfB = minAx >= maxBx;
    const aAboveB = minAy >= maxBy;
    const aBelowB = maxAy <= minBy;

    return !( aLeftOfB || aRightOfB || aAboveB || aBelowB);
  }

  render() {
    const { canvas, context } = this.getCanvasAndContext()

    this.draw({ canvas, context })

    return { canvas, context }
  }

  setCollisionEnabled(value) {
    this.#collisionEnabled = value
  }

  setHeight(value) {
    this.#height = value
  }

  setPosition(x, y) {
    this.setX(x)
    this.setY(y)
  }

  setVector(x, y) {
    this.#vector[0] = x
    this.#vector[1] = y
  }

  setWidth(value) {
    this.#width = value
  }

  setX(value) {
    this.#x = Math.round(value * 10) / 10
  }

  setY(value) {
    this.#y = Math.round(value * 10) / 10
  }

  update(timeDelta) {
    this.setPosition(
      this.#x + (this.#vector[0] * timeDelta),
      this.#y + (this.#vector[1] * timeDelta)
    )
  }
}