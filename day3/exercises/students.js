// Define an array students containing 3 objects, each with:

// name (string)

// age (number)

// isEnrolled (boolean)

// Log all student names
// Log only those who are enrolled
// Add a new student using .push()
// Remove one student using .pop()

let students = [
    {
        name: "Hidayah",
        age: 20,
        isEnrolled: true
    },

    {
        name: "Nuha",
        age: 17,
        isEnrolled: true
    },

    {
        name: "Imran",
        age: 16,
        isEnrolled: false
    }

]

// students.forEach(function(student){
//     console.log(student.name);
//     }
// )

// arrow function
students.forEach((student) => {
    if(student.isEnrolled){
        console.log(student.name);
    }
})

// push add to end
// pop remove from end
// shift remove from start
// unshift add to start

students.push({
    name: "Rohan",
    age: 18,
    isEnrolled: true
})

console.log(students);

students.pop();