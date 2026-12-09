$(document).ready(function() {

    // Hide the welcome content
    $(".hero-content").hide();

    // Make the welcome content appear
    $(".hero-content").fadeIn(1500);

    // Animate the hero image
    $(".hero-image").hide().fadeIn(2000);

    // Button hover effect
    $(".main-button").mouseenter(function() {

        $(this).animate({
            paddingLeft: "40px",
            paddingRight: "40px"
        }, 200);

    });

    $(".main-button").mouseleave(function() {

        $(this).animate({
            paddingLeft: "30px",
            paddingRight: "30px"
        }, 200);

    });

});