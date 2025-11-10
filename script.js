console.log("hello world")
console.log(getComputerChoice())

function getComputerChoice (integer) {
    number = Math.random()

    if (number < 0.3) {
        return console.log("paper");
    } else if (number < 0.6) {
        return console.log("rock");
    } else if (number < 0.9) {
        return console.log("scissor");
    }
    console.log (number);
}
