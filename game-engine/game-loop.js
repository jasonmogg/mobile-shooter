export default class GameLoop {
  #gameEngine
  #interval
  #lastTimestamp
  #started = false
  #timeoutId

  constructor(gameEngine, interval = 1) {
    this.#gameEngine = gameEngine
    this.#interval = interval
  }

  get isRunning () {
    return this.#started
  }

  #scheduleTimeout() {
    this.#lastTimestamp = new Date().getTime()
    this.#timeoutId = setTimeout(() => {
      this.#updateObjects()

      if (this.isRunning) {
        this.#scheduleTimeout()
      }
    }, this.#interval)
  }

  start() {
    if (!this.isRunning) {
      this.#started = true
      this.#scheduleTimeout()
    }
  }

  stop() {
    if (this.isRunning) {
      this.#started = false
      clearTimeout(this.#timeoutId)
      this.#lastTimestamp = null
      this.#timeoutId = null
    }
  }

  #updateObjects() {
    const now = new Date().getTime()
    const timeDelta = now - this.#lastTimestamp

    this.#gameEngine.getObjects().forEach(obj => {
      obj.update(timeDelta)

      if (obj.getX() + obj.getWidth() < 0
        || obj.getY() + obj.getHeight() < 0
        || obj.getX() >= this.#gameEngine.getCanvas().width
        || obj.getY() >= this.#gameEngine.getCanvas().height) {
        this.#gameEngine.removeObject(obj)
      }
    })

    this.#gameEngine.getObjects().forEach(obj => {
      if (obj.getCollisionEnabled()) {
        this.#gameEngine.getObjects().forEach(o => {
          if (obj !== o && o.getCollisionEnabled()) {
            obj.checkCollision(o)
          }
        })
      }
    })

    this.#lastTimestamp = now
  }
}