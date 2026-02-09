import { createContext,useContext,useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosget } from "../../Api/axios";
import axios from "axios";
const AuthContext = createContext ({});

export const Authprovider = ({children})=>{
const [userCommandes,setUserCommandes]=useState([]);
const [user,setUser]=useState(null);
const[errors,seterrors]=useState([]);
const[adminerrors,setaderrors]=useState(null);
const[collies,setCollies]=useState([]);
const[commandes,setcommandes]=useState([]);
const[products,setproducts]=useState([]);
const[locations,setlocations]=useState([]);

const[users,setusers]=useState([]);
const [admin,setadmin]=useState(null);
const navigate=useNavigate()
const csrf =()=> axios.get("http://localhost:8000/sanctum/csrf-cookie");
const getUser=async()=>{
const {data} = await axiosget.get('/user');
setUser(data);
}
const getadmin = async()=>{
  const {data} = await axiosget.get('/admin/details');
  setadmin(data);

}
const login = async({...data})=>{
await csrf();
try{
    await axiosget.post('/login',data); 
    await getUser();
    navigate('/');  
  }
catch(e){
if(e.response.status==422){
  seterrors(e.response.data.errors)
}}
}
const register= async({...data})=>{
await csrf();
try{
    await axiosget.post('/register',data);
    await getUser();
    navigate('/')
  
  }
  catch(e){
    if(e.response.status==422){
      seterrors(e.response.data.errors)
    }



  }

}
const logout = ()=>{

axiosget.post('/logout').then(()=>{setUser(null);});



};
useEffect(()=>{
  if(!user){
      getUser();
  }

},
[])

useEffect(()=>{
  if(!admin){
      getadmin();
  }

},
[])

const loginadmin = async({...data})=>{
  await csrf();
  try{
    await axiosget.post('/admin/login',data); 
    await getadmin()    
      navigate('/admin');
  }
  
catch(e){
if(e.response.status==401){
  setaderrors('Only Admin Authorized here');
}

 /* try{
      await axiosget.post('/login',data); 
      await getUser();
      setrole(user.role)
      if (!role === 'admin') {
        
        seterrors({...errors,admin: ['Only Admin Can Access'] });
    } else {
        
        navigate('/admin');
    }
    }
  catch(e){
  if(e.response.status==422){
    seterrors(e.response.data.errors)
  }*/

}
  }
  const getcollies=()=>{
    
      axiosget.get('/collies')
            .then(response => {
                setCollies(response.data);
            })
            .catch(error => {
                console.error('Error fetching collies:', error);
            });
   
  } 
  const getcommandes=()=>{
    axiosget.get('/commandes')
            .then(response => {
                setcommandes(response.data);
            })
            .catch(error => {
                console.error('Error fetching commandes:', error);
            });
     
  } 
  const getproducts=()=>{
   
      axiosget.get('/products')
            .then(response => {
                setproducts(response.data);
            })
            .catch(error => {
                console.error('Error fetching products:', error);
            });
    
  } 
  const getlocations=()=>{
   
    axiosget.get('/locations')
          .then(response => {
              setlocations(response.data);
          })
          .catch(error => {
              console.error('Error fetching products:', error);
          });
  
} 

  const getusers = () => {
    axiosget.get('/client')
        .then(response => {
            setusers(response.data);
        })
        .catch(error => {
            console.error('Error fetching clients:', error);
        });
};
  const handleDeleteUser = async (user) => {
    try {
        // Add logic to delete user by userId
        // Example:
         await axiosget.delete(`/client/${user}`);
         getusers();
    } catch (error) {
        console.error('Error deleting user:', error);
    }
}; 
const handleDeleteProduct = async (product) => {
  try {
      // Add logic to delete user by userId
      // Example:
       await axiosget.delete(`/products/${product}`);
       getproducts();
  } catch (error) {
      console.error('Error deleting product:', error);
  }
}; 
const handleEditProduct =async(productId,updatedProductData,setReload) => {
  try {
    console.log(productId);
    const response = await axiosget.put(`/products/${productId}`, updatedProductData);
        
    // Check if the request was successful
    if (response.status === 200) {
        // Optionally, you can do something after successful update
        console.log('Product updated successfully:', response.data);
        setReload(true); 
    } else {
        // Handle any other status codes or errors
        console.error('Error updating user:', response.statusText);
    }
     
      
  } catch (error) {
      console.error('Error editing user:', error);
  }
};

const handleEditUser = async (userId,updatedUserData,setReload) => {
  try {
    const response = await axiosget.put(`/client/${userId}`, updatedUserData);
        
    // Check if the request was successful
    if (response.status === 200) {
        // Optionally, you can do something after successful update
        console.log('User updated successfully:', response.data);
        setReload(true); 
    } else {
        // Handle any other status codes or errors
        console.error('Error updating user:', response.statusText);
    }
     
      
  } catch (error) {
      console.error('Error editing user:', error);
  }
};
const getcommandesByuser = async(userId) => {
   
  try {
      const response = await axiosget.get(`/client/${userId}/commandes`);
      setUserCommandes(response.data); // Set the user data in the form
} catch (error) {
    console.error('Error fetching Commande User data', error);
}
};
return (<AuthContext.Provider value={{user,errors,getUser,login,register,logout,loginadmin,collies,getcollies,getcommandes,getproducts,getusers,users,commandes,products,getadmin,admin,adminerrors,handleEditUser,handleDeleteUser
,handleDeleteProduct,handleEditProduct,getcommandesByuser,userCommandes,getlocations,locations,csrf
}}>

  {children}

</AuthContext.Provider>)

}
export default function useAuthContext(){

return useContext(AuthContext);

}
