const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Player
const player = {
  x: 100,
  y: canvas.height - 150,
  width: 50,
  height: 50,
  color: "cyan",
  velocityY: 0,
  jumping: false
};

// Zombies
let zombies = [];

// Score
let score = 0;

// Gravity
const gravity = 1;

// Controls
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !player.jumping) {
    player.velocityY = -15;
    player.jumping = true;
  }
});

// Spawn zombies
function spawnZombie() {
  zombies.push({
    x: canvas.width,
    y: canvas.height - 150,
    width: 50,
    height: 50,
    speed: 5
  });
}

setInterval(spawnZombie, 2000);

// Collision
function isColliding(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

// Game Loop
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Player physics
  player.y += player.velocityY;
  player.velocityY += gravity;

  if (player.y >= canvas.height - 150) {
    player.y = canvas.height - 150;
    player.jumping = false;
  }

  // Draw player
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);

  // Zombies update
  zombies.forEach((zombie, index) => {
    zombie.x -= zombie.speed;

    // Draw zombie
    ctx.fillStyle = "green";
    ctx.fillRect(zombie.x, zombie.y, zombie.width, zombie.height);

    // Collision
    if (isColliding(player, zombie)) {
      alert("Game Over! Score: " + score);
      window.location.reload();
    }

    // Remove off screen
    if (zombie.x < -50) {
      zombies.splice(index, 1);
      score++;
    }
  });

  // Score
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 20, 30);

  requestAnimationFrame(update);
}

update();