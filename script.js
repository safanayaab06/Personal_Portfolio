
/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

/* CLOSE MENU AFTER CLICKING A LINK */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});


/* =================================
   2. TYPING ANIMATION
================================= */

const typingElement = document.getElementById("typing");

const words = [
    "CSE Student",
    "Web Developer",
    "Creative Learner"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, characterIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* =================================
   3. SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    observer.observe(element);
});


/* =================================
   4. SKILL BAR ANIMATION
================================= */

const skillSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            const skillBars = document.querySelectorAll(".skill-fill");

            skillBars.forEach(function(bar) {
                bar.style.width = bar.dataset.level + "%";
            });

            skillObserver.disconnect();
        }

    });

}, {
    threshold: 0.2
});

skillObserver.observe(skillSection);


/* =================================
   5. CONTACT FORM VALIDATION
================================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

    } else {

        formMessage.textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    }

});


/* =================================
   6. BACK TO TOP BUTTON
================================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =================================
   7. AUTOMATIC FOOTER YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
