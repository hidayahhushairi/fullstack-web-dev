import { useState } from 'react';
 
 function LikedButton() {
   const [liked, setLiked] = useState(false)
    // useState(0) = nombor start kira dari 0, tukar 5 = start dari 5
    // create array untu letak variable & function ; count = variable, setCount = function
   return (
     <div>
       <button onClick={() => setLiked(!liked)}>{liked? "❤️ Liked" : "♡ Like"}</button>
     </div>
   );
 }

 export default LikedButton