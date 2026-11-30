// GAME PROGRESS

let completed = 0;

function updateProgress() {
    document.getElementById("progress").innerText =
        "Games Completed: " + completed + "/2";

    if (completed === 2) {
        document.getElementById("game2").classList.add("hidden");
        document.getElementById("unlock").classList.remove("hidden");
    }
}
// ORANGE FALLING HEARTS BACKGROUND

const background = document.getElementById("backgroundHearts");

for (let i = 0; i < 25; i++) {

    const heart = document.createElement("div");

    heart.className = "orange-heart";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (5 + Math.random() * 7) + "s";

    heart.style.animationDelay =
        (-Math.random() * 12) + "s";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    background.appendChild(heart);
}


// GAME 1: GUESS THE NUMBER

let secretNumber = 7;
let game1Won = false;

function checkGuess() {

    if (game1Won) return;

    let guess = Number(document.getElementById("guess").value);
    let result = document.getElementById("guessResult");

    if (!Number.isInteger(guess) || guess < 1 || guess > 31) {
        result.innerText = "Choose a number from 1 to 31! 💕";
        return;
    }

    if (guess === secretNumber) {

        result.innerText = "🎉 Nice One Dear 7 man ta una nag kita this year! 💗";

        game1Won = true;
        completed++;

        setTimeout(() => {
            document.getElementById("game1").classList.add("hidden");
            document.getElementById("game2").classList.remove("hidden");
            startHeartGame();
        }, 1500);

    } else {
        result.innerText = "Oops! Not the right number. Try again! 🥺";
    }
}

// GAME 2: CATCH FALLING HEARTS

let score = 0;
let heartTimer;
let spawnTimer;
let heartRunning = false;

function startHeartGame() {

    score = 0;
    heartRunning = true;

    document.getElementById("score").innerText = score;

    document.getElementById("heartMessage").innerText =
        "Catch 10 hearts! Good luck! 💕";

    spawnHeart();

    spawnTimer = setInterval(spawnHeart, 650);

    heartTimer = setInterval(() => {

        const hearts = document.querySelectorAll(".falling-heart");

        hearts.forEach(heart => {

            let top = parseFloat(heart.style.top);

            heart.style.top = (top + 4) + "px";

            if (top > 320) {
                heart.remove();
            }

        });

    }, 40);

}


// CREATE FALLING HEARTS

function spawnHeart() {

    if (!heartRunning) return;

    const area = document.getElementById("heartGame");

    const heart = document.createElement("div");

    heart.className = "falling-heart";
    heart.innerText = ["💗", "💖", "💕", "❤️"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left =
        Math.random() * (area.clientWidth - 35) + "px";

    heart.style.top = "-35px";

    area.appendChild(heart);

}


// CATCH HEARTS USING CURSOR OR TOUCH

const area = document.getElementById("heartGame");

function catchHeart(e) {

    if (!heartRunning) return;

    const target = e.target.closest(".falling-heart");

    if (target && area.contains(target)) {

        target.remove();

        score++;

        document.getElementById("score").innerText = score;

        if (score >= 10) {

            heartRunning = false;

            clearInterval(heartTimer);
            clearInterval(spawnTimer);

            document.querySelectorAll(".falling-heart")
                .forEach(h => h.remove());

            document.getElementById("heartMessage").innerText =
                "🎉 AMAZING! You caught all 10 hearts! 💗";

            completed++;
            updateProgress();

        }
    }
}

area.addEventListener("pointerdown", catchHeart);


// OPEN BIRTHDAY CARD

function openCard() {

    document.getElementById("unlock").classList.add("hidden");

    document.getElementById("card").classList.remove("hidden");

}
