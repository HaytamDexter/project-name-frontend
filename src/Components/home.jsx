import { CiTextAlignCenter } from "react-icons/ci";
import HomeCollies from "./Collies";
import HomeCommandes from "./Commandes";
import useAuthContext from "./Context/AuthContext";
import Footer from "./Footer";
import Testimonials from "./Testimonials";
import Welcome from "./Products";



export default function Home(){
const {user}=useAuthContext();



    return (
    <div id="home" style={{textAlign:'center'}}>
        {/*user && <div>
    <h1> id: {user?.id} </h1>
    <h1> Name: {user?.name} </h1>
    <h1> email: {user?.email} </h1>
    <h1> phone: {user?.phone} </h1>
    </div>
    */}
        
        <Welcome/>
        <Testimonials/>
        <HomeCommandes/>
        <HomeCollies/>
        <Footer/>

        
        
        
        
        
        

   </div>




    );}