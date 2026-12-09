
// FROZEN
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;
let currentHintAudio = null;


let questions = [

    {
        movie: "Frozen",
        image: "../assets/images/ana.webp",
        question: "Who is Anna's sister?",
        answers: ["Rapunzel", "Elsa", "Moana"],
        correct: "Elsa",
        hint: "She has magical ice and snow powers!",
        hintImage: "../assets/images/elsa-hint1.jpg",
        hintAudio: "../assets/audio/Frozen1hnt.mp3"
    },

    // FROZEN CARD 2
    {
        movie: " Frozen",
        image: "../assets/images/ice powers.jpg",
        question: "What magical power does Elsa have?",
        answers: ["She controls fire", "She controls ice and snow", "She can fly"],
        correct: "She controls ice and snow",
        hint: "Her magic can create snowflakes, ice and frozen castles!",
        hintImage: "../assets/images/elsa-hint.webp",
        hintAudio: "../assets/audio/Frozen2hnt.mp3"
    },
    // FROZEN CARD 3
    {
        movie: " Frozen",
        image: "../assets/images/olf.jpg",
        question: "What does Olaf love?",
        answers: ["Summer", "Rain", "Swimming"],
        correct: "Summer",
        hint: "He dreams about sunshine and warm weather!",
        hintImage: "../assets/images/olaf-hint.png",
        hintAudio: "../assets/audio/Frozen3hnt.mp3"
    },

];


// GET QUIZ CONTAINER
let quizContainer = document.getElementById("quiz-container");

// HELPER TO STOP ANY PLAYING HINT AUDIO
function stopHintAudio() {

    if (currentHintAudio) {

        currentHintAudio.pause();

        currentHintAudio.currentTime = 0;
    }
}


// DISPLAY ONE QUESTION
function showQuestion() {

    clearInterval(timer);

    quizContainer.innerHTML = "";

    // CHECK IF QUIZ IS FINISHED
    if (currentQuestion >= questions.length) {

    quizContainer.innerHTML = `
    <article class="quiz-card">
    <h2> Quiz Completed! </h2>

    <p>You scored ${score} out of ${questions.length}!</p>

    <p>Great job, little explorer!</p>

    `;
    return;
    }

// GET CURRENT QUESTION
let item = questions[currentQuestion];


// CREATE ARTICLE
let article = document.createElement("article");

article.className = "quiz-card";

article.innerHTML = `
<h3>${item.movie}</h3>

<img src="${item.image}" alt="${item.movie}">
    
    <div class="timer" id="timer">
    ⏰ Time: 30 seconds
    </div>

<p class="question">${item.question}</p>

    <div class="answers" id="answers"></div>
<!-- HINT BUTTON -->
<button class="hint-button" id="hintButton">
    💡 Show Hint
</button>

<!-- HINT POPUP -->
<div class="hint-popup" id="hintPopup">

    <img src="../assets/images/olaf-hint.png"
         alt="Olaf giving a hint"
         class="hint-character">

    <div class="speech-bubble">
        <p id="hintText"></p>
    </div>
</div>

<p class="feedback" id="feedback"></p>
<button class="nav-button play-button" id="nextButton" disabled> Next ➡️
</button>
`;

quizContainer.appendChild(article);


// CREATE ANSWER OPTIONS
let answerContainer = document.getElementById("answers");

item.answers.forEach(function(answer) {

let button = document.createElement("button");

button.className = "answer-button";

button.textContent = answer;

button.addEventListener("click", function() {
checkAnswer(answer, item.correct, button);
});

answerContainer.appendChild(button);

});

// HINT BUTTON + AUDIO
document.getElementById("hintButton").addEventListener("click", function() {

    document.getElementById("hintText").textContent = item.hint;

    document.querySelector(".hint-character").src = item.hintImage;

    document.getElementById("hintPopup").classList.add("show");

    stopHintAudio();

    if (item.hintAudio) {

     currentHintAudio = new Audio(item.hintAudio);

    currentHintAudio.play().catch(function(err) {

    console.warn("Could not play hint audio:", err);

  });
 }

});



// NEXT BUTTON
document.getElementById("nextButton").addEventListener("click", function() {

currentQuestion++;
showQuestion();
});

// START TIMER
    startTimer();
}

// CHECK ANSWER
function checkAnswer(answer, correctAnswer, button) {clearInterval(timer);

let feedback = document.getElementById("feedback");

let buttons = document.querySelectorAll(".answer-button");

buttons.forEach(function(btn) {
btn.disabled = true;
});

if (answer === correctAnswer) {

    button.classList.add("correct");

    feedback.textContent = "Correct! Well done!";

    score++;

    // SAVE POINTS TO REWARDS PAGE
    let totalPoints = Number(localStorage.getItem("quizPoints")) || 0;

    totalPoints += 10;

    localStorage.setItem("quizPoints", totalPoints);

} 

else { button.classList.add("wrong");
feedback.textContent = " The correct answer is " + correctAnswer;
buttons.forEach(function(btn) {
if (btn.textContent === correctAnswer){btn.classList.add("correct");
}
});
}

// ENABLE NEXT BUTTON
document.getElementById("nextButton").disabled = false;
}

// TIMER
function startTimer() {

timeLeft = 30;

let timerDisplay = document.getElementById("timer");

timer = setInterval(function() {

timeLeft--;

timerDisplay.textContent =
"⏳Time: " + timeLeft + " seconds";


if (timeLeft <= 10) {
timerDisplay.classList.add("danger");
}


if (timeLeft <= 0) {

clearInterval(timer);

timerDisplay.textContent = "⏰ Time is up!";

document.getElementById("feedback").textContent =
"⏳ Time is up! Answer: " +
questions[currentQuestion].correct;


// DISABLE ANSWERS
let buttons = document.querySelectorAll(".answer-button");

buttons.forEach(function(btn) {
btn.disabled = true;
});


// SHOW CORRECT ANSWER
buttons.forEach(function(btn) {

if (btn.textContent === questions[currentQuestion].correct) {
btn.classList.add("correct");
}

});


// ENABLE NEXT BUTTON
document.getElementById("nextButton").disabled = false;

}

}, 1000);

}


// PLAY AGAIN
function playAgain() {

currentQuestion = 0;

score = 0;

showQuestion();

}


// START QUIZ
showQuestion();