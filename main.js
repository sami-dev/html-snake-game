// Game Constants
const CELL_SIZE = 24;
const COLS = 20;
const ROWS = 20;
const TICK_MS = 120;

// Game State
let snake = [];
let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let food = { x: 0, y: 0 };
let score = 0;
let bestScore = 0;
let isAlive = true;
let isPaused = false;
let gameLoop = null;
let updateInterval = null;

// DOM Elements
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const bestElement = document.getElementById('best');
const restartBtn = document.getElementById('restart-btn');

// Mobile control buttons
const upBtn = document.getElementById('up-btn');
const downBtn = document.getElementById('down-btn');
const leftBtn = document.getElementById('left-btn');
const rightBtn = document.getElementById('right-btn');

// Initialize game
function initGame() {
    // Reset state
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    isAlive = true;
    isPaused = false;
    
    // Load best score from localStorage
    bestScore = parseInt(localStorage.getItem('snakeBestScore')) || 0;
    updateScoreDisplay();
    
    // Place initial food
    placeFood();
    
    // Start game loop
    startGameLoop();
}

// Place food at random empty cell
function placeFood() {
    let attempts = 0;
    const maxAttempts = 100;
    
    do {
        food.x = Math.floor(Math.random() * COLS);
        food.y = Math.floor(Math.random() * ROWS);
        attempts++;
    } while (isSnakeCell(food.x, food.y) && attempts < maxAttempts);
    
    // Fallback: find first empty cell
    if (attempts >= maxAttempts) {
        for (let x = 0; x < COLS; x++) {
            for (let y = 0; y < ROWS; y++) {
                if (!isSnakeCell(x, y)) {
                    food.x = x;
                    food.y = y;
                    return;
                }
            }
        }
    }
}

// Check if a cell is occupied by snake
function isSnakeCell(x, y) {
    return snake.some(segment => segment.x === x && segment.y === y);
}

// Handle input and update next direction
function handleInput(key) {
    const keyActions = {
        'ArrowUp': { x: 0, y: -1 },
        'ArrowDown': { x: 0, y: 1 },
        'ArrowLeft': { x: -1, y: 0 },
        'ArrowRight': { x: 1, y: 0 },
        'KeyW': { x: 0, y: -1 },
        'KeyS': { x: 0, y: 1 },
        'KeyA': { x: -1, y: 0 },
        'KeyD': { x: 1, y: 0 },
        'Space': 'pause'
    };
    
    const action = keyActions[key];
    if (!action) return;
    
    if (action === 'pause') {
        togglePause();
        return;
    }
    
    // Prevent 180-degree turns (instant death)
    if (dir.x !== -action.x || dir.y !== -action.y) {
        nextDir = action;
    }
}

// Toggle pause state
function togglePause() {
    isPaused = !isPaused;
    if (isPaused) {
        stopGameLoop();
    } else {
        startGameLoop();
    }
}

// Update game state
function update() {
    if (!isAlive || isPaused) return;
    
    // Apply buffered direction
    dir = { ...nextDir };
    
    // Move snake head
    const head = { ...snake[0] };
    head.x += dir.x;
    head.y += dir.y;
    
    // Check wall collision
    if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) {
        gameOver();
        return;
    }
    
    // Check self collision
    if (isSnakeCell(head.x, head.y)) {
        gameOver();
        return;
    }
    
    // Add new head
    snake.unshift(head);
    
    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score++;
        updateScoreDisplay();
        placeFood();
        // Don't remove tail (snake grows)
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }
}

// Draw everything
function draw() {
    // Clear canvas
    ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue('--board-color');
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid (optional - creates subtle grid lines)
    ctx.strokeStyle = getComputedStyle(document.documentElement)
        .getPropertyValue('--border-color');
    ctx.lineWidth = 0.5;
    
    for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * CELL_SIZE, 0);
        ctx.lineTo(x * CELL_SIZE, ROWS * CELL_SIZE);
        ctx.stroke();
    }
    
    for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * CELL_SIZE);
        ctx.lineTo(COLS * CELL_SIZE, y * CELL_SIZE);
        ctx.stroke();
    }
    
    // Draw snake
    snake.forEach((segment, index) => {
        const isHead = index === 0;
        ctx.fillStyle = isHead ? 
            getComputedStyle(document.documentElement)
                .getPropertyValue('--snake-head-color') :
            getComputedStyle(document.documentElement)
                .getPropertyValue('--snake-color');
        
        const inset = isHead ? 1 : 2;
        ctx.fillRect(
            segment.x * CELL_SIZE + inset,
            segment.y * CELL_SIZE + inset,
            CELL_SIZE - inset * 2,
            CELL_SIZE - inset * 2
        );
    });
    
    // Draw food
    ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue('--food-color');
    const foodInset = 3;
    ctx.fillRect(
        food.x * CELL_SIZE + foodInset,
        food.y * CELL_SIZE + foodInset,
        CELL_SIZE - foodInset * 2,
        CELL_SIZE - foodInset * 2
    );
    
    // Draw game over message
    if (!isAlive) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '48px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 20);
        
        ctx.font = '24px monospace';
        ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
        ctx.fillText('Press Restart to play again', canvas.width / 2, canvas.height / 2 + 50);
    }
    
    // Draw pause message
    if (isPaused && isAlive) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '36px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2);
        ctx.font = '18px monospace';
        ctx.fillText('Press SPACE to resume', canvas.width / 2, canvas.height / 2 + 30);
    }
}

// Game over
function gameOver() {
    isAlive = false;
    stopGameLoop();
    setBestScore();
}

// Set best score in localStorage
function setBestScore() {
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('snakeBestScore', bestScore.toString());
        updateScoreDisplay();
    }
}

// Update score display
function updateScoreDisplay() {
    scoreElement.textContent = score;
    bestElement.textContent = bestScore;
}

// Start game loop
function startGameLoop() {
    if (gameLoop) return;
    
    // Fixed update interval
    updateInterval = setInterval(update, TICK_MS);
    
    // Animation frame loop for drawing
    function animate() {
        if (!isPaused) {
            draw();
        }
        gameLoop = requestAnimationFrame(animate);
    }
    animate();
}

// Stop game loop
function stopGameLoop() {
    if (updateInterval) {
        clearInterval(updateInterval);
        updateInterval = null;
    }
    if (gameLoop) {
        cancelAnimationFrame(gameLoop);
        gameLoop = null;
    }
}

// Restart game
function restart() {
    stopGameLoop();
    initGame();
}

// Event Listeners
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault(); // Prevent page scroll
    }
    handleInput(e.code);
});

restartBtn.addEventListener('click', restart);

// Mobile touch controls
upBtn.addEventListener('click', () => handleInput('ArrowUp'));
downBtn.addEventListener('click', () => handleInput('ArrowDown'));
leftBtn.addEventListener('click', () => handleInput('ArrowLeft'));
rightBtn.addEventListener('click', () => handleInput('ArrowRight'));

// Prevent context menu on mobile controls
[upBtn, downBtn, leftBtn, rightBtn].forEach(btn => {
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
});

// Initialize game when page loads
window.addEventListener('load', initGame);

// Handle window resize
window.addEventListener('resize', () => {
    // Redraw to maintain aspect ratio
    if (isAlive) {
        draw();
    }
}); 