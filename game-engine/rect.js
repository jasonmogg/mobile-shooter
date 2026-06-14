import Shape from './shape.js'

export default class Rect extends Shape {
  constructor(x, y, width, height, fillColor, strokeColor) {
    const path = [
      [0, 0],
      [width, 0],
      [width, height],
      [0, height]
    ]

    super(x, y, width, height, path, strokeColor, fillColor)
  }

  draw({ canvas, context }) {
    context.fillStyle = this.getFillColor()
    context.strokeStyle = this.getStrokeColor()

    context.fillRect(0, 0, this.getWidth(), this.getHeight())
    context.rect(0, 0, this.getWidth(), this.getHeight())

    return { canvas }
  }
}