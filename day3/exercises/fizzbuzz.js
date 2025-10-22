for(let j=1; j<=30; j++){
    if(j % 3 == 0 && i % 5 == 0){
        console.log(" FizzBuz");
    }else if(j % 3 == 0){
        console.log("Fizz");
    }else if(j % 5 == 0){
        console.log("Buzz");
    }else{
        console.log(j);
    }
}

// Fizz if the number divisible by 3
// Buzz if divisible by 5
// FizzBuzz if divisible by both 
// The number divisible by neither
