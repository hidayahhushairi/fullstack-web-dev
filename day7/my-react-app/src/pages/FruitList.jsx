const fruits = ["Apple", "Banana", "Mango"];

function FruitItem({ name }) {
   return <li>{name}</li>;
 }
 function FruitList() {
   return (
     <ul>
       {fruits.map((fruit, index) => (
        //  <li key={index}>{fruit}</li>
        <FruitItem key={index} name={fruit} />
       ))}
     </ul>
   );
 }

 export default FruitList;