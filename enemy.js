import Sprite from './game-engine/sprite.js'
import sprite from './assets/sprites/enemy.png'

export default class Enemy extends Sprite {
  static async create(x, y, width, height) {
    const image = await Sprite.createImageFromImageUrl(sprite)

    return new Enemy(x, y, width, height, image)
  }

  getCollisionEnabled() {
    return true
  }
}