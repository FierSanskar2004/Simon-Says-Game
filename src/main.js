let lvl = 1;
const buttons = ["top-left", "top-right", "bottom-left", "bottom-right"];
const sounds = {
    "top-left": new Audio("../Media/bing.mp3"),
    "top-right": new Audio("../Media/bingm.mp3"),
    "bottom-left": new Audio("../Media/bingmm.mp3"),
    "bottom-right": new Audio("../Media/bingp.mp3")
};
let sequence = [];
let played = [];
let level = 0;
let started = false;
let acceptingInput = false;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function flashButton(buttonId) {
    const button = $("#" + buttonId);
    const sound = sounds[buttonId];
    sound.currentTime = 0;
    sound.play().catch(() => {});
    button.addClass("glow");
    await sleep(350);
    button.removeClass("glow");
}

async function playSequence() {
    acceptingInput = false;

    for (const buttonId of sequence) {
        await sleep(250);
        await flashButton(buttonId);
    }

    played = [];
    acceptingInput = true;
}

function nextLevel() {
    level++;
    $("p").text("Level " + level);
    sequence.push(buttons[Math.floor(Math.random() * buttons.length)]);
    playSequence();
}

function startGame() {
    sequence = [];
    played = [];
    level = 0;
    started = true;
    $("h1").text("The game has begun!").removeClass("game-over");
    nextLevel();
}

function endGame() {
    acceptingInput = false;
    started = false;
    $("h1").text("Game over! Press any key to restart.").addClass("game-over");
    $("p").text("You reached level " + level);
}

$(".game > div").on("click", async function () {
    if (!acceptingInput) return;

    acceptingInput = false;
    const buttonId = this.id;
    await flashButton(buttonId);
    played.push(buttonId);

    const currentIndex = played.length - 1;
    if (played[currentIndex] !== sequence[currentIndex]) {
        endGame();
        return;
    }

    if (played.length === sequence.length) {
        await sleep(500);
        nextLevel();
    } else {
        acceptingInput = true;
    }
});

document.addEventListener("keydown", () => {
    if (!started) startGame();
});


