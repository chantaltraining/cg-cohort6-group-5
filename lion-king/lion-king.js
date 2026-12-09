// Grab elements from the page
const optionButtons = document.querySelectorAll(".option-btn");
const feedbackMsg = document.getElementById("feedback-msg");
const progressBadge = document.querySelector(".progress-badge");
const nextBtn = document.getElementById("next-btn") || document.querySelector(".next-btn");
const rewardScreen = document.getElementById("reward_page");
const hintBtn = document.querySelector(".hint-btn");
const hintCharacterBox = document.getElementById("hint-character-box");
const speechBubble = document.getElementById("speech-bubble");


// Track the currently active question card
let activeCard = document.querySelector(".question-card");
let hintAudio = null ;

// Get the total Waltz Quizney points saved in the browser
function saveQuizPoints(points) {

    // Read the existing total points
    let totalPoints = Number(localStorage.getItem("quizPoints")) || 0;

    // Add the new points
    totalPoints += points;

    // Save the updated total
    localStorage.setItem("quizPoints", totalPoints);

    console.log("Total Quizney Points:", totalPoints);
}

// Loop through each option button and listen for a click
for (let i = 0; i < optionButtons.length; i++) {
  optionButtons[i].addEventListener("click", function () {

    // Check if the clicked button has data-answer="correct" or "wrong"
    const answer = this.getAttribute("data-answer");

    // In your HTML: button -> .options-container -> .question-card
    const optionsContainer = this.parentElement;
    const currentCard = optionsContainer.parentElement;
    activeCard = currentCard;

   if (answer === "correct") {

    this.style.backgroundColor = "#b9f6ca";
    this.style.borderColor = "#2e7d32";

    // Award 10 points for a correct answer
    saveQuizPoints(10);

    feedbackMsg.textContent = "Correct! Great job! You earned 10 points! ";
      

      

      // Lock all option buttons in this card once answered correctly
      const siblingButtons = optionsContainer.querySelectorAll(".option-btn");
      for (let j = 0; j < siblingButtons.length; j++) {
        siblingButtons[j].disabled = true;
      }

      // Reveal the "Next Question" button; do NOT advance automatically
      if (nextBtn) {
        nextBtn.classList.remove("hidden");
      }

    } else {
      this.style.backgroundColor = "#ffcdd2"; // Light red
      this.style.borderColor = "#e00303";
      this.disabled = true; // Disable only the wrong option so they can try again
      feedbackMsg.textContent = "Try again! Click the hint button if you need help.";
    }
  });
}

// Advance only when the user clicks the "Next Question" button
if (nextBtn) {
  nextBtn.addEventListener("click", function () {
    if (!activeCard) {
      return;
    }

    const nextCard = activeCard.nextElementSibling;
    nextBtn.classList.add("hidden"); // Hide until the next question is answered correctly
    feedbackMsg.textContent = "";


    if (hintCharacterBox) {
      hintCharacterBox.classList.add("hidden");
      hintCharacterBox.style.display = "none";
    }

    if (nextCard && nextCard.classList.contains("question-card")) {
      activeCard.classList.add("hidden");
      nextCard.classList.remove("hidden");
      activeCard = nextCard;

      const nextNumber = Number(nextCard.getAttribute("data-question")) + 1;
      progressBadge.textContent = "Question " + nextNumber + " of 3";
    } else {
      activeCard.classList.add("hidden");
      window.location.href = "../rewards/index.html";
    }
  });
}


// Show Simba, the speech bubble, and play the hint audio when clicked
if (hintBtn) {
  hintBtn.addEventListener("click", function () {
    const currentQuestionCard = activeCard || document.querySelector(".question-card");
    if (!currentQuestionCard) {
      return;
    }

    const hintText = currentQuestionCard.getAttribute("data-hint");
    const audioSrc = currentQuestionCard.getAttribute("data-audio");

    if (speechBubble) {
      speechBubble.textContent = hintText;
    }

    if (hintCharacterBox) {
      hintCharacterBox.classList.remove("hidden");
      hintCharacterBox.style.display = "flex";
    }

    if (hintAudio) {
      hintAudio.pause();
      hintAudio.currentTime = 0;
    }

    if (audioSrc) {
      hintAudio = new Audio(audioSrc);
      hintAudio.play().catch(function (error) {
        console.log("Audio playback error:", error);
      });
    }
  });
}

