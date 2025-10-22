const billInput = document.getElementById("billInput");
const tipInput = document.getElementById("tipInput");
const result = document.getElementById("result");
const button = document.getElementById("calculateBtn");
 
button.addEventListener("click", function () {
   const bill = parseFloat(billInput.value);
   const tipPercent = parseFloat(tipInput.value);
 
   if (isNaN(bill) || isNaN(tipPercent)) {
     result.textContent = "Please enter valid numbers.";
     return;
   }
 
   const tip = bill * (tipPercent / 100);
   const total = bill + tip;
 
   result.textContent = `Tip: RM${tip.toFixed(2)} | Total: RM${total.toFixed(2)}`;
 });

//  Bonus Challenges
// Disable the button until both inputs have values

// Allow users to choose the tip using a dropdown (e.g., 5%, 10%, 15%)

// Automatically update total as the user types (using the input event)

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
