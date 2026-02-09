import React, { useEffect } from 'react'
import useAuthContext from '../Context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom'

function Authadminlayout() {
  const{admin,getadmin}=useAuthContext()

  return (
   admin?<><Outlet/></>:<Navigate to='/login'/>
   // user && user.role==='admin'?<><Outlet/></>:<Navigate to='/login'/>
  )
}

export default Authadminlayout