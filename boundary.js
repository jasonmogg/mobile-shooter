import Rect from './game-engine/rect.js'

export default class Boundary extends Rect {
  constructor (x, y, width, height) {
    super(x, y, width, height, 'transparent', 'transparent')
  }

  getCollisionEnabled() {
    return true
  }
}