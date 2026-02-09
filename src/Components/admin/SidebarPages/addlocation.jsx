import React, { useState } from 'react'
import { axiosget } from '../../../Api/axios';

function Addlocation() {
  const [Errors,seterrors]=useState([]);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    status: '',
    created_at: '',
    updated_at: '',
  });

const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosget.post('/locations', formData);
      console.log(response.data); // Handle successful response
      // Reset form fields after successful submission
      setFormData({
        id: '',
    name: '',
    status: '',
    created_at: '',
    updated_at: '',
      });
    } catch (error) {
      console.error('Error adding Locations:', error); // Handle error
      if(error.response.status==422){seterrors(error.response.data.errors) }
    }
  };


  return (
    <div className='formcontainer'>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
       
        <div >
        {Errors.id && <div className="alert alert-danger">{Errors.id[0]}</div>}

          <label>Id:</label>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.name && <div className="alert alert-danger">{Errors.name[0]}</div>}

          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.status && <div className="alert alert-danger">{Errors.status[0]}</div>}

          <label>Status:</label>
          <input
            type="text"
            name="status"
            value={formData.status}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Date Create:</label>
          <input
            type="date"
            name="created_at"
            value={formData.created_at}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Date Update</label>
          <input
            type="date"
            name="updated_at"
            value={formData.updated_at}
            onChange={handleInputChange}
          />
        </div>
       
       
        <button className='btn btn-dark' type="submit">Add</button>
      </form>
    </div>
  )
}

export default Addlocation