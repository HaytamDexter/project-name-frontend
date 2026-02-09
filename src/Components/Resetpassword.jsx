import React, { useEffect, useState } from 'react'
import useAuthContext from './Context/AuthContext'
import { Button } from 'react-bootstrap';
import { axiosget } from '../Api/axios';
import { useParams, useSearchParams } from 'react-router-dom';


function Resetpassword() {
const {csrf}=useAuthContext();
const [email,setemail]= useState('');
const[errors,seterrors]=useState([]);
const[status,setstatus]=useState(null);
const [password,setpassword]=useState('');
const [password_confirmation,setpasswordconf]=useState('');
const [searchParams]=useSearchParams();
const{token}=useParams();
useEffect(()=>{
setemail(searchParams.get('email'))
console.log(email);


},[])


const handleSubmit=async(e)=>{
e.preventDefault();
await csrf();
seterrors([]);
setstatus(null);
try{
const response= await axiosget.post('/reset-password',{token,email,password,password_confirmation})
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

      <h1 style={{fontSize:'20px'}}> Enter your new password</h1>
        <div className='info'>
              <input type='password' name='password' id='password' placeholder='New password' value={password} onChange={(e)=>setpassword(e.target.value)}  />
              {errors.password && <div className="text-danger">{errors.password[0]}</div>}
            </div>
            <div className='info'>
              <input type='password' name='password_confirmation' id='password_confirmation' placeholder='Confirm Password' value={password_confirmation} onChange={(e)=>setpasswordconf(e.target.value)}  />
              {errors.password_confirmation && <div className="text-danger">{errors.password_confirmation[0]}</div>}
            </div>
        
         
         <Button type='submit' style={{width:'80%',marginLeft:'5%'}} variant='dark'>RESET</Button>

         

      

    </form>
    </div>
    </div>
  )
}

export default Resetpassword