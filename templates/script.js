const RPS = ["rock", "paper", "scissors"];
const score = {
    wins: 0,
    losses: 0,
    ties: 0
};

const winnerLookup = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
};

const choiceEmojis = {
    rock: "🪨",
    paper: "📃",
    scissors: "✂️"
};

function play(playerChoice) {
    const computerChoice = RPS[Math.floor(Math.random() * 3)];
    let resultText = "";

    // Determine winner and update score
    if (playerChoice === computerChoice) {
        score.ties++;
        resultText = `Both chose ${choiceEmojis[playerChoice]}. It’s a tie! 🪢`;
    } else if (winnerLookup[playerChoice] === computerChoice) {
        score.wins++;
        resultText = `You chose ${choiceEmojis[playerChoice]} and the computer chose ${choiceEmojis[computerChoice]}. You win! 🎉`;
    } else {
        score.losses++;
        resultText = `You chose ${choiceEmojis[playerChoice]} and the computer chose ${choiceEmojis[computerChoice]}. You lose! 😥`;
    }

    // Display result and update score
    document.getElementById("result").innerText = resultText;
    updateScoreBoard();
}

function updateScoreBoard() {
    document.getElementById("wins").innerText = score.wins;
    document.getElementById("losses").innerText = score.losses;
    document.getElementById("ties").innerText = score.ties;
}

function resetScore() {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    updateScoreBoard();
    document.getElementById("result").innerText = "Score has been reset!";
}