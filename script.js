const input = document.getElementById("input")
const btn = document.getElementById("btn")
const ans = document.getElementById("answer")
const wins = document.getElementById("wins")

let number = Math.floor(Math.random() * 10) + 1;
let totalWins = 0

btn.addEventListener('click', ()=> {
    const userGuess = Number(input.value);

    if (userGuess === number ){
        ans.textContent = 'Correct number!'
        totalWins++
        wins.textContent = 'Total Wins: ' + totalWins;
        number = Math.floor(Math.random() * 10) + 1;                
    } else if (userGuess > number){
        ans.textContent = 'Number too high'
    } else if (userGuess < number) {
        ans.textContent = 'Number too low'
    } else {
        ans.textContent = 'Please enter a number'
    }

    input.value = ''
})