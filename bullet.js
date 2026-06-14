import Sprite from './game-engine/sprite.js'
import sprite from './assets/sprites/bullet.png'

export default class Bullet extends Sprite {
  static async create(x, y, width, height) {
    const image = await Sprite.createImageFromImageUrl(sprite)

    return new Bullet(x, y, width, height, image)
  }

  getCollisionEnabled() {
    return true
  }
}