/*Creating JS Objects from DOM*/
let playButton = document.getElementById("play");
let rockButton = document.getElementById("rockButton");
let paperButton = document.getElementById("paperButton");
let scissorsButton = document.getElementById("scissorsButton");
let choicePrompt = document.getElementById("choicePrompt")
/*Hides Option buttons by default so only play button shows */
rockButton.style.display = "none";
paperButton.style.display = "none";
scissorsButton.style.display = "none";
choicePrompt.style.display = "none";
/*Event Listener for Play button. Starts game and Logics*/
playButton.addEventListener("click", event => {
    event.target.style.display = "none";
    rockButton.style.display = "block";
    paperButton.style.display = "block";
    scissorsButton.style.display = "block";
    choicePrompt.style.display = "block";
})
let score = 0;
rockButton.addEventListener("click", event => {
    playGame("ROCK")
})
paperButton.addEventListener("click", event => {
    playGame("PAPER")
})
scissorsButton.addEventListener("click", event => {
    playGame("SCISSORS")
})
/*Function that compares User and cpu choices and prints result*/
function playGame(userChoice) {
    let cpuChoice = getCpuChoice();
    if (userChoice === cpuChoice){
        console.log("Draw! You both chose " + cpuChoice);
        return "Draw";
    } else if ((userChoice === "ROCK" && cpuChoice === "SCISSORS") || (userChoice === "PAPER" && cpuChoice === "ROCK") || (userChoice === "SCISSORS" && cpuChoice === "PAPER")){
        console.log("You win! " + userChoice + " beats " + cpuChoice);
        return "Win";
    } else {
        console.log("You lose! " + cpuChoice + " beats " + userChoice);
        return "Lose";
    }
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


