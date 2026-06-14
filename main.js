import MobileShooter from './mobile-shooter.js'

const body = document.body
const canvas = document.createElement('canvas')

body.style.margin = '0'
body.style.overflow = 'hidden'
canvas.style.display = 'block'

canvas.width = window.innerWidth
canvas.height = window.innerHeight
body.appendChild(canvas)

const game = new MobileShooter(canvas)
game.start()