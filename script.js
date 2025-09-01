let userScore = 0;
let compScore= 0;

// Accessing which option will select 1, 2, 3
const choices = document.querySelectorAll(".choice");

//access the msg html
const msg = document.querySelector("#msg");

// access the user score
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


//generate for comp choice
const genCompChoice = () =>{
    const options = ["rock", "paper", "scissors"]
    //select anyone, rock, paper, scissors 
    const randIdx = Math.floor(Math.random () * 3);
    return options[randIdx];
}

const drawGame = () => {
    // console.log("game was draw.");
    msg.innerText = "Game was Draw. Play again.";
    msg.style.backgroundColor = "#A4BAB7 ";
}   

const showWinner= (userWin, userChoice, compChoice) =>{
    if(userWin){
        // console.log("you win!");
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText= `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#17ea53ff";
    }else{
        // console.log("you lose");
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "black";
    }
}


// add event listener which track event listener
// for Comp choice to select 
const playGame = (userChoice) =>{
    // console.log("user choice =", userChoice);
    //generate comp choice
    const compChoice = genCompChoice();
    // console.log("comp choice", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin =true;
        if(userChoice === "rock"){
          userWin =  compChoice === "paper" ? false: true;
        }else if(userChoice === "paper"){
          userWin = compChoice  === "scissors" ? false : true;
        }else{
          userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }

}

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute("id");
        // console.log("choice was clicked", userChoice);
        playGame(userChoice);
    });
});