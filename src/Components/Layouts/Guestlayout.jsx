import React from 'react'
import useAuthContext from '../Context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

function Guestlayout() {
  const {user}=useAuthContext();
  return (
     !user ? <Outlet/> :<Navigate to='/home'/>
  )
}

export default Guestlayout