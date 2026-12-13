
// =================================
// 1. MOBILE NAVIGATION MENU
// =================================

const menuButton = document.getElementById("menuButton");

const navLinks = document.getElementById("navLinks");


menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("show-menu");

    const isExpanded =
        navLinks.classList.contains("show-menu");

    menuButton.setAttribute(
        "aria-expanded",
        isExpanded
    );

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show-menu");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// =================================
// 2. DARK MODE
// =================================

const themeButton = document.getElementById("themeButton");


themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    themeButton.textContent = isDark ? "☀️" : "🌙";

    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

});


// =================================
// 3. CONTACT FORM
// =================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        formMessage.textContent =
            "Please complete all fields.";

        return;

    }


    formMessage.textContent =
        "Thank you, " + name +
        "! Your message has been received in this demo.";

    formMessage.style.color = "green";


    contactForm.reset();

});


// =================================
// 4. BACK TO TOP BUTTON
// =================================

const topButton = document.getElementById("topButton");


window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});


topButton.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =================================
// 5. SMOOTH NAVIGATION
// =================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        const targetElement =
            document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// =================================
// 6. WELCOME MESSAGE
// =================================

console.log("Welcome to my Personal Portfolio Website!");

console.log("Website loaded successfully!");
