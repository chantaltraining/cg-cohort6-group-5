// SET THE TARGET POINTS NEEDED TO REACH THE CASTLE
const TARGET = 100;


// SHORTCUT TO FIND HTML ELEMENTS USING THEIR ID
const $ = id => document.getElementById(id);


// ==========================================
// UPDATE REWARDS FUNCTION
// ==========================================

function updateRewards() {

// GET THE TOTAL POINTS SAVED FROM THE QUIZ GAMES
// IF THERE ARE NO SAVED POINTS, START AT ZERO
const points = Number(localStorage.getItem('quizPoints')) || 0;


// CALCULATE HOW FAR THE PLAYER HAS PROGRESSED
// PROGRESS CANNOT GO ABOVE 100%
const progress = Math.min(points / TARGET * 100, 100);


// DISPLAY THE TOTAL POINTS ON THE REWARDS PAGE
$('score').textContent = points;


// UPDATE THE WIDTH OF THE PROGRESS BAR
$('progressBar').style.width = progress + '%';


 // DISPLAY THE PROGRESS PERCENTAGE
 $('progressText').textContent =
 Math.round(progress) + '% to the castle!';

// MOVE THE CROWN UP THE LADDER

// SET HOW FAR THE CROWN CAN CLIMB
 const maxRise = 205;

 // MOVE THE CROWN AS POINTS ACCUMULATE
 $('crown').style.bottom =
 (27 + maxRise * progress / 100) + 'px';


    // ======================================
    // DISPLAY REWARDS MESSAGES
    // ======================================

    // SHOW A SPECIAL MESSAGE WHEN THE PLAYER
    // REACHES 100 POINTS
    $('message').textContent =
    progress >= 100
    ? '🏰 Royal champion! You reached the castle!'

    // SHOW THIS MESSAGE IF THE PLAYER HAS ZERO POINTS
    : points === 0
    ? 'Answer trivia questions to begin your royal climb!'

    // SHOW HOW MANY MORE POINTS ARE NEEDED
    : `${TARGET - points} more points to reach the castle! Keep going!`;

}


// ==========================================
// REFRESH REWARDS BUTTON
// ==========================================

// UPDATE THE REWARDS WHEN THE PLAYER CLICKS REFRESH
$('refreshRewards').addEventListener('click', updateRewards);


// ==========================================
// RESET REWARDS BUTTON
// ==========================================

// ASK THE PLAYER TO CONFIRM BEFORE RESETTING POINTS
$('resetRewards').addEventListener('click', () => {

if (confirm('Reset all your Waltz Quizney points?')) {

// RESET THE SAVED POINTS BACK TO ZERO
localStorage.setItem('quizPoints', '0');

 // REFRESH THE REWARDS PAGE
 updateRewards();

}

});

// AUTOMATIC REWARDS UPDATES


// UPDATE REWARDS WHEN LOCAL STORAGE CHANGES
// (FOR EXAMPLE, WHEN ANOTHER GAME TAB ADDS POINTS)
window.addEventListener('storage', updateRewards);


// UPDATE REWARDS WHEN THE PLAYER RETURNS TO THIS TAB
window.addEventListener('focus', updateRewards);

// LOAD REWARDS WHEN THE PAGE OPENS

// DISPLAY THE CURRENT SAVED POINTS IMMEDIATELY
updateRewards();

// END OF REWARDS JAVASCRIPT