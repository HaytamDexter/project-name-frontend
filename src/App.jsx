import 'bootstrap/dist/css/bootstrap.min.css';
import {Routes,Route} from 'react-router-dom'
import Home from "./Components/home";
import './App.css';
import Register from "./Components/Register";
import Signin from "./Components/Signin";
import Admin from "./Components/admin/admin";
import Layout from "./Components/Layout";
import Authlayout from './Components/Layouts/Authlayout';
import Guestlayout from './Components/Layouts/Guestlayout';
import Authadminlayout from './Components/Layouts/Authadminlayout';
import Dashboard from './Components/admin/Dashboard';
import Users from './Components/admin/Users';
import Products from './Components/admin/Products';
import Layoutadmin from './Components/admin/layoutadmin';
import Guestadminlayout from './Components/Layouts/Guestadminlayout';
import Collies from './Components/admin/SidebarPages/Collies';
import Locations from './Components/admin/SidebarPages/Locations';
import Commandes from './Components/admin/SidebarPages/Commandes';
import AddUser from './Components/admin/SidebarPages/adduser';
import Addproducts from './Components/admin/SidebarPages/addproducts';
import Addcommandes from './Components/admin/SidebarPages/addcommandes';
import Addcollies from './Components/admin/SidebarPages/addcollies';
import Addlocation from './Components/admin/SidebarPages/addlocation';
import HomeProducts from './Components/Products';
import HomeCommandes from './Components/Commandes';
import HomeCollies from './Components/Collies';
import Forgotpassword from './Components/Forgotpassword';
import Resetpassword from './Components/Resetpassword';


function App() {
  return (
    <>
  
  
   
      <Routes>
        <Route path="/" element={<Layout/>} >
            <Route element={<Authlayout/>}>
              <Route path="/" exact element={<Home />} />
              <Route path="/home" exact element={<Home />} />
              
              </Route>
               
        <Route element={<Guestlayout/>} >
        <Route path="/register" element={<Register />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/forgot-password" element={<Forgotpassword/>} />
        <Route path="/password-reset/:token" element={<Resetpassword/>} />


        </Route>
        </Route>

      </Routes>
  
  

 
  <Routes>


  
  <Route element={<Layoutadmin/>}>
   <Route element={<Authadminlayout/>} >
     <Route path='/admin'  element={<Dashboard/>} />
     <Route path='/dashboard'  element={<Dashboard/>} />
     
     <Route path='/users/view'  element={<Users/>}/>
     <Route path='/users/add'  element={<AddUser/>}/>

     <Route path='/products/view'  element={<Products/>}/>
     <Route path='/products/add'  element={<Addproducts/>}/>

     <Route path='/commandes/view'  element={<Commandes/>}/>
     <Route path='/commandes/add'  element={<Addcommandes/>}/>

     <Route path='/collies/view'  element={<Collies/>}/>
     <Route path='/collies/add'  element={<Addcollies/>}/>

     <Route path='/locations/view'  element={<Locations/>}/>
     <Route path='/locations/add'  element={<Addlocation/>}/>


   </Route>
 </Route>
<Route element={<Guestadminlayout/>}/>
 <Route path='/login' element={<Admin/>}/>
 <Route/>
 
  </Routes>
  








</>
  );
}

export default App;
