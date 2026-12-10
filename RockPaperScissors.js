/*Creating JS Objects from DOM*/
let scoreBox = document.getElementById("scoreBox");
let playButton = document.getElementById("play");
let rockButton = document.getElementById("rockButton");
let paperButton = document.getElementById("paperButton");
let scissorsButton = document.getElementById("scissorsButton");
let choicePrompt = document.getElementById("choicePrompt")
let scoreCountUser = document.getElementById("userScore");
let scoreCountCPU = document.getElementById("cpuScore")
let msgBox = document.getElementById("msgBox")
let playAgainButton = document.getElementById("playAgain");
/*Hides Option buttons by default so only play button shows */
scoreBox.style.display = "none";
rockButton.style.display = "none";
paperButton.style.display = "none";
scissorsButton.style.display = "none";
choicePrompt.style.display = "none";
msgBox.style.display = "none";
playAgainButton.style.display = "none";
/*Event Listener for Play button. Starts game and Logics*/
playButton.addEventListener("click", event => {
    event.target.style.display = "none";
    scoreBox.style.display = "flex";
    rockButton.style.display = "block";
    paperButton.style.display = "block";
    scissorsButton.style.display = "block";
    choicePrompt.style.display = "block";
})
/* Score counter */
let scoreUser = 0;
let scoreCPU = 0;

/*Reads input from user by buttons*/
rockButton.addEventListener("click", event => {
    playGame("ROCK")
    updateScore(scoreUser, scoreCPU);
    if (scoreCPU === 5 || scoreUser === 5){
        endGame();
    }
})
paperButton.addEventListener("click", event => {
    playGame("PAPER")
    updateScore(scoreUser, scoreCPU);
    if (scoreCPU === 5 || scoreUser === 5){
        endGame();
    }
})
scissorsButton.addEventListener("click", event => {
    playGame("SCISSORS")
    updateScore(scoreUser, scoreCPU);
    if (scoreCPU === 5 || scoreUser === 5){
        endGame();
    }
})

/*Function that compares User and cpu choices and prints result*/
function playGame(userChoice) {
    let cpuChoice = getCpuChoice();
    msgBox.style.display = "flex";
    if (userChoice === cpuChoice){
        msgBox.textContent = "Draw! You both chose " + cpuChoice;
    } else if ((userChoice === "ROCK" && cpuChoice === "SCISSORS") || (userChoice === "PAPER" && cpuChoice === "ROCK") || (userChoice === "SCISSORS" && cpuChoice === "PAPER")){
        msgBox.textContent = "You win! " + userChoice + " beats " + cpuChoice;
        scoreUser++;
    } else {
        msgBox.textContent = "You lose! " + cpuChoice + " beats " + userChoice;
        scoreCPU++;
    }
}

/*Ends game with either a win or lose screen and play again button*/
function endGame(){
    scoreBox.style.display = "none";
    rockButton.style.display = "none";
    paperButton.style.display = "none";
    scissorsButton.style.display = "none";
    choicePrompt.style.display = "none";
    msgBox.style.width = "50vh";
    msgBox.style.height = "50vw";
    msgBox.style.fontSize = "3.5em";
    msgBox.style.textAlign = "center";
    if (scoreUser < scoreCPU){
        msgBox.textContent = "You lose! Better luck next time.";
    } else {
        msgBox.textContent = "You win! Congrats, play again?";
    }
    playAgainButton.style.display = "block";
    playAgainButton.addEventListener("click", event => {
        buttonDownAnim(event);
        window.location.reload();
    })
}

/*Random choice function*/
function getCpuChoice() {
    let choice = Math.random();
    if (choice > 0.33) {
        return "ROCK";
    } else if (choice > 0.66) {
        return "PAPER";
    } else {
        return "SCISSORS";
    }
}

function updateScore(scoreUser, scoreCPU){
    scoreCountCPU.textContent = "You: " + scoreUser;
    scoreCountUser.textContent = "CPU: " + scoreCPU;
}

/*Functions to make buttons move and feel pressed*/
function buttonDownAnim(event) {
    event.target.style.transform = "translateY(8px)";
    event.target.style.boxShadow = "none";
}
function buttonUpAnim(event) {
    event.target.style.transform = "translateY(0)"
    event.target.style.boxShadow = "0 8px dimgrey";
}
/*Event listeners that call on animation Functions*/
rockButton.addEventListener("pointerdown", event => {
    buttonDownAnim(event);
})
rockButton.addEventListener("pointerup", event => {
    buttonUpAnim(event);
})
paperButton.addEventListener("pointerdown", event => {
    buttonDownAnim(event);
})
paperButton.addEventListener("pointerup", event => {
    buttonUpAnim(event);
})
scissorsButton.addEventListener("pointerdown", event => {
    buttonDownAnim(event)
})
scissorsButton.addEventListener("pointerup", event => {
    buttonUpAnim(event);
})


