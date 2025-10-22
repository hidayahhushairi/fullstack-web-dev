// Document Object Module 

// const btn = document.getElementById("clickMe");
// btn.addEventListener("click", () => {
//   document.getElementById("title").textContent = "You clicked me!";
//  });

const btn = document.getElementById("clickMe");
btn.addEventListener("click", () => {
    let title = document.getElementById("title")
    title.textContent = "You Clicked Me!";
    title.style.color = "red";
    title.style.fontSize = "40px";
});