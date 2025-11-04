import { useState } from 'react';
 
 function Counter() {
   const [count, setCount] = useState(0);
    // useState(0) = nombor start kira dari 0, tukar 5 = start dari 5
    // create array untu letak variable & function ; count = variable, setCount = function
   return (
     <div>
       <p>Count: {count}</p>
       <button onClick={() => setCount(count + 1)}>+</button>
       <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
     </div>
   );
 }

 export default Counter