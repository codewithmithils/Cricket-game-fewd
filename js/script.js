let runs = 0;
let wickets = 0;
let balls = 0;  // 6 balls = 1 over
let overs = 0;

const maxOvers = 2;     // You can change
const maxWickets = 3;   // You can change

// DOM Elements
const runBox = document.getElementById("runs");
const wicketBox = document.getElementById("wickets");
const overBox = document.getElementById("overs");
const commentary = document.getElementById("commentary-text");
const ballImg = document.getElementById("ball");
const wicketImg = document.getElementById("wicket");

document.getElementById("bat-btn").addEventListener("click", batAction);
document.getElementById("bowl-btn").addEventListener("click", bowlAction);
document.getElementById("reset-btn").addEventListener("click", resetGame);

function updateBoard() {
    runBox.textContent = runs;
    wicketBox.textContent = wickets;
    overBox.textContent = overs + "." + balls;
}

function animateBallHit() {
    ballImg.style.animation = "hit 0.7s ease";
    setTimeout(() => {
        ballImg.style.animation = "idle 2s infinite ease-in-out";
    }, 800);
}

function animateWicket() {
    ballImg.style.display = "none";
    wicketImg.style.display = "block";

    setTimeout(() => {
        ballImg.style.display = "block";
        wicketImg.style.display = "none";
    }, 1200);
}

function gameOver(reason) {
    commentary.textContent = "Game Over: " + reason;
    document.getElementById("bat-btn").disabled = true;
    document.getElementById("bowl-btn").disabled = true;
}

function batAction() {
    if (overs >= maxOvers || wickets >= maxWickets) return;

    let outcome = Math.floor(Math.random() * 7);

    // 0 is wicket, 1-6 are runs
    if (outcome === 0) {
        wickets++;
        animateWicket();
        commentary.textContent = "OUT! Big wicket falls!";

        if (wickets >= maxWickets) {
            gameOver("All wickets down!");
        }
    } else {
        runs += outcome;
        animateBallHit();
        commentary.textContent = "Batsman hits " + outcome + " runs!";
    }

    nextBall();
    updateBoard();
}

function bowlAction() {
    if (overs >= maxOvers) return;

    let delivery = ["Yorker!", "Bouncer!", "Good Length!", "Swing Delivery!"];
    let msg = delivery[Math.floor(Math.random() * delivery.length)];

    animateBallHit();
    commentary.textContent = "Bowler delivers: " + msg;

    nextBall();
    updateBoard();
}

function nextBall() {
    balls++;
    if (balls === 6) {
        overs++;
        balls = 0;

        if (overs >= maxOvers) {
            gameOver("Overs completed!");
        }
    }
}

function resetGame() {
    runs = 0;
    wickets = 0;
    overs = 0;
    balls = 0;

    commentary.textContent = "Match reset! Start again.";
    document.getElementById("bat-btn").disabled = false;
    document.getElementById("bowl-btn").disabled = false;

    updateBoard();
}

updateBoard();
