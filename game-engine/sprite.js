import GameObject from './game-object.js'

export default class Sprite extends GameObject {
  #image

  constructor(x, y, width, height, image) {
    super(x, y, width ?? image.width, height ?? image.height)

    this.#image = image
  }

  draw ({ canvas, context }) {
    context.drawImage(this.#image, 0, 0, this.getWidth(), this.getHeight())

    return { canvas }
  }

  static createImageFromImageUrl(url) {
    return new Promise(resolve => {
      const image = new Image()
      image.src = url

      image.addEventListener('load', () => {
        resolve(image)
      })
    })
  }
}