// Change the heading text on button click
const btn = document.getElementById("clickTitle");
btn.addEventListener("click", () => {
    let title = document.getElementById("title")
    title.textContent = "You Clicked Me!";
    title.style.color = "red";
    title.style.fontSize = "40px";
});

// Change the paragraph color on hover
// Hide the paragraph when clicked
const para = document.getElementById("para");
    para.onmouseover = function() {
    para.style.color = "pink"
}

para.onclick = () => {
    // para.hidden = true
    para.style.opacity = 0
};
