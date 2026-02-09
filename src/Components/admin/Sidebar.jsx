import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { IoMdArrowDropright } from "react-icons/io";
import './adminstyles/Sidebar.css';
import useAuthContext from '../Context/AuthContext';

const Sidebar = () => {
  const [showUsersDropdown, setShowUsersDropdown] = useState(false);
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);
  const [showCommandesDropdown, setShowCommandesDropdown] = useState(false);
  const [showColliesDropdown, setShowColliesDropdown] = useState(false);
  const [showLocationsDropdown, setShowLocationsDropdown] = useState(false);
  const {admin}=useAuthContext();


  const toggleDropdown = (dropdown) => {
    switch (dropdown) {
      case 'users':
        setShowUsersDropdown(!showUsersDropdown);
        break;
      case 'products':
        setShowProductsDropdown(!showProductsDropdown);
        break;
      case 'commandes':
        setShowCommandesDropdown(!showCommandesDropdown);
        break;
      case 'collies':
        setShowColliesDropdown(!showColliesDropdown);
        break;
      case 'locations':
        setShowLocationsDropdown(!showLocationsDropdown);
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-dark text-white p-3" style={{ width: '250px', height: '100vh' }}>
      <h1 className="text-center">{admin &&<span>{admin.admin.name}</span> } Dashboard</h1>
      <ul className="nav flex-column">
        <li className="nav-item">
        <NavLink className="nav-link text-white" to='/dashboard'>
    
    Dashboard
</NavLink>
        </li>
        <li className="nav-item">
          <div className="nav-link text-white d-flex justify-content-between align-items-center" onClick={() => toggleDropdown('users')}>
            <span>Users</span>
            <span ><IoMdArrowDropright className={showUsersDropdown ?'rotate-icon':''} /></span>
          </div>
          {showUsersDropdown && (
            <ul className="nav flex-column pl-3 mt-2" style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '0.25rem' ,textAlign:'center'}}>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/users/add'>Add User</NavLink>
              </li>
              <hr style={{color:'black',margin:'0px'}}/>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/users/view'>View Users</NavLink>
              </li>
            </ul>
          )}
        </li>
        <li className="nav-item">
          <div className="nav-link text-white d-flex justify-content-between align-items-center" onClick={() => toggleDropdown('products')}>
            <span>Products</span>
            <span ><IoMdArrowDropright className={showProductsDropdown ?'rotate-icon':''} /></span>
          </div>
          {showProductsDropdown && (
            <ul className="nav flex-column pl-3 mt-2" style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '0.25rem',textAlign:'center'}}>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/products/add'>Add Products</NavLink>
              </li>
              <hr style={{color:'black',margin:'0px'}}/>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/products/view'>View Productss</NavLink>
              </li>
            </ul>
          )}
        </li>
        <li className="nav-item">
          <div className="nav-link text-white d-flex justify-content-between align-items-center" onClick={() => toggleDropdown('commandes')}>
            <span>Commandes</span>
            <span ><IoMdArrowDropright className={showCommandesDropdown ?'rotate-icon':''} /></span>
          </div>
          {showCommandesDropdown && (
            <ul className="nav flex-column pl-3 mt-2" style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '0.25rem' }}>
               <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/commandes/add'>Add Commandes</NavLink>
              </li>
              <hr style={{color:'black',margin:'0px'}}/>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/commandes/view'>View Commandes</NavLink>
              </li>
            </ul>
          )}
        </li>
        <li className="nav-item">
          <div className="nav-link text-white d-flex justify-content-between align-items-center" onClick={() => toggleDropdown('collies')}>
            <span>Collies</span>
            <span ><IoMdArrowDropright className={showColliesDropdown ?'rotate-icon':''} /></span>
          </div>
          {showColliesDropdown && (
            <ul className="nav flex-column pl-3 mt-2" style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '0.25rem' }}>
               <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/collies/add'>Add Collies</NavLink>
              </li>
              <hr style={{color:'black',margin:'0px'}}/>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/collies/view'>View Collies</NavLink>
              </li>
            </ul>
          )}
        </li>
        <li className="nav-item">
          <div className="nav-link text-white d-flex justify-content-between align-items-center" onClick={() => toggleDropdown('locations')}>
            <span>Locations</span>
            <span ><IoMdArrowDropright className={showLocationsDropdown ?'rotate-icon':''} /></span>
          </div>
          {showLocationsDropdown && (
            <ul className="nav flex-column pl-3 mt-2" style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '0.25rem' }}>
               <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/locations/add'>Add Locations</NavLink>
              </li>
              <hr style={{color:'black',margin:'0px'}}/>
              <li className="nav-item">
                <NavLink className="nav-link text-dark" to='/locations/view'>View Locationss</NavLink>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
