const player = document.getElementById("player");
const game = document.querySelector(".game");
const scoreDisplay = document.getElementById("score");
const imageUpload = document.getElementById("imageUpload");

let lanes = [50, 170, 290];
let currentLane = 1;
let score = 0;
let speed = 4;
let gameOver = false;

// Move Player (Keyboard)
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && currentLane > 0) {
        currentLane--;
    }
    if (e.key === "ArrowRight" && currentLane < 2) {
        currentLane++;
    }
    player.style.left = lanes[currentLane] + "px";
});

// Mobile Touch Controls
document.addEventListener("touchstart", (e) => {
    let touchX = e.touches[0].clientX;
    let screenWidth = window.innerWidth;

    if (touchX < screenWidth / 2 && currentLane > 0) {
        currentLane--;
    } else if (touchX > screenWidth / 2 && currentLane < 2) {
        currentLane++;
    }

    player.style.left = lanes[currentLane] + "px";
});

// Create Obstacles
function createObstacle() {
    if (gameOver) return;

    let obstacle = document.createElement("div");
    obstacle.classList.add("obstacle");

    let lane = Math.floor(Math.random() * 3);
    obstacle.style.left = lanes[lane] + "px";

    game.appendChild(obstacle);

    let obstacleTop = -60;

    let moveObstacle = setInterval(() => {
        if (gameOver) {
            clearInterval(moveObstacle);
            return;
        }

        obstacleTop += speed;
        obstacle.style.top = obstacleTop + "px";

        // Collision
        if (
            obstacleTop > 420 &&
            lane === currentLane
        ) {
            alert("Game Over! Score: " + score);
            gameOver = true;
            location.reload();
        }

        // Remove obstacle
        if (obstacleTop > 500) {
            obstacle.remove();
            score++;
            scoreDisplay.innerText = score;
        }

    }, 20);
}

setInterval(createObstacle, 1200);

// Upload Player Image
imageUpload.addEventListener("change", function () {
    const file = this.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        player.style.backgroundImage = `url(${e.target.result})`;
        player.style.backgroundColor = "transparent";
    };

    reader.readAsDataURL(file);
});