// fetch("https://jsonplaceholder.typicode.com/posts/1")
//   .then(response => response.json())
//   .then(data => console.log(data));

// Web browser use asynchronous programming.
// This means when your app fetches data from a server, it continues running other code in the meantime
// So JavaScript use "promises" represent something hasnt finished yet, but  will find way to bring the data to display in the future
// fetch() function to request data from URL(making HTTP request)


// basic structure
// let promise = fetch("https://jsonplaceholder.typicode.com/users/1"); 
// promise.then(response => {
//    console.log("Response received:", response);
//  });

// Breakdown(^above code meaning):
// First .then() receives the Response object
// .json() is another async operation that returns parsed JSON
// Second .then() gets the usable data


// Process to make data in piece of paper (senang baca & takda bahasa alien)
// kena convert raw response to response json dulu (return a new promise)
// promise
//     .then(response => response.json())
//     .then(response => {
//     console.log("Response received:", response);
// });


// let promise = fetch("https://jsonplaceholder.typicode.com/users")
   
//     promise
//     .then(res => res.json())
//     .then(users => {
//      users.forEach(user => { // what you do with the piece of paper
//        console.log(`${user.name} (${user.email})`);
//      });
//    });

// akan run console log before & after dulu baru run promise (asyncrhonous) dia buat run apa yang tengah ada dulu, baru promise
let promise = fetch("https://jsonplaceholder.typicode.com/users")
console.log("Before Promise");

    promise
    .then(res => res.json())
    .then(users => {
     users.forEach(user => { // what you do with the piece of paper
       console.log(`${user.name} (${user.email})`);
     });
   });

  console.log("After Promise");


