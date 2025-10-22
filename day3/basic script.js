// BASIC
var x = 10;
let y = 20;

console.log(x + y);

console.log("1" + "2");

let myName = "Hidayah";

// myName = "Nana";
console.log(" My name is " + myName);

console.log(x * x);

let r = (x * x);
console.log(x + " times " + x + " = " + r);


// DATA TYPES

// PRIMITIVE DATA TYPES
// Integer (2 billion PromiseRejectionEvent, 2 billion negative)
// Decimal (float, double)
// Boolen (0,1)
// String (Basically words enclosed in "" quotation marks)

let distance = 5.5;
let goThere = true;

console.log(distance);
console.log(goThere);

console.log(typeof (goThere));

// NON-PRIMITIVE DATA TYPES
// Objects (Represented by {})
// Array (Represented by [])


// Array
let students = ["Celine", "Gina", "Angie"];
console.log(students);

console.log(students[2]);

// Object
let myDetails = {
    "name" : "Hidayah",
    "age" : "30",
    "city" : "Melaka",
    "student" : students
}
console.log(myDetails["city"]);
console.log(myDetails.age); 

console.log(myDetails.student[0]);

// object in Array (array of objects)
let details =
[

        {
        "name" : "Hidayah",
        "age" : "30",
        "city" : "Melaka",
        },
        {
        "name" : "Hidayah",
        "age" : "30",
        "city" : "Melaka",
        },
        {
        "name" : "Hidayah",
        "age" : "30",
        "city" : "Melaka",
        }
]
console.log(details[1].city);


