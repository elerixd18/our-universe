/* =====================================
   UTILIDADES
===================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);


/* =====================================
   TRANSICIONES
===================================== */

const intro = $("#intro");

const welcome = $("#welcome");

const universe = $("#universe");


$("#enterButton").addEventListener("click", () => {

    intro.style.opacity = "0";

    intro.style.transform = "scale(1.15)";

    setTimeout(() => {

        intro.style.display = "none";

        welcome.classList.add("active");

    }, 1000);

});


$("#exploreButton").addEventListener("click", () => {

    welcome.classList.remove("active");

    setTimeout(() => {

        universe.classList.add("active");

    }, 500);

});


/* =====================================
   CANVAS: PARTICULAS ESPACIALES
===================================== */

const canvas = $("#spaceCanvas");

const ctx = canvas.getContext("2d");

let particles = [];

let width;

let height;


function resizeCanvas() {

    width = canvas.width = window.innerWidth;

    height = canvas.height = window.innerHeight;

    createParticles();

}


function createParticles() {

    particles = [];

    const total = Math.min(
        150,
        Math.floor(width * height / 9000)
    );

    for (let i = 0; i < total; i++) {

        particles.push({

            x: Math.random() * width,

            y: Math.random() * height,

            radius: Math.random() * 1.5 + .3,

            speed: Math.random() * .35 + .08,

            opacity: Math.random() * .8 + .2,

            phase: Math.random() * Math.PI * 2

        });

    }

}


function animateParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {

        p.y -= p.speed;

        p.phase += .015;

        if (p.y < 0) {

            p.y = height;

            p.x = Math.random() * width;

        }

        const opacity =
            p.opacity * (.5 + Math.sin(p.phase) * .5);

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,255,255,${opacity})`;

        ctx.fill();

    });

    requestAnimationFrame(animateParticles);

}


window.addEventListener("resize", resizeCanvas);

resizeCanvas();

animateParticles();


/* =====================================
   ESTRELLAS FUGACES
===================================== */

const shootingStar = $(".shooting-star");


function launchShootingStar() {

    shootingStar.classList.remove("active");

    void shootingStar.offsetWidth;

    shootingStar.classList.add("active");

}


function scheduleShootingStar() {

    const delay = 5000 + Math.random() * 8000;

    setTimeout(() => {

        launchShootingStar();

        scheduleShootingStar();

    }, delay);

}


scheduleShootingStar();


/* =====================================
   MODAL GENERAL
===================================== */

const modalOverlay = $("#modalOverlay");

const modalTitle = $("#modalTitle");

const modalMessage = $("#modalMessage");


function openModal(title, message) {

    modalTitle.textContent = title;

    modalMessage.textContent = message;

    modalOverlay.classList.add("active");

}


function closeModal() {

    modalOverlay.classList.remove("active");

}


$("#closeModal").addEventListener("click", closeModal);


modalOverlay.addEventListener("click", (event) => {

    if (event.target === modalOverlay) {

        closeModal();

    }

});


/* =====================================
   ESTRELLAS INTERACTIVAS
===================================== */

$$(".memory-star").forEach(star => {

    star.addEventListener("click", () => {

        openModal(
            star.dataset.title,
            star.dataset.message
        );

    });

});


/* =====================================
   PLANETA PRINCIPAL
===================================== */

const mainPlanet = $("#mainPlanet");

let planetClicks = 0;


mainPlanet.addEventListener("click", () => {

    planetClicks++;

    const surface = $(".planet-surface");

    surface.style.filter =
        `drop-shadow(0 0 ${25 + planetClicks * 15}px #ff8fc9)`;

    surface.style.transform = `scale(${1 + planetClicks * .04})`;

    if (planetClicks === 3) {

        openModal(
            "Nuestro pequeño mundo 🌎",
            "Hay mundos enormes allá afuera, pero algunos de los momentos más especiales caben en pequeños lugares. 💗"
        );

        planetClicks = 0;

    }

});


/* =====================================
   LUNA Y SUS FASES
===================================== */

const moon = $("#moon");

const moonIcon = $(".moon-icon");

const moonMessage = $("#moonMessage");

let moonPhase = 0;


const moonPhases = [

    {
        icon: "🌙",
        message: "La luna guarda un secreto..."
    },

    {
        icon: "🌗",
        message: "La luz empieza a cambiar..."
    },

    {
        icon: "🌕",
        message: "Por un instante, todo parece iluminarse."
    },

    {
        icon: "🌑",
        message: "Incluso en la oscuridad existen cosas especiales."
    }

];


