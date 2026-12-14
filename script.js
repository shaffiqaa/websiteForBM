
// =====================================
// MOBILE NAVIGATION MENU
// =====================================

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


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show-menu");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    formStatus.textContent =
        "Thank you, " + name +
        "! Your message has been received.";

    contactForm.reset();

});


// =====================================
// BACK TO TOP BUTTON
// =====================================

const topButton = document.getElementById("topButton");


window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});


topButton.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();

