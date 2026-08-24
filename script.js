/* =====================================================
   SETTINGS
===================================================== */

/*
    IMPORTANT:

    If you know the exact date you will give the frame,
    change this date.

    Example:
    August 24 + 14 days = September 7, 2026

    Change it to your actual gift date.
*/

const GIFT_DATE = new Date("2026-09-07T00:00:00");


/* =====================================================
   GLOBAL VARIABLES
===================================================== */

let currentScreen = 1;

let envelopeOpened = false;

let giftOpened = false;

let cakeFinished = false;

let heartIndex = 0;

let clueIndex = 0;

let memoryIndex = 0;

let quizIndex = 0;

let musicPlaying = false;


/* =====================================================
   SCREEN DATA
===================================================== */

const totalScreens = 9;


/* =====================================================
   GO TO SCREEN
===================================================== */

function goToScreen(number) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove("active");

        });


    let target;


    if (number === 10) {

        target =
            document.getElementById("finalScreen");

    } else {

        target =
            document.getElementById(
                "screen" + number
            );

    }


    if (target) {

        target.classList.add("active");

        currentScreen = number;

        updateProgress();

        window.scrollTo(0,0);

    }

}


/* =====================================================
   PROGRESS
===================================================== */

function updateProgress() {

    let percentage =
        (currentScreen / totalScreens) * 100;

    document
        .getElementById("progressBar")
        .style.width =
        percentage + "%";


    document
        .getElementById("progressText")
        .textContent =
        currentScreen + " / " + totalScreens;

}


/* =====================================================
   START EXPERIENCE
===================================================== */

function startExperience() {

    startMusic();

    createParticles();

    goToScreen(2);

}


/* =====================================================
   MUSIC
===================================================== */

const music =
    document.getElementById(
        "birthdayMusic"
    );

const musicButton =
    document.getElementById(
        "musicButton"
    );


function startMusic() {

    music.volume = 0.35;

    music.play()
        .then(() => {

            musicPlaying = true;

            musicButton.textContent =
                "🔊";

        })
        .catch(() => {

            /*
                Browser may block autoplay.
                User can use music button.
            */

        });

}


function toggleMusic() {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicButton.textContent =
            "🎵";

    } else {

        music.play();

        musicPlaying = true;

        musicButton.textContent =
            "🔊";

    }

}


/* =====================================================
   ENVELOPE
===================================================== */

function openEnvelope() {

    if (envelopeOpened) return;

    envelopeOpened = true;


    const wrapper =
        document.getElementById(
            "envelopeWrapper"
        );


    wrapper.classList.add("open");


    document
        .getElementById("envelopeHint")
        .style.display = "none";


    setTimeout(() => {

        document
            .getElementById("letterCard")
            .classList.remove("hidden");

    }, 850);

}


/* =====================================================
   MEMORY SYSTEM
===================================================== */

const memories = [

    {
        image: "assets/memory1.jpeg",

        caption:
            "your smile is one of the most beautiful things in my world. 🥹❤️"
    },

    {
        image: "assets/memory2.jpeg",

        caption:
            "A moment that makes me smile every time. ✨"
    },

    {
        image: "assets/memory3.jpeg",

        caption:
            "And there are still so many memories to make. 🥹"
    }

];


function updateMemory() {

    const image =
        document.getElementById("memoryImage");

    const caption =
        document.getElementById("memoryCaption");

    const placeholder =
        document.getElementById("photoPlaceholder");


    // Start transition
    image.style.opacity = "0";


    setTimeout(() => {

        // Hide placeholder before loading new image
        placeholder.style.display = "none";


        // Change image
        image.src =
            memories[memoryIndex].image;


        // Change caption
        caption.textContent =
            memories[memoryIndex].caption;


        // Show image after loading
        image.onload = () => {

            placeholder.style.display = "none";

            image.style.opacity = "1";

        };


        // If image doesn't exist
        image.onerror = () => {

            image.style.opacity = "0";

            placeholder.style.display = "flex";

        };

    }, 200);


    // Update dots
    document
        .querySelectorAll(".dot")
        .forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === memoryIndex
            );

        });

}

function nextMemory() {

    memoryIndex++;

    if (memoryIndex >= memories.length) {

        memoryIndex = 0;

    }

    updateMemory();

}


function previousMemory() {

    memoryIndex--;

    if (memoryIndex < 0) {

        memoryIndex =
            memories.length - 1;

    }

    updateMemory();

}


