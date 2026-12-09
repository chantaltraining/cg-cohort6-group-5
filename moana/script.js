let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;
let currentHintAudio = null;


let questions = [
// MOANA CARD 1
{
 movie: " Moana",
        image: "../assets/images/moana.jpg",
        question: "Who is Moana?",
        answers: ["A princess from Arendelle","The daughter of Chief Tui","A snow queen"],
        correct: "The daughter of Chief Tui",
        hint: "She lives on the island of Motunui.",
        hintImage:"../assets/images/tui-hint.jpg",
        hintAudio: "../assets/audio/Moana1hnt.mp3"

    },

    // MOANA CARD 2
    {
        movie: " Moana",
        image: "../assets/images/muai.jpg",
        question: "Who is Maui?",
        answers: ["A demigod","A fisherman","A king"],
        correct: "A demigod",
        hint: "He has a magical fish hook!",
        hintImage: "../assets/images/demi-god-hint.webp",
        hintAudio: "../assets/audio/Moana2hnt.mp3"
    },

    // MOANA CARD 3
    {
    movie: " Moana",
     image: "../assets/images/pua.jpg.jpg",
     question: "What kind of animal is Pua?",
     answers:["A dog","A pig","A chicken"],
     correct: "A pig",
     hint: "He is Moana's cute little farm animal friend!",
     hintImage:"../assets/images/pua-hint.jpg",
    hintAudio: "../assets/audio/Moana3hnt.mp3"
    }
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
stopHintAudio();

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
⏳ Time: 30 seconds
</div>

<p class="question">${item.question}</p>

<div class="answers" id="answers"></div>
      
<!-- HINT BUTTON -->
<button class="hint-button" id="hintButton">
    💡 Show Hint
</button>

<!-- MOANA HINT SPEECH BUBBLE -->
<div class="hint-popup" id="hintPopup">

<img src="../assets/images/moana-hint.png"
alt="Moana giving a hint"
class="hint-character">

<div class="speech-bubble">
<p id="hintText"></p>
</div>

</div>


<p class="feedback" id="feedback"></p>
<button class="nav-button play-button"
id="nextButton" disabled>Next</button>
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

// HINT BUTTON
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
document.getElementById("nextButton")
.addEventListener("click", function() {
currentQuestion++;

showQuestion();

});

// START TIMER
    startTimer();
}

// CHECK ANSWER
function checkAnswer(answer, correctAnswer, button) {
clearInterval(timer);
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

else {

button.classList.add("wrong");

feedback.textContent =
"The correct answer is " + correctAnswer;
buttons.forEach(function(btn) {
if (btn.textContent === correctAnswer) {
btn.classList.add("correct");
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
"⏳ Time: " + timeLeft + " seconds";
if (timeLeft <= 10) {
timerDisplay.classList.add("danger");
}
if (timeLeft <= 0) {
clearInterval(timer);
timerDisplay.textContent = "⏰ Time is up!";
document.getElementById("feedback").textContent =
"⏳ Time is up! Answer: " + questions[currentQuestion].correct;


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

