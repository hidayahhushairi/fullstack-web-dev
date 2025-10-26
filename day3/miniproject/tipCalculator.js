const billInput = document.getElementById("billInput");
const tipInput = document.getElementById("tipInput");
const result = document.getElementById("result");
const button = document.getElementById("calculateBtn");
 
// button.addEventListener("click", function () {
//    const bill = parseFloat(billInput.value);
//    const tipPercent = parseFloat(tipInput.value);
 
// Challenge 2 : Automatically update total as the user types (using the input event)
// Asing kan button click function untuk tukar jadi actual function 
button.addEventListener("click", function() {
    calculate();
});

let calculate = () => {
    const bill = parseFloat(billInput.value);
    const tipPercent = parseFloat(tipInput.value);

   if (isNaN(bill) || isNaN(tipPercent)) {
     result.textContent = "Please enter valid numbers.";
     return;
   }
 
   const tip = bill * (tipPercent / 100);
   const total = bill + tip;
 
   result.textContent = `Tip: RM${tip.toFixed(2)} | Total: RM${total.toFixed(2)}`;
 }

// Challenge 1 : Disable the button until both inputs have values
billInput.oninput = () => {
    if(billInput.value != "" && tipInput.value != ""){
        button.disabled = false
        calculate();
    }else {
        button.disabled = true
    }
}

tipInput.onchange = () => {
    if(billInput.value != "" && tipInput.value != ""){
        button.disabled = false
        calculate();
    }else {
        button.disabled = true
    }
}

