import React, { useState } from 'react'
import useAuthContext from './Context/AuthContext'
import { Button } from 'react-bootstrap';
import { axiosget } from '../Api/axios';

function Forgotpassword() {
const {csrf}=useAuthContext();
const [email,setemail]= useState('');
const[errors,seterrors]=useState([]);
const[status,setstatus]=useState(null);


const handleSubmit=async(e)=>{
e.preventDefault();
await csrf();
seterrors([]);
setstatus(null);
try{
const response= await axiosget.post('/forgot-password',{email})
setstatus(response.data.status)
}
catch(e){
if(e.response.status==422){

  seterrors(e.response.data.errors)

}
}

}

  return (
    <div className='container'>
    <div className='register-app-reset'> 
    <form   onSubmit={handleSubmit} className='form-reset'>
   
    {status && <div className="alert alert-success">{status}</div>}

      <h1 style={{fontSize:'20px'}}> Fill in your email adress</h1>
      
      <div className='info' style={{marginLeft:'5%'}}>
     
        <input  type='text' name='loginname' id='email' placeholder='Email' value={email} onChange={(e)=>setemail(e.target.value)}/>  <br/>
        {errors.email && <div className="text-danger">{errors.email[0]}</div>}
        
        </div>
        
        
         
         <Button type='submit' style={{width:'80%',marginLeft:'5%'}} variant='dark'>SEND</Button>

         

      

    </form>
    </div>
    </div>
  )
}

export default Forgotpassword