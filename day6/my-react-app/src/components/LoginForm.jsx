// handling form submission
//   e.preventDefault(); prevent from reloading the page
import {useState} from 'react'
function LoginForm() {
   const [name, setName] = useState("");
   const [email, setEmail] = useState("");
 
   const handleSubmit = (e) => {
     e.preventDefault();
     alert(`Logging in as ${email}`);
   };
 
   return (
     <form onSubmit={handleSubmit}>
       <div>
        
            <input
            type="text"
            placeholder='Enter name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
        />

        <input
            type="email"
            placeholder='Enter email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
        />
        <button type="submit">Login</button>
     </div></form>
   );
 }

 export default LoginForm