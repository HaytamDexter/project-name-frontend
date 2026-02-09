import React, { useState } from 'react';
import { Button } from 'react-bootstrap'; // Import Button from react-bootstrap
import '../Styles/Register.css';
import useAuthContext from './Context/AuthContext';

function Register() {
const [name,setname]=useState('');
const [phone,setphone]=useState('');
const [email,setemail]=useState('');
const [password,setpassword]=useState('');
const [password_confirmation,setpasswordconf]=useState('');
const {register,errors}=useAuthContext();
const handlregister = async(e)=>{
e.preventDefault();
register({name,phone,email,password,password_confirmation})
}
  return (
    <div className='container'>
      <div className='register-app'> 
        <form action='/registred' onSubmit={handlregister} >
          <h1>Sign Up</h1>
          <div className='formulaire'>
            <div className='info'>
              
              <input type='text' name='name' id='nom' placeholder='FullName' value={name} onChange={(e)=>setname(e.target.value)} />
              {errors.name && <div className="text-danger">{errors.name[0]}</div>}
            </div><br/>
            <div className='info'>
             
  
              <input type='tel' name='phone' id='phone' placeholder='Phone'  value={phone} onChange={(e)=>setphone(e.target.value)} />
              {errors.phone && <div className="text-danger">{errors.phone[0]}</div>}
            </div><br/>
            <div className='info'>
              <input type='email' name='email' id='email' placeholder='Email' value={email} onChange={(e)=>setemail(e.target.value)}  />
              {errors.email && <div className="text-danger">{errors.email[0]}</div>}
            </div><br/>

            <div className='info'>
              <input type='password' name='password' id='password' placeholder='Password' value={password} onChange={(e)=>setpassword(e.target.value)}  />
              {errors.password && <div className="text-danger">{errors.password[0]}</div>}
            </div><br/>
            <div className='info'>
              <input type='password' name='password_confirmation' id='password_confirmation' placeholder='Confirm Password' value={password_confirmation} onChange={(e)=>setpasswordconf(e.target.value)}  />
              {errors.password_confirmation && <div className="text-danger">{errors.password_confirmation[0]}</div>}
            </div><br/>
          </div>

          <Button type='submit' style={{width: 200,marginLeft:'10%'}} variant='dark'>Sign Up</Button>
          <p className="forgot-password text-right">
            Already registered <a href="/signin">sign in?</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
