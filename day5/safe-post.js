//assignment : resilient post fetcher

// 1. Accepts a post ID
// 2. Uses async/await and try...catch
// 3. Checks res.ok and throws an error if status ≥ 40
// 4. Logs the title if successful
// 5. Shows "Post not found" or a relevant message in the DOM if it fails
// Bonus: Use a loading spinner or "Loading..." placeholder during the fetch.

document.getElementById("output").textContent = "Loading...";
 
 try {
   const res = await fetch("https://api.example.com/data");
    if (!res.ok) throw new Error(`Post not found: ${res.status}`);
   const data = await res.json();
   document.getElementById("output").textContent = data.title;
 } catch {
   document.getElementById("output").textContent = "Error";
}