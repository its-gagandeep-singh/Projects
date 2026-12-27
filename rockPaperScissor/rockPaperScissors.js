const container = document.querySelector(".container")
const userChoices = document.querySelectorAll(".choices")
const computerChoices = ["rock", "paper", "scissors"]
const span1 = document.querySelector("#you")
const span2 = document.querySelector("#comp")
const messageContainer = document.querySelector(".showMessage h2")
const startGameButton = document.querySelector(".startGame")
let userScore = 0, compScore = 0
let isGameRunning = false 

function resetGame() {
    startGameButton.innerText = "Start Game"
    messageContainer.innerText = "Press below button to Start the Game"
    resetScore()
    changeMsgContainer("black", "red")
}

function resetScore() {
    span1.innerText = 0
    span2.innerText = 0
    userScore = 0
    compScore = 0
}

function updateScore(name) {
    if(name === "comp") {
        compScore++
        return compScore 
    } else {
        userScore++
        return userScore
    }
}

function changeMsgContainer(bgColor, textColor) {
    messageContainer.style.backgroundColor = bgColor
    messageContainer.style.color = textColor
}

function draw(u, c) {
    showMessage(`<h3>Game Draw !</h3><small>You choosed: ${u} Computer choosed: ${c}</small>`);
    changeMsgContainer("black", "red")    
}

function userWon(u, c) { 
    showMessage(`<h3>You Won the game</h3><small>You choosed: ${u} Computer choosed: ${c}</small>`);
    span1.innerText = updateScore("user")
    changeMsgContainer("black", "yellow")  
}

function computerWon(u, c) {
    showMessage(`<h3>Computer Won the game</h3><small>You choosed: ${u} Computer choosed: ${c}</small>`);
    span2.innerText = updateScore("comp")
    changeMsgContainer("black", "orange")    
}

function getWinner(user, comp) {
    if(user === comp) {
        draw(user, comp)
    } else if(
    (user === "rock" && comp === "scissors") ||
    (user === "paper" && comp === "rock") ||
    (user === "scissors" && comp === "paper")) {
        userWon(user, comp)
    } else {
        computerWon(user, comp)
    }
}

function getComputerChoice() {
    const comp = computerChoices[Math.floor(Math.random() * computerChoices.length)]    
    return comp
}

function showMessage(msg) {
    const box = document.querySelector(".showMessage h2")
    if(!box) return; // empty
    box.innerHTML = msg
}

userChoices.forEach(choice => {
    choice.addEventListener("click", (event) => {
        if(!isGameRunning) return
        getWinner(choice.id, getComputerChoice()) // (userChoice, compChoice)
        startGameButton.innerText = "Restart Game"
    })
})

// click on start button to start Game
document.querySelector(".startGame").addEventListener("click", () => {
    if(startGameButton.innerText === "Start Game") {
        messageContainer.innerText = "Enter your Move to Play"
        isGameRunning = true
    } else {
        resetGame()
        isGameRunning = false
    }
})