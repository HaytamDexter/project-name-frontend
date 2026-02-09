import React, { useState } from 'react';
import axios from 'axios';
import { axiosget } from '../../../Api/axios';
import '../adminstyles/addform.css';

const AddUser = () => {
const[Errors,seterrors]=useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
    adresse: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosget.post('/register', formData);
      console.log(response.data); // Handle successful response
      // Reset form fields after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        adresse: ''
      });
    } catch (error) {
      console.error('Error adding user:', error); 
      // Handle error
      if(error.response.status==422){
        seterrors(error.response.data.errors)
      }
    }
  };

  return (
    <div className='formcontainer'>
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
       
        <div >
        {Errors.name && <div className="alert alert-danger">{Errors.name[0]}</div>}
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </div>
        {Errors.email && <div className="alert alert-danger">{Errors.email[0]}</div>}

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.password && <div className="alert alert-danger">{Errors.password[0]}</div>}

          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.password_confirmation && <div className="alert alert-danger">{Errors.password_confirmation[0]}</div>}

          <label>Password Confirmation:</label>
          <input
            type="password"
            name="password_confirmation"
            value={formData.password_confirmation}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.phone && <div className="alert alert-danger">{Errors.phone[0]}</div>}

          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Address:</label>
          <input
            type="text"
            name="adresse"
            value={formData.adresse}
            onChange={handleInputChange}
          />
        </div>
        <button className='btn btn-dark  ' type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddUser;
