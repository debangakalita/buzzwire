class BuzzWireGame {
    constructor() {
        this.gameContainer = document.getElementById('gameContainer');
        this.cursor = document.getElementById('cursor');
        this.message = document.getElementById('message');
        this.timerDisplay = document.getElementById('timer');
        this.scoreDisplay = document.getElementById('score');
        this.resetButton = document.getElementById('resetButton');

        this.isPlaying = false;
        this.gameStarted = false;
        this.isSpacePressed = false;
        this.startTime = 0;
        this.score = 0;
        this.timerInterval = null;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        this.lastX = 0;

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        this.gameContainer.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.gameContainer.addEventListener('mouseenter', () => this.handleMouseEnter());
        this.gameContainer.addEventListener('mouseleave', () => this.handleMouseLeave());
        
        // Add keyboard event listeners
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
        
        this.resetButton.addEventListener('click', () => this.resetGame());
    }

    handleKeyDown(e) {
        if (e.code === 'Space' && !this.isSpacePressed) {
            e.preventDefault();
            this.isSpacePressed = true;
            this.cursor.style.background = '#000';
            
            const rect = this.gameContainer.getBoundingClientRect();
            const x = this.lastMouseX;
            const y = this.lastMouseY;

            if (x < 80 && y > 120 && y < 170) {
                this.startGame();
                this.lastX = x;
            }
        }
    }

    handleKeyUp(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            this.isSpacePressed = false;
            this.cursor.style.background = '#ff4444';
            if (this.isPlaying) {
                this.gameOver('You released the space bar!');
            }
        }
    }

    handleMouseMove(e) {
        const rect = this.gameContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (this.isPlaying && x < this.lastX) {
            this.gameOver("You can't move backwards!");
            return;
        }
        
        this.lastX = x;
        this.lastMouseX = x;
        this.lastMouseY = y;

        this.cursor.style.left = (x - 8) + 'px';
        this.cursor.style.top = (y - 8) + 'px';

        if (this.isPlaying && this.isSpacePressed) {
            this.checkCollision(x, y);
        }
    }

    handleMouseEnter() {
        this.cursor.style.display = 'block';
    }

    handleMouseLeave() {
        this.cursor.style.display = 'none';
        if (this.isPlaying) {
            this.gameOver('You left the game area!');
        }
    }

    startGame() {
        if (!this.isPlaying) {
            this.isPlaying = true;
            this.gameStarted = true;
            this.score = 0;
            this.startTime = Date.now();
            this.message.textContent = "Hold SPACE and move right between the lines!";
            this.message.style.color = 'black';
            
            this.timerInterval = setInterval(() => {
                const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
                this.timerDisplay.textContent = elapsed;
            }, 1000);
        }
    }

    checkCollision(x, y) {
        if (y <= 120 || y >= 170) {
            this.gameOver('You touched the wire!');
            return;
        }

        if (x > 520 && y > 120 && y < 170) {
            this.victory();
        }
    }

    gameOver(reason) {
        if (this.gameStarted) {
            this.isPlaying = false;
            this.gameStarted = false;
            this.isSpacePressed = false;
            this.cursor.style.background = '#ff4444';
            clearInterval(this.timerInterval);
            this.message.textContent = `Game Over - ${reason} Start from the left side!`;
            this.message.style.color = 'red';
        }
    }

    victory() {
        if (this.gameStarted) {
            this.isPlaying = false;
            this.gameStarted = false;
            clearInterval(this.timerInterval);
            const timeElapsed = Math.floor((Date.now() - this.startTime) / 1000);
            this.score = Math.max(1000 - timeElapsed, 0);
            this.scoreDisplay.textContent = this.score;
            this.message.textContent = `Congratulations! You completed the game in ${timeElapsed} seconds.`;
            this.message.style.color = 'green';
        }
    }

    resetGame() {
        this.isPlaying = false;
        this.gameStarted = false;
        this.score = 0;
        this.timerDisplay.textContent = '0';
        this.scoreDisplay.textContent = '0';
        this.message.textContent = 'Click the green circle to start!';
        this.message.style.color = 'black';
        this.cursor.style.display = 'none';
    }
} 