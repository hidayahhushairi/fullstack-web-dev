// a function is a reusable block of code that you can represent with a name

x = 1

function addOne(){
    x += 1
}

addOne()

console.log(x)

// Arguments

let myHeight = 163
let friendHeight = 175

function cmToFeet(height){
    return height * 0.0328
}

console.log(cmToFeet(myHeight));
console.log(cmToFeet(friendHeight));