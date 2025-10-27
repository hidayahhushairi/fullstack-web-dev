// When and Why Errors Happen
// Common causes of fetch-related errors:
// 1. Incorrect URL (e.g., typo)
// 2. No internet connection
// 3. Server is down or rate-limited
// 4. API returns a status code like 404 Not Found or 500 Server Error


// .ok to check response status
// const res = await fetch("https://api.example.com/data");
//  if (!res.ok) {
//    throw new Error(`HTTP error! Status: ${res.status}`);
// }


// Full Error Handling Pattern
// async function fetchPost(id) {
//    try {
//      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
//      if (!res.ok) throw new Error(`Post not found. Status: ${res.status}`);
     
//      const data = await res.json();
//      console.log(data.title);
//    } catch (err) {
//      console.error("Error:", err.message);
//      alert("Oops! Something went wrong while loading the post.");
//    }
// }

// Graceful Degradation and Fallbacks (alternatives)
// - Show a friendly message to users
// - Load local placeholder data
// - Retry the request (advanced)
// let data;
//  try {
//    const res = await fetch("https://api.example.com/data");
//    data = await res.json();
//  } catch (err) {
//    console.warn("Using fallback data due to error.");
//    data = { title: "Offline Mode", message: "Content not available" };
// }


// Use Loading & Error States in the DOM
// Improve user experience and makes your app feel more professional
document.getElementById("output").textContent = "Loading...";
 
 try {
   const res = await fetch("...");
   const data = await res.json();
   document.getElementById("output").textContent = data.title;
 } catch {
   document.getElementById("output").textContent = "Error loading data.";
}