function showPhotoPlaceholder() {

    document
        .getElementById("photoPlaceholder")
        .style.display = "flex";

}


/* =====================================================
   HEART MESSAGES
===================================================== */

const heartMessages = [

    "I don't say this often...",

    "But I'm really grateful for you. ❤️",

    "Thank you for always being there.",

    "Thank you for all the little things you do.",

    "You're not just my sister...",

    "You're someone I'll always look up to. 🥹❤️",

    "And I'm always going to be there for you too. ❤️"

];


function nextHeartMessage() {

    heartIndex++;


    const text =
        document.getElementById(
            "heartText"
        );

    const button =
        document.getElementById(
            "heartButton"
        );


    if (
        heartIndex <
        heartMessages.length
    ) {

        text.style.animation =
            "none";

        void text.offsetWidth;

        text.style.animation =
            "textReveal .7s ease";

        text.textContent =
            heartMessages[heartIndex];

    } else {

        button.textContent =
            "🎮 Next Surprise";

        button.onclick = () => {

            goToScreen(5);

        };

    }

}


/* =====================================================
   MINI QUIZ
===================================================== */

const questions = [

    {
        question:
            "Who annoys Akka the most? 😂",

        answers: [
            "Mom",
            "Dad",
            "Your Brother 😎",
            "Nobody"
        ],

        correct: 2
    },

    {
        question:
            "Who probably loves Akka the most? ❤️",

        answers: [
            "Your Brother 😌",
            "The neighbour",
            "A random person",
            "Nobody"
        ],

        correct: 0
    },

    {
        question:
            "What does Akka deserve today?",

        answers: [
            "Stress",
            "More work",
            "A boring day",
            "All the happiness in the world ❤️"
        ],

        correct: 3
    }

];


function loadQuestion() {

    const question =
        questions[quizIndex];


    document
        .getElementById("questionNumber")
        .textContent =
        `Question ${quizIndex + 1} / ${questions.length}`;


    document
        .getElementById("questionText")
        .textContent =
        question.question;


    const answers =
        document.getElementById("answers");


    answers.innerHTML = "";


    question.answers.forEach(
        (answer, index) => {

            const button =
                document.createElement(
                    "button"
                );

            button.textContent =
                answer;

            button.onclick = () =>
                answerQuestion(index);

            answers.appendChild(button);

        }
    );


    document
        .getElementById("quizResult")
        .textContent = "";

}


function answerQuestion(index) {

    const question =
        questions[quizIndex];

    const buttons =
        document
            .getElementById("answers")
            .querySelectorAll("button");


    if (
        index ===
        question.correct
    ) {

        buttons[index]
            .classList.add("correct");


        document
            .getElementById("quizResult")
            .textContent =
            "Correct! 😎❤️";


        setTimeout(() => {

            quizIndex++;


            if (
                quizIndex <
                questions.length
            ) {

                loadQuestion();

            } else {

                document
                    .getElementById("quizResult")
                    .textContent =
                    "You passed! 🎉";


                setTimeout(() => {

                    goToScreen(6);

                }, 1200);

            }

        }, 900);

    } else {

        buttons[index]
            .classList.add("wrong");


        document
            .getElementById("quizResult")
            .textContent =
            "Hmm... Try again 😏";

    }

}


/* =====================================================
   CAKE
===================================================== */

function blowCandles() {

    if (cakeFinished) return;

    cakeFinished = true;


    document
        .getElementById("flame")
        .classList.add("off");


    document
        .getElementById("cakeMessage")
        .textContent =
        "Wish made! ❤️✨";


    document
        .getElementById("candleButton")
        .textContent =
        "🎉 Wish Complete!";


    createConfetti();

    createHearts();


    setTimeout(() => {

        goToScreen(7);

    }, 2500);

}


/* =====================================================
   GIFT
===================================================== */

function openGift() {

    if (giftOpened) return;

    giftOpened = true;


    const wrapper =
        document.getElementById(
            "giftWrapper"
        );


    wrapper.style.transform =
        "scale(1.25)";


    createConfetti();


    setTimeout(() => {

        goToScreen(8);

    }, 1300);

}


/* =====================================================
   CLUES
===================================================== */

const clues = [

    {
        title:
            "🔍 CLUE #1",

        text:
            "It's something that makes you Special."
    },

    {
        title:
            "❤️ CLUE #2",

        text:
            "It's something you'll be able to keep forever."
    },

    {
        title:
            "🤫 CLUE #3",

        text:
            "It's a memory... but I'm not showing it to you yet."
    }

];


