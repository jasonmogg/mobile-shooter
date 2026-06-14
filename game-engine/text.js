import GameObject from './game-object.js'

export default class Text extends GameObject {
  #color
  #font
  #text

  constructor(x, y, width = 1000, height = 1000, text, color, font) {
    super(x, y, width, height)

    this.#color = color
    this.#font = font
    this.#text = text
  }

  getText() {
    return this.#text
  }

  draw ({ canvas, context }) {
    context.fillStyle = this.#color
    context.font = this.#font
    const metrics = context.measureText(this.#text)
    context.fillText(this.#text, 0, metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent)

    return { canvas }
  }

  setText(value) {
    this.#text = value
  }
}