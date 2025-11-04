// controlled input components
// value binds the input to state ---- useState(""); kalau letak value nama, auto keluar nama even tak type lagi
// onChange updates the state when the user types
import { useState } from "react";
 
function NameForm() {
   const [name, setName] = useState("");
 
   return (
     <div>
       <input
         type="text"
         placeholder="Enter name"
         value={name}
         onChange={(e) => setName(e.target.value)}
       />
       <p>Hello, {name}</p>
     </div>
   );
 }

 export default NameForm