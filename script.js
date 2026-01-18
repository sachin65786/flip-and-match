const cards = document.querySelectorAll(".card");
const attemptsText = document.getElementById("attempts");
const message = document.getElementById("message");

let first = null;
let second = null;
let attempts = 0;
let matches = 0;

shuffleCards();

cards.forEach(card => {
    card.addEventListener("click", () => {
        if (card.classList.contains("open") || second) return;

        card.classList.add("open");
        card.textContent = card.dataset.value;

        if (!first) {
            first = card;
        } else {
            second = card;
            attempts++;
            attemptsText.textContent = attempts;
            checkMatch();
        }
    });
});

function checkMatch() {
    if (first.dataset.value === second.dataset.value) {
        matches++;
        resetPick();

        if (matches === cards.length / 2) {
            message.textContent = "🎉 All cards matched successfully!";
        }
    } else {
        setTimeout(() => {
            first.classList.remove("open");
            second.classList.remove("open");
            first.textContent = "";
            second.textContent = "";
            resetPick();
        }, 800);
    }
}

function resetPick() {
    first = null;
    second = null;
}

function shuffleCards() {
    cards.forEach(card => {
        card.style.order = Math.floor(Math.random() * 16);
    });
}

function resetGame() {
    attempts = 0;
    matches = 0;
    attemptsText.textContent = 0;
    message.textContent = "";

    cards.forEach(card => {
        card.classList.remove("open");
        card.textContent = "";
    });

    shuffleCards();
}
