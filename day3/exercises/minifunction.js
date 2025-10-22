function sayHello(){
    console.log("Hello!");
}

function square(num){
    return num * num;
}

console.log(square(3))

// Arrow function boleh define pakai const / let 
// arrow function = function expression
const isEven = (n) => {
    return n % 2 == 0;
}

let isOdd = (n) =>{
    return n % 2 == 1 ;
}

console.log(isEven(5));
console.log(isOdd(7));