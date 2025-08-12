// Mobile Menu Toggle
document.querySelector(".menu-toggle").addEventListener("click", () => {
    document.querySelector("nav").classList.toggle("show");
});

// Scroll Animation
const faders = document.querySelectorAll(".fade-in");
const appearOptions = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Contact Form
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thanks for subscribing! We'll notify you when ScholarMate launches 🚀");
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Parallax Background Speed
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelector('.hero').style.backgroundPositionY = `${scrollY * 0.4}px`;
});

// LOTTIE Animations
lottie.loadAnimation({
    container: document.getElementById('hero-animation'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'animations/education-blue.json'
});
lottie.loadAnimation({
    container: document.getElementById('offline-animation'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'animations/offline-blue.json'
});
lottie.loadAnimation({
    container: document.getElementById('ai-animation'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'animations/ai-blue.json'
});
lottie.loadAnimation({
    container: document.getElementById('adaptive-animation'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'animations/adaptive-blue.json'
});
lottie.loadAnimation({
    container: document.getElementById('parental-animation'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'animations/parental-blue.json'
});

// GSAP Animations
gsap.from(".hero h1", {duration: 1, y: 40, opacity: 0, delay: 0.5});
gsap.from(".hero p", {duration: 1, y: 20, opacity: 0, delay: 1});
gsap.from(".btn-primary", {duration: 0.8, scale: 0.8, opacity: 0, delay: 1.5});
