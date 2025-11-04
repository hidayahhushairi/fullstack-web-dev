// props = read only input in 1 state
// props boleh baca satu2, setiap name letak .props
function Welcome({firstName, lastName}) {
   return <h1>Hello, {firstName} {lastName}!</h1>;
 }

 export default Welcome