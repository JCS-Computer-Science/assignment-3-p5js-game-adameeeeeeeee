let ballX, ballY, ballSpeed, ballSize, ballColor;
let paddleX;
let score = 0;
let gameOver = false;

function setup() {
  createCanvas(500, 500);

  ballSize = random(15, 60);
  ballX = random(ballSize / 2, width - ballSize / 2);
  ballY = 0;
  ballSpeed = 4;
  ballColor = color(random(255), random(255), random(255));

  paddleX = width / 2;
}

function draw() {
  background(180, 220, 255);

  if (gameOver) {
    fill(0);
    textAlign(CENTER);
    textSize(40);
    text("GAME OVER", width / 2, height / 2 - 20);

    textSize(24);
    text("Final Score: " + score, width / 2, height / 2 + 20);

    textSize(18);
    text("Press SPACE to Restart", width / 2, height / 2 + 60);
    return;
  }

  fill(ballColor);
  noStroke();
  ellipse(ballX, ballY, ballSize, ballSize);

  ballY += ballSpeed;

  if (
    ballY + ballSize / 2 >= height - 27 &&
    ballY + ballSize / 2 <= height - 10 &&
    ballX >= paddleX - 50 &&
    ballX <= paddleX + 50
  ) {

    if (ballSize < 25) {
      score += 3;
    } else if (ballSize < 40) {
      score += 2;
    } else {
      score += 1;
    }

    ballSize = random(15, 60);
    ballX = random(ballSize / 2, width - ballSize / 2);
    ballY = 0;
    ballSpeed += 0.5;

    ballColor = color(
      random(255),
      random(255),
      random(255)
    );
  }

  if (ballY - ballSize / 2 > height) {
    gameOver = true;
  }
  rectMode(CENTER);
  fill(50);
  rect(paddleX, height - 20, 100, 15);

  if (keyIsDown(LEFT_ARROW)) {
    paddleX -= 10;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    paddleX += 10;
  }

  paddleX = constrain(paddleX, 50, width - 50);

  fill(0);
  textAlign(LEFT);
  textSize(26);
  text("⭐ Score: " + score, 10, 35);

  textSize(16);
  text("Speed: " + nf(ballSpeed, 1, 1), 10, 60);
}function keyPressed() {
  if (key === " ") {
    score = 0;
    gameOver = false;

    ballSize = random(15, 60);
    ballX = random(ballSize / 2, width - ballSize / 2);
    ballY = 0;
    ballSpeed = 4;

    ballColor = color(
      random(255),
      random(255),
      random(255)
    );
  }
}