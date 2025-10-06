const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const scoreDisplay = document.getElementById('score');
const gameOverScreen = document.getElementById('game-over-screen');
const finalScoreDisplay = document.getElementById('final-score');
const restartButton = document.getElementById('restart-button');
const gameContainer = document.getElementById('game-container');

// Elements for UI
const startScreen = document.getElementById('start-screen');
const startButton = document.getElementById('start-button');
const instructionsScreen = document.getElementById('instructions-screen');
const instructionsButton = document.getElementById('instructions-button');
const backToMenuButton = document.getElementById('back-to-menu-button');

let playerBottom = 0;
let isJumping = false;
let obstacleLeft = 800;
let score = 0;
let gameOver = true; 
let gameInterval;
let obstacleInterval;

const gameWidth = 800;
const playerHeight = 80;
const obstacleWidth = 40;
const obstacleHeight = 40;
const groundHeight = 0;

// --- ฟังก์ชันสำหรับเกม ---

function initGame() {
    // ซ่อนทุกอย่างที่ควรซ่อนตอนเริ่มต้น
    player.classList.add('hidden');
    obstacle.classList.add('hidden');
    scoreDisplay.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    instructionsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden'); // แสดงหน้าจอเริ่มต้น
}

function startGame() {
    // 1. Reset Game State
    playerBottom = 0;
    isJumping = false;
    obstacleLeft = gameWidth;
    score = 0;
    gameOver = false;
    scoreDisplay.textContent = `คะแนน: ${score}`;

    // 2. Hide UI Screens and Show Game Elements
    startScreen.classList.add('hidden');
    instructionsScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    
    player.classList.remove('hidden');
    obstacle.classList.remove('hidden');
    scoreDisplay.classList.remove('hidden');

    // 3. Reset Positions and Styles
    player.style.bottom = `${playerBottom}px`;
    obstacle.style.left = `${obstacleLeft}px`;

    // 4. Start Game Loops
    clearInterval(gameInterval);
    clearInterval(obstacleInterval);
    gameInterval = setInterval(gameLoop, 20); // ลูปหลัก
    obstacleInterval = setInterval(generateObstacle, 2000); // สร้างสิ่งกีดขวาง
}

function gameLoop() {
    if (gameOver) {
        clearInterval(gameInterval);
        clearInterval(obstacleInterval);
        return;
    }

    // Gravity
    if (playerBottom > groundHeight && !isJumping) {
        playerBottom -= 5;
        player.style.bottom = `${playerBottom}px`;
    }

    // Obstacle movement
    obstacleLeft -= 10; // <-- ปรับความเร็วเป็น 7 เพื่อให้สมดุล
    obstacle.style.left = `${obstacleLeft}px`;

    // Reset obstacle when it goes off screen and increase score
    if (obstacleLeft < -obstacleWidth) {
        obstacleLeft = gameWidth;
        score++;
        scoreDisplay.textContent = `คะแนน: ${score}`;
    }

    // Collision detection
    const playerRect = player.getBoundingClientRect();
    const obstacleRect = obstacle.getBoundingClientRect();

    if (
        playerRect.left < obstacleRect.right &&
        playerRect.right > obstacleRect.left &&
        playerRect.top < obstacleRect.bottom &&
        playerRect.bottom > obstacleRect.top
    ) {
        endGame();
    }
}

function jump() {
    if (isJumping || gameOver) return;
    isJumping = true;
    let jumpHeight = 250; 
    let jumpSpeed = 12;  
    let intervalTime = 15; 

    // ส่วนกระโดดขึ้น
    let upInterval = setInterval(() => {
        if (playerBottom < groundHeight + jumpHeight) {
            playerBottom += jumpSpeed;
            player.style.bottom = `${playerBottom}px`;
        } else {
            clearInterval(upInterval);
            // ส่วนตกลง
            let downInterval = setInterval(() => {
                if (playerBottom > groundHeight) {
                    playerBottom -= jumpSpeed;
                    player.style.bottom = `${playerBottom}px`;
                } else {
                    clearInterval(downInterval);
                    playerBottom = groundHeight;
                    player.style.bottom = `${playerBottom}px`;
                    isJumping = false;
                }
            }, intervalTime);
        }
    }, intervalTime);
}

function generateObstacle() {
    // สิ่งกีดขวางถูกรีเซ็ตใน gameLoop
}

function endGame() {
    gameOver = true;
    finalScoreDisplay.textContent = score;
    gameOverScreen.classList.remove('hidden');
    
    // ซ่อนองค์ประกอบเกมหลัก
    player.classList.add('hidden');
    obstacle.classList.add('hidden');
    scoreDisplay.classList.add('hidden');
    
    console.log("Game Over! Score:", score);
}

// --- Event Listeners ---

document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && !gameOver) {
        jump();
    }
});

// การควบคุม UI
startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);

instructionsButton.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    instructionsScreen.classList.remove('hidden');
});

backToMenuButton.addEventListener('click', () => {
    instructionsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});

// --- เริ่มต้น: เรียกฟังก์ชัน initGame เพื่อแสดงหน้าปกเกม ---
window.onload = initGame;