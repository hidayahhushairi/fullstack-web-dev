import { useParams } from "react-router-dom";
 
 function Profile() {
   const { username } = useParams();
   return <p>Hello, {username}!</p>;
 }

 export default Profile;