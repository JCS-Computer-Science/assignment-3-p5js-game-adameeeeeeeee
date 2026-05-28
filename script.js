let ballX = [];
let ballY = [];
let ballSpeed = [];
let ballColor = [];

let paddleX;
let score = 0;
let gameOver = false;

function setup() {
  createCanvas(400, 400);

  for (let i = 0; i < 1; i++) {
    ballX[i] = random(width);
    ballY[i] = 0;
    ballSpeed[i] = 4;
    ballColor[i] = color(random(255), random(255), random(255)); 
  }

  paddleX = width / 2;
}

function draw() {
  background(200);

 
  if (gameOver) {
    textSize(32);
    textAlign(CENTER);
    fill(0);
    text("Game Over", width / 2, height / 2);
    text("Score: " + score, width / 2, height / 2 + 40);

    textSize(20);
    text("Press SPACE to Restart", width / 2, height / 2 + 80);
    return;
  }

  
  for (let i = 0; i < ballX.length; i++) {
    fill(ballColor[i]);
    ellipse(ballX[i], ballY[i], 20, 20);
    ballY[i] += ballSpeed[i];

  
    if (
      ballY[i] > height - 30 &&
      ballX[i] > paddleX - 40 &&
      ballX[i] < paddleX + 40
    ) {
      score++;
      ballY[i] = 0;
      ballX[i] = random(width);
      ballSpeed[i] += 0.3;

      
      ballColor[i] = color(random(255), random(255), random(255));
    }

    
    if (ballY[i] > height) {
      gameOver = true;
    }
  }

  
  rectMode(CENTER);
  fill(0);
  rect(paddleX, height - 20, 80, 10);

 
  if (keyIsDown(LEFT_ARROW)) paddleX -= 10;
  if (keyIsDown(RIGHT_ARROW)) paddleX += 10;

  paddleX = constrain(paddleX, 40, width - 40);


  fill(0);
  textSize(16);
  text("Score: " + score, 10, 20);
}


function keyPressed() {
  if (key === " ") {
    restartGame();
  }
}

function restartGame() {
  score = 0;
  gameOver = false;

  for (let i = 0; i < ballX.length; i++) {
    ballX[i] = random(width);
    ballY[i] = 0;
    ballSpeed[i] = 4;
    ballColor[i] = color(random(255), random(255), random(255));
  }
}