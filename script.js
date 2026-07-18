/* ===========================
        LOADER
=========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.transition = "1.5s";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1500);

    }, 2500);

});

/* ===========================
        MUSIC
=========================== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {

        music.play();
        musicBtn.innerHTML = "🔊";
        isPlaying = true;

    } else {

        music.pause();
        musicBtn.innerHTML = "🎵";
        isPlaying = false;

    }

});

/* ===========================
      BEGIN JOURNEY BUTTON
=========================== */

const beginBtn = document.getElementById("beginBtn");

beginBtn.addEventListener("click", () => {

    document.body.classList.add("fade-out");

    setTimeout(() => {

        window.location.href = "intro.html";

    }, 1000);

});

/* ===========================
      RANDOM FLOATING HEARTS
=========================== */

const heartContainer = document.querySelector(".floating-hearts");

setInterval(() => {

    const heart = document.createElement("span");

    const hearts = ["❤️", "🤍", "💙", "💕", "💖"];

    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.animationDuration = (10 + Math.random() * 10) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 20000);

}, 1200);

/* ===========================
      BUTTON RIPPLE
=========================== */

beginBtn.addEventListener("mouseenter", () => {

    beginBtn.style.transform = "scale(1.08)";

});

beginBtn.addEventListener("mouseleave", () => {

    beginBtn.style.transform = "scale(1)";

});

/* ===========================
      TITLE PARALLAX
=========================== */

document.addEventListener("mousemove", (e) => {

    const title = document.querySelector(".main-title");

    let x = (window.innerWidth / 2 - e.clientX) / 40;
    let y = (window.innerHeight / 2 - e.clientY) / 40;

    title.style.transform =
        `translate(${x}px, ${y}px)`;

});
