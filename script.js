const performance = document.getElementById("performance");
const paragraph = document.getElementById("paragraph");
const input = document.getElementById("input");

const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const typedDisplay = document.getElementById("typed");
const progress = document.getElementById("progress");

let time = 60;
let timerStarted = false;
let interval;

const paragraphs = [

"The quick brown fox jumps over the lazy dog and loves learning JavaScript every day.",

"Practice coding daily to improve your programming and problem solving skills.",

"JavaScript is one of the most popular programming languages used in web development.",

"Consistency is the key to mastering any technical skill and building amazing projects."

];


// Start timer
function startTimer(){

    interval = setInterval(() => {

        if(time > 0){

            time--;
            timeDisplay.innerText = time;

        }else{

            clearInterval(interval);
            input.disabled = true;

            showFinalResult();
        }

    },1000);
}


// Typing Event
input.addEventListener("input",()=>{

    if(!timerStarted){

        startTimer();
        timerStarted = true;
    }

    calculateStats();

});



// Calculate WPM and Accuracy
function calculateStats(){

    const original = paragraph.innerText;
    const typed = input.value;

    let correctCharacters = 0;

    for(let i=0;i<typed.length;i++){

        if(typed[i] === original[i]){

            correctCharacters++;
        }
    }

    const accuracy = typed.length === 0
        ? 0
        : Math.round((correctCharacters/typed.length)*100);


    const words = typed.trim().split(/\s+/).length;

    const timeSpent = (60-time)/60;

    const wpm = timeSpent > 0
        ? Math.round(words/timeSpent)
        : 0;


    typedDisplay.innerText = typed.length;
    accuracyDisplay.innerText = accuracy + "%";
    wpmDisplay.innerText = wpm;
    if (wpm <= 20) {
    performance.innerText = "Beginner Typist";
}
else if (wpm <= 40) {
    performance.innerText = "Good Speed!";
}
else if (wpm <= 60) {
    performance.innerText = "Very Good Speed!";
}
else if (wpm <= 80) {
    performance.innerText = "Excellent Typing Speed!";
}
else {
    performance.innerText = "Typing Master! 🚀";
}


    // Progress Bar
    let percent = (typed.length/original.length)*100;

    if(percent > 100){
        percent = 100;
    }

    progress.style.width = percent + "%";
}


// Final Result
function showFinalResult(){

    const wpm = Number(wpmDisplay.innerText);

    if(wpm >= 50){

        confetti({
            particleCount:150,
            spread:90
        });

        alert("Excellent Speed! 🎉");

    }else{

        alert("Test Completed!");
    }

}


// Restart
function restartTest(){

    clearInterval(interval);

    time = 60;
    timerStarted = false;

    timeDisplay.innerText = time;

    input.disabled = false;
    input.value = "";

    progress.style.width = "0%";

    typedDisplay.innerText = 0;
    accuracyDisplay.innerText = "0%";
    wpmDisplay.innerText = 0;


    // Random paragraph
    paragraph.innerText =
    paragraphs[Math.floor(Math.random() * paragraphs.length)];
}