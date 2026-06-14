import Sprite from './game-engine/sprite.js'
import sprite from './assets/sprites/powerup.png'

export default class PowerUp extends Sprite {
  static async create(x, y, width, height) {
    const image = await Sprite.createImageFromImageUrl(sprite)

    return new PowerUp(x, y, width, height, image)
  }

  getCollisionEnabled() {
    return true
  }
}