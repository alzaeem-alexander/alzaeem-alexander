
/* ==================================================
   AI WORLD — INTERACTIVE JAVASCRIPT
================================================== */


/* ===== SCROLL REVEAL ===== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


/* ===== BACK TO TOP ===== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ===== ACTIVE NAVIGATION ===== */

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll(
    "#home, #about, #health, #education, #transport, #challenges"
);

function updateNavigation() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateNavigation);
updateNavigation();


/* ===== MOBILE NAVIGATION ===== */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", false);

    });

});

document.addEventListener("click", function (event) {

    if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", false);

    }

});


/* ===== ANIMATED COUNTERS ===== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";
        const duration = 1500;
        const startTime = performance.now();

        function animateCounter(currentTime) {

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(easedProgress * target);

            counter.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(animateCounter);
            } else {
                counter.textContent = target + suffix;
            }

        }

        requestAnimationFrame(animateCounter);

        counterObserver.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});


/* ===== PARTICLE BACKGROUND ===== */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame;

const particleCount = 65;
const connectionDistance = 120;

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createParticles();

}

function createParticles() {

    particles = [];

    const count = Math.min(
        particleCount,
        Math.floor(window.innerWidth / 18)
    );

    for (let i = 0; i < count; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,

            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,

            radius: Math.random() * 1.8 + 0.5

        });

    }

}

function drawParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (particle) {

        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) {
            particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > canvas.height) {
            particle.vy *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(0, 213, 255, 0.7)";
        ctx.fill();

    });

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const p1 = particles[i];
            const p2 = particles[j];

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {

                const opacity = 1 - distance / connectionDistance;

                ctx.beginPath();

                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);

                ctx.strokeStyle =
                    "rgba(0, 213, 255, " + (opacity * 0.18) + ")";

                ctx.lineWidth = 1;
                ctx.stroke();

            }

        }

    }

    animationFrame = requestAnimationFrame(drawParticles);

}

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function startParticles() {

    cancelAnimationFrame(animationFrame);

    if (reducedMotion.matches) {

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;

    }

    drawParticles();

}

resizeCanvas();
startParticles();

window.addEventListener("resize", resizeCanvas);

reducedMotion.addEventListener("change", startParticles);


/* ===== CONSOLE ===== */

console.log("AI WORLD — All systems initialized.");