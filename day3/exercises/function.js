const greet = () => {
    console.log("Greetings!")
}

const toCelcieus = (fahrenheit) => {
    return (fahrenheit - 32) * 5 / 9;
}

const isAdult = (Age) => {
    return age >= 18; 
}

const randomBetween = (min, max) => {
    min = Math.ceil(min);  // Ensure min is a whole number, rounded up
    max = Math.floor(max); // Ensure max is a whole number, rounded down
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomBetween(9, 55));