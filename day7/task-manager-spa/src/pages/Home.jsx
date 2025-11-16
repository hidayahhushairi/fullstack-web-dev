// controlled input components
// value binds the input to state ---- useState(""); kalau letak value nama, auto keluar nama even tak type lagi
// onChange updates the state when the user types
import { useState } from "react";
import Navbar from "../components/Navbar";

 
function Home() {
   return (
    <>
      <Navbar />
      <h1>Welcome to the Task Manager App</h1>
   </>
   );
 }

 export default Home;