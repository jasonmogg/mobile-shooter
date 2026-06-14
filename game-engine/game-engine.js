import GameLoop from './game-loop.js'
import RenderLoop from './render-loop.js'

export default class GameEngine {
  #canvas
  #objects = []
  #gameLoop
  #renderLoop

  constructor(canvas) {
    this.#canvas = canvas  
    this.#gameLoop = new GameLoop(this)
    this.#renderLoop = new RenderLoop(canvas, this.#objects)
  }

  addObject(obj, immediate = false) {
    this.#objects.push(obj)

    if (immediate) {
      this.#renderLoop.renderObject(obj)
    }
  }

  clear() {
    this.#objects.splice(0)
  }
  
  getCanvas() {
    return this.#canvas
  }

  getObjects() {
    return this.#objects
  }

  get isRunning() {
    return this.#gameLoop.isRunning
  }

  removeObject(obj) {
    this.#objects.splice(this.#objects.indexOf(obj), 1)
  }

  start() {
    this.#gameLoop.start()
    this.#renderLoop.start()
  }

  stop() {
    this.#gameLoop.stop()
    this.#renderLoop.stop()
  }
}