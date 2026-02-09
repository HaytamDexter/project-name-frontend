import React from 'react';
import Header from './header';
import { Outlet } from 'react-router-dom';


const Layout = () => (
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <Header />
    <Outlet/>
  </div>
);

export default Layout;
