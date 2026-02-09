import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import './adminstyles/admin.css';


const Layoutadmin = () => (
  <div className='app'>
    <Sidebar/>
    <div className="content">
    <Outlet/>
    </div>
  </div>
);

export default Layoutadmin;
