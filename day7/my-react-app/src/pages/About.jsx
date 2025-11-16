// ...existing code...
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";  

function About() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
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

  // cleanup (pakai timer)
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Tick");
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <> 
      <Navbar />
      <button onClick={handleClick}>Click Me</button>
    </>
  );
}

export default About;
// ...existing code...