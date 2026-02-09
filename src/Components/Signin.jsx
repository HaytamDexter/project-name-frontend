import React, { useState } from 'react';
import '../Styles/signin.css';
import { Button } from 'react-bootstrap';
import {axiosget} from '../Api/axios';
import useAuthContext from './Context/AuthContext';
import { Link } from 'react-router-dom';




function Signin() {
const [email,setemail]= useState('');
const [password,setpassword]= useState('');
const{login,errors} = useAuthContext();



const handleLogin = async(e)=>{
  e.preventDefault();
  login({loginname:email,password});
}


  return (
    <div className='container'>
    <div className='register-app'> 
    <form   onSubmit={handleLogin} >
   
    
      <h1> Sign In</h1>
      <div className='formulaire'>
      <div className='info'>
     
        <input type='text' name='loginname' id='email' placeholder='Email or phone' value={email} onChange={(e)=>setemail(e.target.value)}/>  <br/>
        {errors.loginname && <div className="text-danger">{errors.loginname[0]}</div>}
        </div><br/>
        <div className='info'>
        
        <input type='password' name='password' id='password' placeholder='Password' value={password} onChange={(e)=>setpassword(e.target.value)} />
        {errors.password && <div className="text-danger">{errors.password[0]}</div>}
        </div> <br/>
        <div className='box-info'>
         <input type='checkbox' name='remember' id='remember'/> <label htmlFor='remember' >Remember Me</label>
        </div>
         <br/>
        <Button type='submit' style={{width:200,marginLeft:'10%'}} variant='dark' >Sign In</Button>

         
        </div>

        
        <p className="forgot-password text-right">
          Forgot <Link to="/forgot-password">password?</Link>
        </p>
        

    </form>
    </div>
    </div>
  )
}

export default Signin