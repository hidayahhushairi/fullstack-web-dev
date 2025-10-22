// loops basically mean you keep doing something similar until a condition tells you to stop

// for(let i = 0; i < 5; i++) {
//     console.log(i);
// }

let x = 0;

// while(x < 5){
//     console.log(x);
//     // x = x + 2;
//     x += 2
// }

// do{
//     console.log(x);
//     x += 2
// }while(x < 6)

// FOR EACH LOOP
let arr = [10, 20, 30, 40, 50];

arr.forEach(function(currentValue, index, array) {
    console.log(currentValue)
    // console.log(index)
})

