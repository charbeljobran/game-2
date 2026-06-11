window.onload = function() {
    let start = document.getElementById('start');
    let end = document.getElementById('end');
    let status = document.getElementById('status');
    boundaries = document.querySelectorAll('.boundary');

    start.addEventListener('mouseover', function() {
        if (gameStarted) return;
        if (gameLost) return;
        if (gameWon) return;
        gameStarted = true;
        clearInterval(timerInterval);
        startTimer();
        status.textContent = 'Navigate to the E without touching the walls!';
    });

    document.addEventListener('mousemove', function(e) {
        if (!gameStarted) return;

        let mouseX = e.clientX;
        let mouseY = e.clientY;

        boundaries.forEach(function(boundary) {
            if (isColliding(mouseX, mouseY, boundary)) {
                boundaries.forEach(function(b) {
                    b.classList.add('hit');
                });
                gameStarted = false;
                gameLost = true;
                stopTimer(false);
                score -= 5;
                document.getElementById('score').textContent = score;
                status.textContent = 'You Lost!';
            }
        });
    });

    end.addEventListener('mouseover', function() {
        if (!gameStarted) return;
        gameStarted = false;
        gameWon = true;
        stopTimer(true);
        score += 5;
        document.getElementById('score').textContent = score;
        status.textContent = 'You Won!';
    });
};
let gameStarted = false;
let gameLost = false;
let gameWon = false;
let score = 0;
let startTime, timerInterval, liveTime = 0, lastTime = 0, bestTime = Infinity;
let boundaries;

function restartGame() {
    gameStarted = false;
    gameLost = false;
    gameWon = false;
    clearInterval(timerInterval);
    liveTime = 0;
    document.getElementById('live').textContent = '0:0.0';
    document.getElementById('status').textContent = 'Begin by moving your mouse over the "S".';
    boundaries.forEach(function(boundary) {
        boundary.classList.remove('hit');
    });
}

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(function() {
        liveTime = ((Date.now() - startTime) / 1000).toFixed(1);
        document.getElementById('live').textContent = '0:' + liveTime;
    }, 100);
}

function stopTimer(won) {
    clearInterval(timerInterval);

    if (won) {
        lastTime = ((Date.now() - startTime) / 1000).toFixed(1);
        document.getElementById('last').textContent = '0:' + lastTime;
        if (lastTime < bestTime) bestTime = lastTime;
        document.getElementById('best').textContent = '0:' + bestTime;
    }
}

function isColliding(mouseX, mouseY, element) {
    let rect = element.getBoundingClientRect();
    return mouseX >= rect.left &&
           mouseX <= rect.right &&
           mouseY >= rect.top &&
           mouseY <= rect.bottom;
}

