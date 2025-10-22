let x = "5"

console.log(x == 5);

// == Check value only
//  === Check value and data

// >, < Larger than, Smaller than
// >=, <= Larger than or equal to, Smaller than or equal to

// OPERATORS

// COMPARISON OPERATOR
if(x > 5){
    console.log;("x is larger than 5");
} else{
    console.log("x is not larger than 5");
}

if(x > 700){
    console.log("x is larger than 700");
}else if(x > 400){
    console.log("x is smaller than 700 but larger than 400");
}else{
    console.log("x is smaller than 400");
}

// LOGICAL GATES
// AND (&&) OR (||) NOT (!)

age = 35;
weight = 100;

if(age < 15 && weight > 70){
    console.log("Overweight for this age")
}else{
    console.log("Not overweight")
}

let money = false;
let vip = false;

if(money || vip){
    console.log("Allowed Entry");
}else{
    console.log("Denied Entry");
}


let y = 5;
if(y != 5){
    console.log("Y is NOT equals to 5")
}else{
    console.log("Y is equals to 5")
}
