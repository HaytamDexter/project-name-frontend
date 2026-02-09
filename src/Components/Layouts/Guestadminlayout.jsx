import React from 'react'
import useAuthContext from '../Context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

function Guestadminlayout() {
  const {user,admin}=useAuthContext();
  return (
     !admin ? <Outlet/> :<Navigate to='/admin'/>
  )
}

export default Guestadminlayout