export default class RenderLoop {
  #animationHandle
  #canvas
  #lastTimestamp
  #objects
  #started = false

  constructor(canvas, objects) {
    this.#canvas = canvas
    this.#objects = objects
  }

  get isRunning () {
    return this.#started
  }

  #renderFrame() {
    const context = this.#canvas.getContext('2d')

    // clear
    context.fillStyle = 'black'
    context.fillRect(0, 0, this.#canvas.width, this.#canvas.height)

    this.#objects.forEach(obj => {
      this.renderObject(obj, context)
    })

    if (this.isRunning) {
      this.#requestFrame()
    }
  }

  renderObject(obj, context = null) {
    const { canvas } = obj.render()

    if (!context) {
      context = this.#canvas.getContext('2d')
    }

    context.drawImage(canvas, obj.getX(), obj.getY())
  }

  #requestFrame() {
    this.#lastTimestamp = new Date().getTime()
    this.#animationHandle = requestAnimationFrame(this.#renderFrame.bind(this))
  }

  start() {
    if (!this.isRunning) {
      this.#started = true
      this.#requestFrame()
    }
  }

  stop() {
    if (this.isRunning) {
      this.#started = false
      cancelAnimationFrame(this.#animationHandle)
      this.#animationHandle = null
      this.#lastTimestamp = null
    }
  }
}