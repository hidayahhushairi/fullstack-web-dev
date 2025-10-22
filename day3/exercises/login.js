let username = "admin";

let isLoggedIn = true; 

// if(isLoggedIn)
//      if(username == "admin"){
//     console.log("Welcome back, Admin!");
// }
// else if(username != "admin"){
//     console.log("Welcome, user");
// }
// else{
//     console.log("Please log in");
// }



// ternary operator
// ConditionRule + if else + case true or false
// let message = isLoggedIn ? (true) : (false)"
// let message = isLoggedIn ? (true) : "Please log in"
// let message = isLoggedIn ? username == "admin" ? (true) : (false) : "Please log in"
// let message = isLoggedIn ? username == "admin" ? "Welcome back, Admin!" : (false) : " Please login"
// let message = isLoggedIn ? username ==  "admin" ? "Welcome back, Admin!" : "Welcome, user" : " Please login"

let message = isLoggedIn ? username ==  "admin" ? "Welcome back, Admin!" : "Welcome, user" : " Please login";
console.log(message);   