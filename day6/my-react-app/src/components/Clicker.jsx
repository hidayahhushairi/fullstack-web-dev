// // Handling Click Events
// function Clicker() {
//    const handleClick = () => {
//      alert("You clicked me!");
//    };
// //  handleClick tak boleh letak parenthesis/bracket(), nanti non-stop alert keluar & explode error
//    return <button onClick={handleClick}>Click Me</button>;
// }

// export default Clicker;


// Basic useEffect Syntax

import { useState, useEffect } from "react";

function Clicker() {
   const handleClick = () => {
   //   alert("You clicked me!");
   setCount( count + 1)
   };

   useEffect(() => {
   console.log("Component mounted or updated");
 });

 useEffect(() => {
   console.log("Only on first load");
 }, []);

 useEffect(() => {
   console.log("Count changed! The count is now " + count);
 }, [count]);

//  cleanup (pakai timer)
 useEffect(() => {
   const timer = setInterval(() => {
     console.log("Tick");
   }, 1000);
 
   return () => clearInterval(timer);
 }, []);

   return <button onClick={handleClick}>Click Me</button>;
}

export default Clicker;