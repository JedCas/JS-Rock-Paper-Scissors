let buttons = document.querySelectorAll("button");
let playButton = document.getElementById("play");
let rockButton = document.getElementById("rockButton");
let paperButton = document.getElementById("paperButton");
let scissorsButton = document.getElementById("scissorsButton");
rockButton.style.display = "none";
paperButton.style.display = "none";
scissorsButton.style.display = "none";

playButton.addEventListener("click", event => {
    event.target.style.display = "none";
    rockButton.style.display = "block";
    paperButton.style.display = "block";
    scissorsButton.style.display = "block";
})
function playGame() {
    let userChoice = getUserChoice();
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
    function getUserChoice() {
        let choice;
        rockButton.addEventListener("click", event => {
            choice = "ROCK";
        })
        paperButton.addEventListener("click", event => {
            choice = "PAPER";
        })
        scissorsButton.addEventListener("click", event => {
            choice = "SCISSORS";
        })
        return choice;
    }
}

function buttonDownAnim(event) {
    event.target.style.transform = "translateY(8px)";
    event.target.style.boxShadow = "none";
}

function buttonUpAnim(event) {
    event.target.style.transform = "translateY(0)"
    event.target.style.boxShadow = "0 8px dimgrey";
}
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


