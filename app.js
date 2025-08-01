let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector(".msg")
let mbox = document.querySelector(".msg-box")
let userBox = document.querySelector("#user-select")
let compBox = document.querySelector("#comp-select")
let user = document.querySelector("#use")
let comp = document.querySelector("#com")

const correctS = document.querySelector(".correct")
const incorrectS = document.querySelector(".incorrect")

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice); // pass the value to the function
    });
});

const showWinner = (UserWin) => {
    if (UserWin) {
        console.log("You Win");
        userScore++;
        user.innerText = userScore;
        msg.innerText = "You Win!"
        mbox.style.backgroundColor = "#3DDC97"
        correctS.play()
          msg.style.color = "white"
    } else {
        console.log("You Lose");
        msg.innerText = "You Lost"
        compScore++
        comp.innerText = compScore;
         mbox.style.backgroundColor = "#e63946"
         incorrectS.play()
        msg.style.color = "white"
    }
};

const drawGame = () => {
    console.log("The Game was Draw");
     msg.innerText = "Game was Draw"
        mbox.style.backgroundColor = "white"
          msg.style.color = "black"
};

const playGame = (userChoice) => {
    console.log("User Choice is", userChoice);
    userBox.innerText = "User Choice is "+ userChoice;

    let compChoice = genCompChoice();
    console.log("Computer Choice is", compChoice);
    compBox.innerText = "Computer Choice is "  + compChoice;

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let UserWin;

        if (userChoice === "rock") {
            UserWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            UserWin = compChoice === "scissors" ? false : true;
        } else if (userChoice === "scissors") {
            UserWin = compChoice === "rock" ? false : true;
        }

        showWinner(UserWin);
    }
};

const genCompChoice = () => {
    let options = ["rock", "paper", "scissors"];
    let randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};
