// Little Mermaid Questions

let questions = [

    {
        question: "What is Ariel?",
        answers: ["A fairy", "A mermaid", "A princess", "A witch"],
        correct: "A mermaid",
        hint: "She lives under the sea and has a fish tail.",
        hintImage: "../assets/images/ariel1.png",
        hintAudio:"../assets/audio/ariel1hnt.mp3"
    },

    {
        question: "What is the name of Ariel's best fish friend?",
        answers: ["Sebastian", "Flounder", "Mushu", "Scuttle"],
        correct: "Flounder",
        hint: "His name starts with F. He is a little yellow and blue fish!",
        hintImage: "../assets/images/flounder3.png",
        hintAudio:"../assets/audio/ariel2hnt.mp3"
    },

    {
        question: "Who is Ariel's father?",
        answers: ["Prince Eric", "King Triton", "Sebastian", "Grimsby"],
        correct: "King Triton",
        hint: "He rules the underwater kingdom.",
        hintImage: "../assets/images/triton.png",
        hintAudio:"../assets/audio/ariel3hnt.mp3"
    },

    {
        question: "Who is Ariel's crab friend?",
        answers: ["Flounder", "Scuttle", "Sebastian", "Mushu"],
        correct: "Sebastian",
        hint: "He is a red crab who loves music!",
        hintImage: "../assets/images/sebastian2.png",
        hintAudio:"../assets/audio/ariel4hnt.mp3"
    },

    {
        question: "What does Ariel dream of becoming?",
        answers: ["A queen", "A dolphin", "A human", "A sea witch"],
        correct: "A human",
        hint: "She dreams of living in the world above the ocean.",
        hintImage: "../assets/images/arielhuman.png",
        hintAudio:"../assets/audio/ariel5hnt.mp3"
    }

];


// Game Variables

let currentQuestion = 0;
let score = 0;
let stars = 0;
let quizComplete = false;
let timeLeft = 15;
let timerInterval;

// WALTZ QUIZNEY SHARED REWARDS SYSTEM
// =====================================

// Get existing points from all movie games
let totalPoints = Number(localStorage.getItem("quizPoints")) || 0;

// Save points to the shared rewards system
function saveQuizPoints(points) {

    totalPoints += points;

    localStorage.setItem("quizPoints", totalPoints);

    console.log("Total Waltz Quizney Points:", totalPoints);
}


// Display Questions

function showQuestion() {

    let questionData = questions[currentQuestion];

    // Update question number
    $("#question-number").text(
        "Question " + (currentQuestion + 1) +
        " of " + questions.length
    );

    // Update progress bar
    let progress = (currentQuestion / questions.length) * 100;

    $("#progress-bar").css("width", progress + "%");

    // Display question with animation
    $("#question")
        .hide()
        .text(questionData.question)
        .fadeIn(500);

    // Reset feedback and answers
    $("#feedback").hide().html("");

    $("#answers").empty();

    $("#next-button").hide();

    // Create answer buttons
    for (let i = 0; i < questionData.answers.length; i++) {

        let answer = questionData.answers[i];

        let button = $("<button></button>");

        button.text(answer);

        button.click(function() {
            checkAnswer(answer, this);
        });

        $("#answers").append(button);
    }

    // Animate answers
    $("#answers button").hide().fadeIn(500);

    // Start timer
    startTimer();
}


// Check Answers

function checkAnswer(answer, button) {

    let questionData = questions[currentQuestion];

    // Stop timer
    stopTimer();

    // Disable all answer buttons
    $("#answers button").prop("disabled", true);

    if (answer === questionData.correct) {

    // Increase the Mulan quiz score
    score++;

    // Award 10 stars
    stars = stars + 10;

    // Save 10 points to the shared rewards page
    saveQuizPoints(10);
        $(button).css("background-color", "#B8E986");

        $("#feedback")
            .hide()
            .html("🎉 Amazing! You got it right! +10 Stars!")
            .fadeIn(500);

        // Update and animate stars
        $("#stars").text(stars);

        $("#stars")
            .stop(true)
            .animate({fontSize: "1.4em"}, 150)
            .animate({fontSize: "1em"}, 150);

    } else {

        $(button).css("background-color", "#FFB5C2");

        $("#feedback")
            .hide()
            .html("Oops! The correct answer is " +
            questionData.correct + "! Keep trying! 🌟")
            .fadeIn(500);

    }

    // Show next question button
    $("#next-button").fadeIn(500);
}


// Next Question

function nextQuestion() {

    stopTimer();

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        $("#progress-bar").css("width", "100%");

        showResults();

    }
}

// Final Score

function showResults() {

    $("#next-button").click(function() {

    currentQuestion = 0;
    score = 0;
    stars = 0;

    $("#stars").text(stars);

    $("#progress-bar").css("width", "0%");

    showQuestion();

    });

    quizComplete = true;

    $("#question-number").text("QUIZ COMPLETE!");

    $("#progress-bar").css("width", "100%");

    $("#question").text(
        "You scored " + score + " out of " + questions.length
    );

    $("#answers").html("");

    if (score === questions.length) {

        $("#feedback").html(
            "🏆 Amazing! You're a Mermaid Superstar!"
        );

    } else if (score >= 3) {

        $("#feedback").html(
            "⭐ Fantastic effort! Well done!"
        );

    } else {

        $("#feedback").html(
            "🌟 Good try! Have another go!"
        );

    }

    $("#next-button").text("Play Again!");

    $("#next-button").fadeIn(500);

}


// Next Button and Play Again

$(document).ready(function() {

    // Start the game

    showQuestion();

    // Button click

    $("#next-button").click(function() {

        if (quizComplete === true) {

            // Reset Game

            currentQuestion = 0;
            score = 0;
            stars = 0;
            quizComplete = false;

            $("#stars").text(stars);

            showQuestion();

        } else {

            nextQuestion();

        }

    });

});

// Stop the timer
function stopTimer() {
    clearInterval(timerInterval);
}

// Start the timer
function startTimer() {

    timeLeft = 15;

    $("#timer").text("⏱ Time: " + timeLeft);

    timerInterval = setInterval(function() {

        timeLeft--;

        $("#timer").text("⏱ Time: " + timeLeft);

        // When time runs out
        if (timeLeft === 0) {

            stopTimer();

            $("#answers button").prop("disabled", true);

            $("#feedback")
                .hide()
                .html("⏰ Time is up! The correct answer is " +
                questions[currentQuestion].correct + ".")
                .fadeIn(500);

            $("#next-button").fadeIn(500);
        }

    }, 1000);
}

// Show Hint

$("#hintBtn").click(function() {

    $("#hintText").text(questions[currentQuestion].hint);

    $("#hintImage").attr("src", questions[currentQuestion].hintImage);

    $("#hintBox").fadeIn();

});

$("#closeHint").click(function() {

    $("#hintBox").fadeOut();

});

// Hint Audio Player
let hintPlayer = new Audio();

function stopHintAudio() {
    hintPlayer.pause();
    hintPlayer.currentTime = 0;
}

// Show Hint
$("#hintBtn").click(function() {
    let currentData = questions[currentQuestion];

    $("#hintText").text(currentData.hint);
    $("#hintImage").attr("src", currentData.hintImage);
    $("#hintBox").fadeIn();

    stopHintAudio();

    if (currentData.hintAudio) {
        hintPlayer.src = currentData.hintAudio;
        hintPlayer.play().catch(function(err) {
            console.log("Audio playback blocked or failed:", err);
        });
    }
});

// Close Hint
$("#closeHint").click(function() {
    stopHintAudio();
    $("#hintBox").fadeOut();
});



