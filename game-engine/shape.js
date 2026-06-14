import GameObject from './game-object.js'

export default class Shape extends GameObject {
  #fillColor
  #path
  #strokeColor

  constructor(x, y, width, height, path, strokeColor, fillColor) {
    super(x, y, width, height)
    
    this.#fillColor = fillColor
    this.#path = path
    this.#strokeColor = strokeColor
  }

  draw({ canvas, context }) {
    if (this.#path?.length > 0) {
      context.fillStyle = this.#fillColor
      context.strokeStyle = this.#strokeColor

      context.beginPath()
      context.moveTo(this.#path[0][0], this.#path[0][1])
      for (let i = 1; i < this.#path.length; i++) {
        context.lineTo(this.#path[i][0], this.#path[i][1])
      }
      context.closePath()
      context.fill()
      context.stroke()
    }

    return { canvas }
  }

  getFillColor() {
    return this.#fillColor
  }

  getStrokeColor() {
    return this.#strokeColor
  }

  setFillColor(value) {
    this.#fillColor = value
  }

  setStrokeColor(value) {
    this.#strokeColor = value
  }
}