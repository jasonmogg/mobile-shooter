import Rect from './game-engine/rect.js'

export default class Floor extends Rect {
  constructor (x, y, width, height) {
    super(x, y, width, height, 'gray', 'black')
  }
}