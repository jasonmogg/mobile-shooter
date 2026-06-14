import Sprite from './game-engine/sprite.js'
import sprite from './assets/sprites/player.png'

export default class Player extends Sprite {
  static async create(x, y, width, height) {
    const image = await Sprite.createImageFromImageUrl(sprite)

    return new Player(x, y, width, height, image)
  }

  getCollisionEnabled() {
    return true
  }
}