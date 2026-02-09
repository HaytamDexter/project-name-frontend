import React, { useEffect, useState } from 'react'
import useAuthContext from '../../Context/AuthContext'
import { axiosget } from '../../../Api/axios';

function Locations() {
const {locations,getlocations}=useAuthContext();
const [reload, setReload] = useState(false);
const [editedLocationData, setEditedLocationData] = useState({});
const [editLocationId, setEditLocationId] = useState(null);
const [toggleedit, setToggleEdit] = useState(false);




useEffect(()=>{
  getlocations();
},[reload])
const confirmDeletelocation = (locationId) => {
  const confirmDelete = window.confirm('Are you sure you want to delete this product?');
  if (confirmDelete) {
    handleDeleteLocation(locationId);
    setReload(true);
  }
};
const handleDeleteLocation = async (locationId) => {
  try {
      // Add logic to delete user by userId
      // Example:
       await axiosget.delete(`/locations/${locationId}`);
       getlocations();
  } catch (error) {
      console.error('Error deleting product:', error);
  }
}; 
const handleEdit = async (locationId) => {
  setToggleEdit(true);
  setEditLocationId(locationId); 
  try {
    const response = await axiosget.get(`/locations/${locationId}`);
    setEditedLocationData(response.data);
  } catch (error) {
    console.error('Error fetching product data for editing:', error);
  }
};
const handleUpdate = async() => {
  try {
    await axiosget.put(`/locations/${editLocationId}`, editedLocationData);
    setReload(true);         
  } catch (error) {
      console.error('Error editing Location:', error);
  }
  setEditLocationId(null);
  setEditedLocationData({});
  setToggleEdit(false);
};



  return (
    <div>
    <table id="customers">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>status</th>
            <th>Date create</th>
            <th>Date update</th>
            <th>Operation</th>
          </tr>
        </thead>
        <tbody>
          {locations.map(location => (
            <tr key={location.id}>
              <td>{location.id}</td>
              <td>{location.name}</td>
              <td>{location.status}</td>
              <td>{location.created_at.substring(0, 10)}</td>
              <td>{location.updated_at.substring(0, 10)}</td>
              <td>
                <button className="delete-button" onClick={() => confirmDeletelocation(location.id)}>Delete</button>
                <button className="edit-button" onClick={() => handleEdit(location.id)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {editLocationId || toggleedit ? (
        <div style={{ margin: 20, padding: 20 }} className='formcontainer'>
          <h2>Edit Product</h2>
          <input type="text" value={editedLocationData.id} onChange={e => setEditedLocationData({ ...editedLocationData, id: e.target.value })} />
          <input type="text" value={editedLocationData.name} onChange={e => setEditedLocationData({ ...editedLocationData, name: e.target.value })} />
          <input type="text" value={editedLocationData.status} onChange={e => setEditedLocationData({ ...editedLocationData, status: e.target.value })}  />
          
          <input type="date"  value={editedLocationData.created_at ? editedLocationData.created_at.substring(0, 10) : ''} onChange={e => setEditedLocationData({ ...editedLocationData, created_at: e.target.value })}  />
          <input type="date" value={editedLocationData.updated_at ? editedLocationData.updated_at.substring(0, 10) : ''} onChange={e => setEditedLocationData({ ...editedLocationData, updated_at: e.target.value })}  />

          

           <button type='submit' className='btn btn-dark' onClick={handleUpdate}>Update</button>
          
         
        </div>
      ) : null}
      </div>
  )
}

export default Locations