window.onload = function () {
  let canvasWidth = 900
  let canvasHeight = 600
  let ctx
  let blocksize = 30
  let delay = 100
  let snakee
  let applee
  let blockW = canvasWidth / blocksize
  let blockH = canvasHeight / blocksize
  let score
  let timeout

  init()


  function init() {
    let canvas = document.createElement('canvas');
    canvas.width = canvasWidth
    canvas.height = canvasHeight
    canvas.style.display = "block"
    canvas.style.border = "30px solid gray"
    canvas.style.margin = "50px auto"
    canvas.style.backgroundColor = "#ddd"
    let body = document.body
    body?.appendChild(canvas)
    ctx = canvas.getContext('2d');
    snakee = new Snake([[6, 4], [5, 4], [4, 4], [4, 4], [3, 4], [2, 4], [1, 4]], "down")
    applee = new Apple([10, 10]);
    score = 0
    refreshCanvas();
  }

  function refreshCanvas() {

    snakee.advance()
    if (snakee.collision()) {
      gameover()
    } else {
      if (snakee.iseatingapple(applee)) {
        snakee.ateApple = true
        applee.setnewposition()
        /*do {
          applee.setnewposition()
        } while (applee.isOnSnake(snakee));*/
        score++
      }
      ctx?.clearRect(0, 0, canvasWidth, canvasHeight);
      drawscore()
      applee.draw()
      snakee.draw()
      timeout = setTimeout(refreshCanvas, delay)
    }
  }

  function drawBlock(ctx, position) {
    let x = position[0] * blocksize
    let y = position[1] * blocksize
    ctx.fillRect(x, y, blocksize, blocksize)
  }

  document.onkeydown = function handlekeydown(e) {
    let key = e.keyCode
    let newdirection
    switch (key) {
      case 37:
        newdirection = "left"
        break;
      case 38:
        newdirection = "up"
        break;
      case 39:
        newdirection = "right"
        break;
      case 40:
        newdirection = "down"
        break;
      case 32:
        restart()
        return
      default:
        return

    }
    snakee.setDirection(newdirection)
  }
  function restart() {
    snakee = new Snake([[6, 4], [5, 4], [4, 4], [4, 4], [3, 4], [2, 4], [1, 4]], "right")
    applee = new Apple([10, 10]);
    score = 0
    clearTimeout(timeout)
    refreshCanvas();
  }
  function gameover() {
    ctx.save()
    ctx.font = "bold 70px sans-serif"
    ctx.fillStyle = "#000"
    ctx.TextAlign = "center"
    ctx.textBaseline = "middle"
    ctx.strokeStyle = "white"
    ctx.lineWidth = 5
    let centreX = canvasWidth / 2
    let centreY = canvasHeight / 2
    ctx.strokeText("Game Over", centreX - 170, centreY - 230)
    ctx.fillText("Game Over", centreX - 170, centreY - 230)
    ctx.font = "bold 30px sans-serif"
    ctx.strokeText("Appuyer sur Espace pour rejouer ", centreX - 170, centreY - 170)
    ctx.fillText("Appuyer sur Espace pour rejouer", centreX - 170, centreY - 170)
    ctx.restore()
  }
  function drawscore() {
    ctx.save()
    ctx.font = "bold 200px sans-serif"
    ctx.fillStyle = "gray"
    ctx.TextAlign = "center"
    let centreX = canvasWidth / 2
    let centreY = canvasHeight / 2
    ctx.TextBaseline = "middle"
    ctx.fillText(score.toString(), centreX, centreY)
    ctx.restore()
  }

  function Snake(body, direction) {
    this.body = body
    this.direction = direction
    this.ateApple = true

    this.draw = function () {
      ctx.save()
      ctx.fillStyle = "#ff0000"

      for (let i = 0; i < this.body.length; i++) {
        drawBlock(ctx, this.body[i])
      };
      ctx.restore()
    }

    this.advance = function () {
      let nextposition = this.body[0].slice()
      switch (this.direction) {
        case "right":
          nextposition[0] += 1
          break;
        case "left":
          nextposition[0] -= 1
          break;
        case "down":
          nextposition[1] += 1
          break;

        case "up":
          nextposition[1] -= 1
          break;
        default:
          throw new Error("Invalid direction");
          break
      }
      this.body.unshift(nextposition)
      if (!this.ateApple) {
        this.body.pop()
      } else {
        this.ateApple = false
      }
    }

    this.setDirection = function (newdirection) {
      let alloweddirection
      switch (this.direction) {
        case "up":
        case "down":
          alloweddirection = ["left", "right"]
          break;
        case "left":
        case "right":
          alloweddirection = ["up", "down"]
          break
        default:
          throw new Error("Invalid direction");
          break;
      }
      if (alloweddirection?.indexOf(newdirection) > -1) {
        this.direction = newdirection
      }

    }
    this.collision = function () {
      let wallcollision = false
      let snakecollision = false
      let head = this.body[0]
      let rest = this.body.slice(1)
      let headX = head[0]
      let headY = head[1]
      let minx = 0
      let maxx = blockW
      let miny = 0
      let maxy = blockH
      if (headX >= maxx || headX < minx) { wallcollision = true }
      if (headY >= maxy || headY < miny) { wallcollision = true }
      for (let i = 0; i < rest.length; i++) {
        if (headX === rest[i][0] && headY === rest[i][1]) { snakecollision = true }
      }
      return wallcollision || snakecollision
    }
    this.iseatingapple = function (appletoEat) {
      let head = this.body[0]
      let headX = head[0]
      let headY = head[1]
      if (headX === appletoEat.position[0] && headY === appletoEat.position[1]) {
        return true
      } else {
        return false
      }
    }

  }

  function Apple(position) {
    this.position = position
    this.draw = function () {
      ctx.beginPath()
      let radius = blocksize / 2
      let x = this.position[0] * blocksize + radius
      let y = this.position[1] * blocksize + radius
      ctx.arc(x, y, radius, 0, Math.PI * 2, true)
      ctx.fillstyle = "#39ac53"
      ctx.fill()
    }
    this.setnewposition = function () {
      let newX = Math.round(Math.random() * (blockW - 1))
      let newY = Math.round(Math.random() * (blockH - 1))
      this.position = [newX, newY]
    }
    /*this.isOnSnake = function (snaketoCheck) {
      let isonSnake = false
      for (let i = 0; i < snaketoCheck.body.length; i++) {
        if (this.position[0] === snaketoCheck[i][0] && this.position[1] === snaketoCheck[i][1]) {
          isonSnake = true
        }
      }
      return isonSnake
    }*/
  }

}
