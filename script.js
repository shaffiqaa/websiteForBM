
// GEMA MELAYU WEBSITE

// Select all oval buttons
const buttons = document.querySelectorAll(".oval-button");

// Add click interaction
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        console.log(
            "Opening: " + button.textContent.trim()
        );

    });

});