moon.addEventListener("click", () => {

    moonPhase = (moonPhase + 1) % moonPhases.length;

    const phase = moonPhases[moonPhase];

    moonIcon.style.opacity = "0";

    setTimeout(() => {

        moonIcon.textContent = phase.icon;

        moonIcon.style.opacity = "1";

    }, 250);

    moonMessage.textContent = phase.message;

    moonMessage.animate(
        [
            {
                opacity: 0,
                transform: "translateY(10px)"
            },

            {
                opacity: 1,
                transform: "translateY(0)"
            }
        ],
        {
            duration: 700,
            fill: "forwards"
        }
    );

});


/* =====================================
   AGUJERO NEGRO
===================================== */

const blackHole = $("#blackHole");

const blackHoleEvent = $("#blackHoleEvent");

let blackHoleUsed = false;


blackHole.addEventListener("click", () => {

    if (blackHoleUsed) return;

    blackHoleUsed = true;

    blackHole.animate(
        [
            {
                transform: "scale(1)"
            },

            {
                transform: "scale(2)"
            },

            {
                transform: "scale(0)"
            }
        ],
        {
            duration: 1200,
            easing: "ease-in"
        }
    );

    setTimeout(() => {

        blackHoleEvent.classList.add("active");

    }, 1000);

});


$("#returnUniverse").addEventListener("click", () => {

    blackHoleEvent.classList.remove("active");

    blackHoleUsed = false;

    blackHole.style.transform = "";

});


/* =====================================
   REGISTRO DEL FUTURO
===================================== */

const futureOverlay = $("#futureOverlay");

const futureMessage = $("#futureMessage");


$("#futureCard").addEventListener("click", () => {

    futureMessage.textContent =
        "Si llegaste hasta aquí, significa que el tiempo pasó y todavía hay algo que merece ser recordado. Quizás dentro de unos años vuelvas a leer estas palabras y descubras cuánto significaron. 🕰️";

    futureOverlay.classList.add("active");

});


$("#closeFuture").addEventListener("click", () => {

    futureOverlay.classList.remove("active");

});


futureOverlay.addEventListener("click", event => {

    if (event.target === futureOverlay) {

        futureOverlay.classList.remove("active");

    }

});


/* =====================================
   CARTA SECRETA
===================================== */

const letterOverlay = $("#letterOverlay");

const letterText = $("#letterText");

const letterContent =
    "Este pequeño universo fue creado especialmente para vos. Cada estrella, cada planeta y cada rincón guardan un pedacito de cariño. No es un lugar cualquiera: es una pequeña forma de demostrar que hay personas que hacen que incluso un universo infinito parezca un poquito más especial. 💗";


let letterInterval;


function typeLetter() {

    clearInterval(letterInterval);

    letterText.textContent = "";

    let index = 0;

    letterInterval = setInterval(() => {

        if (index < letterContent.length) {

            letterText.textContent += letterContent[index];

            index++;

        } else {

            clearInterval(letterInterval);

        }

    }, 35);

}


$("#openLetter").addEventListener("click", () => {

    letterOverlay.classList.add("active");

    typeLetter();

});


$("#closeLetter").addEventListener("click", () => {

    letterOverlay.classList.remove("active");

    clearInterval(letterInterval);

});


letterOverlay.addEventListener("click", event => {

    if (event.target === letterOverlay) {

        letterOverlay.classList.remove("active");

        clearInterval(letterInterval);

    }

});


/* =====================================
   ESCAPE PARA MODALES
===================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

        letterOverlay.classList.remove("active");

        futureOverlay.classList.remove("active");

        clearInterval(letterInterval);

    }

});


/* =====================================
   PARALLAX DEL UNIVERSO
===================================== */

let mouseX = 0;

let mouseY = 0;


window.addEventListener("mousemove", event => {

    mouseX = (event.clientX / window.innerWidth - .5) * 2;

    mouseY = (event.clientY / window.innerHeight - .5) * 2;

});


function animateParallax() {

    const solar = $(".solar-container");

    const planet = $(".main-planet");

    if (window.innerWidth > 700) {

        solar.style.marginLeft = `${mouseX * 12}px`;

        solar.style.marginTop = `${mouseY * 12}px`;

        planet.style.marginLeft = `${mouseX * 8}px`;

        planet.style.marginTop = `${mouseY * 8}px`;

    }

    requestAnimationFrame(animateParallax);

}


animateParallax();


/* =====================================
   FINAL INITIALIZATION
===================================== */

console.log(
    "%c OUR UNIVERSE ",
    "background:#130a22;color:#ff8fc9;padding:12px;font-size:16px;"
);

console.log(
    "A little universe made with love. ✦"
);