const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Dino settings
const dino = {
  x: 50,
  y: 150,
  width: 40,
  height: 40,
  vy: 0,
  gravity: 0.8,
  jumpPower: -13,
  isJumping: false
};

// Obstacle settings
let obstacles = [];
let obstacleTimer = 0;
let obstacleInterval = 90;

// Score
let score = 0;
let gameOver = false;

function drawDino() {
  ctx.fillStyle = '#2d2';
  ctx.fillRect(dino.x, dino.y, dino.width, dino.height);
}

function drawObstacles() {
  ctx.fillStyle = '#888';
  obstacles.forEach(obs => {
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
  });
}

function updateObstacles() {
  obstacles.forEach(obs => {
    obs.x -= 6;
  });
  // Remove off-screen obstacles
  obstacles = obstacles.filter(obs => obs.x + obs.width > 0);
  // Add new obstacle
  obstacleTimer++;
  if (obstacleTimer > obstacleInterval) {
    let height = 30 + Math.random() * 30;
    obstacles.push({
      x: canvas.width,
      y: canvas.height - height,
      width: 20 + Math.random() * 10,
      height: height
    });
    obstacleTimer = 0;
    // Speed up game
    if (obstacleInterval > 50) obstacleInterval -= 1;
  }
}

function checkCollision() {
  for (let obs of obstacles) {
    if (
      dino.x < obs.x + obs.width &&
      dino.x + dino.width > obs.x &&
      dino.y < obs.y + obs.height &&
      dino.y + dino.height > obs.y
    ) {
      gameOver = true;
    }
  }
}

function drawScore() {
  ctx.fillStyle = '#222';
  ctx.font = '20px Arial';
  ctx.fillText('Hisob: ' + score, 10, 30);
}

function resetGame() {
  obstacles = [];
  obstacleTimer = 0;
  obstacleInterval = 90;
  score = 0;
  gameOver = false;
  dino.y = 150;
  dino.vy = 0;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Yer chizish
  ctx.fillStyle = '#bbb';
  ctx.fillRect(0, canvas.height - 10, canvas.width, 10);

  drawDino();
  drawObstacles();
  drawScore();

  if (!gameOver) {
   
    dino.y += dino.vy;
    dino.vy += dino.gravity;
    if (dino.y > 150) {
      dino.y = 150;
      dino.vy = 0;
      dino.isJumping = false;
    }

    updateObstacles();
    checkCollision();


    score++;
    requestAnimationFrame(draw);
  } else {
    ctx.fillStyle = 'red';
    ctx.font = '36px Arial';
    ctx.fillText("O'yin tugadi!", 200, 100);
    ctx.font = '20px Arial';
    ctx.fillText("Qayta boshlash uchun SPACE bosing", 140, 140);
  }
}


document.addEventListener('keydown', function(e) {
  if ((e.code === 'Space' || e.key === ' ') && !dino.isJumping && !gameOver) {
    dino.vy = dino.jumpPower;
    dino.isJumping = true;
  }
  if ((e.code === 'Space' || e.key === ' ') && gameOver) {
    resetGame();
    draw();
  }
});

draw();