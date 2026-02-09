import React from 'react'
import useAuthContext from '../Context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';
import Header from '../header';

function Authlayout() {
  const {user}=useAuthContext();
  return (
     user ? <><Outlet/></>:<Navigate to='/signin'/>
  )
}

export default Authlayout