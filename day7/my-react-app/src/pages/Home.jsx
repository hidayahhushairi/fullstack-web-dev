// controlled input components
// value binds the input to state ---- useState(""); kalau letak value nama, auto keluar nama even tak type lagi
// onChange updates the state when the user types
import { useState } from "react";
import Navbar from "../components/Navbar";

 
function Home() {
   const [name, setName] = useState("");
 
   return (
    <>
    <Navbar />
     <div>
       <input
         type="text"
         placeholder="Enter name"
         value={name}
         onChange={(e) => setName(e.target.value)}
       />
       <p>Hello, {name}</p>
     </div>
   </>
   );
 }

 export default Home;