function nextClue() {

    clueIndex++;


    const title =
        document.getElementById(
            "clueTitle"
        );

    const text =
        document.getElementById(
            "clueText"
        );

    const card =
        document.getElementById(
            "clueCard"
        );

    const button =
        document.getElementById(
            "clueButton"
        );


    if (
        clueIndex <
        clues.length
    ) {

        title.textContent =
            clues[clueIndex].title;


        card.style.animation =
            "none";

        void card.offsetWidth;

        card.style.animation =
            "clueReveal .8s ease";


        text.textContent =
            clues[clueIndex].text;

    } else {

        button.textContent =
            "⏳ See When It Arrives";

        button.onclick = () => {

            goToScreen(9);

        };

    }

}


/* =====================================================
   COUNTDOWN
===================================================== */

function updateCountdown() {

    const now =
        new Date().getTime();

    const target =
        GIFT_DATE.getTime();

    const difference =
        target - now;


    if (difference <= 0) {

        document.getElementById("days")
            .textContent = "00";

        document.getElementById("hours")
            .textContent = "00";

        document.getElementById("minutes")
            .textContent = "00";

        document.getElementById("seconds")
            .textContent = "00";

        return;

    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference %
                (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (difference %
                (1000 * 60 * 60))
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (difference %
                (1000 * 60))
            /
            1000
        );


    document.getElementById("days")
        .textContent =
        String(days).padStart(2,"0");


    document.getElementById("hours")
        .textContent =
        String(hours).padStart(2,"0");


    document.getElementById("minutes")
        .textContent =
        String(minutes).padStart(2,"0");


    document.getElementById("seconds")
        .textContent =
        String(seconds).padStart(2,"0");

}


setInterval(
    updateCountdown,
    1000
);

updateCountdown();


/* =====================================================
   FINAL
===================================================== */

function goToFinal() {

    goToScreen(10);

    createConfetti();

    createHearts();


    setTimeout(() => {

        createConfetti();

    }, 1000);


    setTimeout(() => {

        createConfetti();

    }, 2200);


    setTimeout(() => {

        createHearts();

    }, 1500);

}


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti() {

    const container =
        document.getElementById(
            "confettiContainer"
        );


    const symbols = [
        "🎉",
        "❤️",
        "✨",
        "💖",
        "🌟",
        "🎂"
    ];


    for (
        let i = 0;
        i < 100;
        i++
    ) {

        const element =
            document.createElement(
                "div"
            );


        element.className =
            "confetti";


        element.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        element.style.left =
            Math.random() * 100 + "vw";


        element.style.fontSize =
            (
                10 +
                Math.random() * 20
            ) + "px";


        element.style.animationDuration =
            (
                2 +
                Math.random() * 3
            ) + "s";


        container.appendChild(element);


        setTimeout(() => {

            element.remove();

        }, 6000);

    }

}


/* =====================================================
   FLOATING HEARTS
===================================================== */

function createHearts() {

    const container =
        document.getElementById(
            "heartContainer"
        );


    const hearts = [
        "❤️",
        "💖",
        "💕",
        "💗"
    ];


    for (
        let i = 0;
        i < 30;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.className =
            "floating-heart";


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.left =
            Math.random() * 100 + "vw";


        heart.style.fontSize =
            (
                12 +
                Math.random() * 20
            ) + "px";


        heart.style.animationDuration =
            (
                4 +
                Math.random() * 4
            ) + "s";


        container.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 9000);

    }

}


/* =====================================================
   BACKGROUND PARTICLES
===================================================== */

function createParticles() {

    const container =
        document.getElementById(
            "particleContainer"
        );


    setInterval(() => {

        const particle =
            document.createElement(
                "div"
            );


        particle.className =
            "particle";


        particle.textContent =
            Math.random() > .5
                ? "✦"
                : "·";


        particle.style.left =
            Math.random() * 100 + "vw";


        particle.style.fontSize =
            (
                8 +
                Math.random() * 14
            ) + "px";


        particle.style.animationDuration =
            (
                6 +
                Math.random() * 8
            ) + "s";


        container.appendChild(
            particle
        );


        setTimeout(() => {

            particle.remove();

        }, 15000);

    }, 500);

}


/* =====================================================
   INITIALIZE
===================================================== */

loadQuestion();

updateProgress();

createParticles();