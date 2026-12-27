
const loveButton = document.getElementById("loveButton");
const hiddenMessage = document.getElementById("hiddenMessage");
const heartsContainer = document.getElementById("hearts");

// Reveal the special message
loveButton.addEventListener("click", () => {
    hiddenMessage.classList.toggle("show");

    if (hiddenMessage.classList.contains("show")) {
        loveButton.textContent = "You are loved, Agasha ❤️";
        createHearts(25);
    } else {
        loveButton.textContent = "Open Your Special Message 💌";
    }
});

// Create floating hearts
function createHearts(amount = 5) {
    for (let i = 0; i < amount; i++) {
        const heart = document.createElement("div");

        heart.classList.add("floating-heart");
        heart.textContent = ["❤️", "💗", "💕", "💖", "💘"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (4 + Math.random() * 5) + "s";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }
}

// Gentle floating hearts in the background
setInterval(() => {
    createHearts(2);
}, 1800);
