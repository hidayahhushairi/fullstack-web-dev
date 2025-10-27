// Parse the response as JSON
let promise = fetch("https://jsonplaceholder.typicode.com/posts/3");

// Log the post’s title and body
// Bonus: Try fetching /posts/2, /posts/3, etc. — explore dynamic endpoints!
console.log("Before promise");
promise
    .then(response => response.json()) // Process to make data in piece of paper (senang baca & takda bahasa alien)
    .then(post => {
    console.log(post.title)
    console.log(post.body)
});

console.log("After promise");