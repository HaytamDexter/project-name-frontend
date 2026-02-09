import React, { useEffect } from 'react';
import useAuthContext from '../Context/AuthContext';

function Dashboard() {
 const {getadmin}=useAuthContext();
 
  
  return (
    <h1>dashboard</h1>
  )
}

export default Dashboard