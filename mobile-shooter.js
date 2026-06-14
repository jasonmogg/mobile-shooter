import Boundary from './boundary.js'
import Bullet from './bullet.js'
import Enemy from './enemy.js'
import Floor from './floor.js'
import GameEngine from './game-engine/game-engine.js'
import Player from './player.js'
import PowerUp from './power-up.js'
import Text from './game-engine/text.js'

const UNIT_SIZE = 50

export default class MobileShooter extends GameEngine {
  #boundary
  #enemies = []
  #floor
  #player
  #points = 0
  #pointsObject
  #poweredUpTimer

  constructor (canvas) {
    super(canvas)
  }

  async #addPowerUp() {
    const powerUp = await PowerUp.create()
    powerUp.setHeight(UNIT_SIZE)
    powerUp.setWidth(UNIT_SIZE)
    powerUp.setPosition(
      this.#floor.getX() + ((this.#floor.getWidth() - powerUp.getWidth()) * Math.random()),
      this.#floor.getY() + ((this.#floor.getHeight() - this.#player.getHeight() - powerUp.getHeight()) * Math.random())
    )
    this.addObject(powerUp)
  }

  #gameOver() {
    if (this.isRunning) {
      const text = new Text(this.getCanvas().width / 2, this.getCanvas().height / 2, undefined, undefined, 'GAME OVER', 'black', '48px sans-serif')
      this.addObject(text, true)
      this.stop()
    }
  }

  #powerUp() {
    if (this.#poweredUpTimer) {
      clearTimeout(this.#poweredUpTimer)
    }

    this.#poweredUpTimer = setTimeout(() => {
      this.#poweredUpTimer = null

      this.#addPowerUp()
    }, 5000)
  }

  async setUp() {
    // floor
    this.#floor = new Floor(0, 0, this.getCanvas().width, this.getCanvas().height)
    this.addObject(this.#floor)

    // boundary
    this.#boundary = new Boundary(0, this.getCanvas().height - 1, this.getCanvas().width, 1)
    this.addObject(this.#boundary)

    // player
    this.#player = await Player.create()
    this.#player.setHeight(UNIT_SIZE)
    this.#player.setWidth(UNIT_SIZE)
    this.#player.setPosition((this.getCanvas().width / 2) - (this.#player.getWidth() / 2), this.getCanvas().height - this.#player.getHeight())
    this.#player.addCollisionListener(obj => {
      if (obj.constructor.name === 'Enemy') {
        this.#gameOver()
      } else if (obj.constructor.name === 'PowerUp') {
        this.removeObject(obj)
        
        this.#powerUp()
      }
    })
    this.addObject(this.#player)

    // enemies
    let enemyX = 0, enemyY = 0
    for (let i = 0; i < 100; i++) {
      const enemy = await Enemy.create()
      enemy.setHeight(UNIT_SIZE)
      enemy.setWidth(UNIT_SIZE)
      enemy.setPosition(enemyX, enemyY)
      enemy.setVector(0, 0.1)

      enemyX += enemy.getWidth()

      if (enemyX + enemy.getWidth() > this.#floor.getWidth()) {
        enemyX = 0
        enemyY += enemy.getHeight()
      }

      enemy.addCollisionListener(obj => {
        if (obj.constructor.name === 'Boundary') {
          this.#gameOver()
        }  else if (obj.constructor.name === 'Bullet') {
          this.setPoints(this.#points + 1)

          this.removeObject(enemy)
          this.removeObject(obj)

          if (this.getObjects().filter(obj => obj.constructor.name === 'Enemy').length === 0) {
            this.#win()
          }
        }
      })

      this.addObject(enemy)
      this.#enemies.push(enemy)
    }

    this.#addPowerUp()

    // points
    this.#pointsObject = new Text(0, 0, undefined, undefined, this.#points, 'black', '28px Courier New Bold')
    this.addObject(this.#pointsObject)

    // events
    this.getCanvas().addEventListener('click', e => {
      if (this.isRunning) {
        this.#shoot(e.mouseX, e.mouseY)
      } else {
        this.reset()
        this.start()
      }
    })

    this.getCanvas().addEventListener('mousemove', e => {
      this.#player.setPosition(
        e.x - this.#player.getWidth() / 2,
        e.y - this.#player.getHeight() / 2
      )
    })
  }
  
  async #shoot (x, y) {
    let bullet = await Bullet.create()
    bullet.setPosition(this.#player.getX() - (this.#player.getWidth() / 2), this.#player.getY() - bullet.getHeight())
    bullet.setVector(0, -1)
    this.addObject(bullet)

    if (typeof this.#poweredUpTimer === 'number') {
      bullet = await Bullet.create()
      bullet.setPosition(this.#player.getX() - (this.#player.getWidth() / 2) - bullet.getWidth(), this.#player.getY() - bullet.getHeight())
      bullet.setVector(0, -1)
      this.addObject(bullet)
      
      bullet = await Bullet.create()
      bullet.setPosition(this.#player.getX() - (this.#player.getWidth() / 2) + bullet.getWidth(), this.#player.getY() - bullet.getHeight())
      bullet.setVector(0, -1)
      this.addObject(bullet)
    }
  }

  async reset() {
    this.stop()
    this.#points = 0
    this.clear()
    await this.setUp()
  }

  setPoints(value) {
    this.#points = value
    this.#pointsObject.setText(value)
  }

  async start() {
    if (this.getObjects().length === 0) {
      await this.reset()
    }
    
    super.start()
  }

  #win() {
    if (this.isRunning) {
      const text = new Text(this.getCanvas().width / 2, this.getCanvas().height / 2, undefined, undefined, 'YOU WIN', 'black', '48px sans-serif')
      this.addObject(text, true)
      this.stop()
    }
  }
}