
let rockButton = document.getElementById("rockButton");
let paperButton = document.getElementById("paperButton")
let scissorsButton = document.getElementById("scissorsButton")
let rockPress = false;
let paperPress = false;
let scissorsPress = false;

rockButton.addEventListener("pointerdown", event =>{
    event.target.style.transform = "translateY(8px)";
    event.target.style.boxShadow = "none";
})
rockButton.addEventListener("pointerup", event =>{
    event.target.style.transform = "translateY(0)"
    event.target.style.boxShadow = "0 8px dimgrey";
})
paperButton.addEventListener("pointerdown", event =>{
    event.target.style.transform = "translateY(8px)";
    event.target.style.boxShadow = "none";
})
paperButton.addEventListener("pointerup", event =>{
    event.target.style.transform = "translateY(0)"
    event.target.style.boxShadow = "0 8px dimgrey";
})
scissorsButton.addEventListener("pointerdown", event =>{
    event.target.style.transform = "translateY(8px)";
    event.target.style.boxShadow = "none";
})
scissorsButton.addEventListener("pointerup", event =>{
    event.target.style.transform = "translateY(0)"
    event.target.style.boxShadow = "0 8px dimgrey";
})


function playGame(){
    let userScore= 0;
    let cpuScore = 0;
    let userChoice = getUserChoice();
    let cpuChoice = getCpuChoice();


    function playRound(cpuChoice, userChoice){
        if (userChoice === "Invalid"){
            console.log("Invalid input")
            return;
        }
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
    function getCpuChoice(){
        let choice = Math.random();
        if (choice > 0.33){
            return "ROCK";
        } else if(choice > 0.66){
            return "PAPER";
        } else {
            return "SCISSORS";
        }
    }
    function getUserChoice(){

    }

}


