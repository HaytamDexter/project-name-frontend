import React, { useEffect, useState } from 'react'
import './adminstyles/users.css'
import './adminstyles/addform.css'
import useAuthContext from '../Context/AuthContext'
import { axiosget } from '../../Api/axios';
import { Link } from 'react-router-dom';
function Users() {
  const {users,getusers,handleEditUser,handleDeleteUser}=useAuthContext();
  const [reload, setReload] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [editedUserData, setEditedUserData] = useState({});
  const [showCommandDetails, setShowCommandDetails] = useState(false); // Step 1: State to manage command details visibility
  const [selectedUserId, setSelectedUserId] = useState(null); // Step 1: State to store the selected user ID
  const [userCommandes, setUserCommandes] = useState([]); // State to store commandes for the selected user

  const confirmDeleteUser = (userId) => {
    // Display a confirmation dialog
    const confirmDelete = window.confirm('Are you sure you want to delete this user?');

    // If user confirms deletion, call handleDeleteUser
    if (confirmDelete) {
        handleDeleteUser(userId);
        setReload(true);
    }
};
const handleEdit = async(userId) => {
  setEditUserId(userId); 
  try {
    const response = await axiosget.get(`/client/${userId}`);
    setEditedUserData(response.data); // Set the user data in the form
} catch (error) {
    console.error('Error fetching user data for editing:', error);
}
};

// Function to update the user data
const handleUpdate = () => {
  handleEditUser(editUserId, editedUserData,setReload); // Call the handleEditUser function with the user ID and updated data
  setEditUserId(null); // Clear the edit state
  setEditedUserData({}); // Clear the edited data
  
};



useEffect(() => {
  getusers();
}, [reload]);
  
const toggleCommandDetails = async(userId) => {
  
  if (!showCommandDetails || selectedUserId !== userId) {
    try {
      const response = await axiosget.get(`/client/${userId}/commandes`);
      setUserCommandes(response.data);
      setSelectedUserId(userId);
      setShowCommandDetails(true);
    } catch (error) {
      console.error('Error fetching user commandes:', error);
    }
  } else {
    setShowCommandDetails(false);
  }
};


  
  return (
    <div>
    <table id="customers">
      <thead>
    <tr>
      <th>Id</th>
      <th>Name</th>
      <th>Email</th>
      <th>Phone</th>
      <th>created_at</th>
      <th>updated_at</th>
      <th>Commandes</th>
      <th>Adresse</th>

      <th>Operation</th>

    </tr>
    </thead>
    <tbody>
    {users.map(user => (
                    <tr key={user.id}>

                        <td>{user.id}</td>
                        <td>{user.name}</td>  
                        <td>{user.email}</td>  
                        <td>{user.phone}</td>
                        <td>{Date(user.created_at)}</td>
                        <td>{Date(user.updated_at)}</td>
                        <td>{user.commande.length}</td>
                        <td>{user.adresse}</td>
                        <td>
                            <button className="delete-button" onClick={() => confirmDeleteUser(user.id)}>Delete</button>
                            <button className="edit-button" onClick={() =>handleEdit(user.id)}>Edit</button>
                            <button className="detail-button" onClick={() => toggleCommandDetails(user.id)}>Details</button>
                        </td>

                        
                    </tr>
                ))}
                </tbody>
  </table>
  {showCommandDetails && selectedUserId && (
        <div style={{ margin: 20, padding: 20 }} className="CommandDetails">
          <h2>Command Details for User ID: {selectedUserId}</h2>
          <table id="customers">
            <thead>
              <tr>
              <th>id</th>
              <th>collie</th>
              <th>user</th>
              <th>Products Numbers</th>
              <th></th>

              
              </tr>
            </thead>
            <tbody>
              {userCommandes.map(commande => (
                <tr key={commande.id}>
                  <td>{commande.id}</td> 
                  <td >{commande.collie.id}</td>
                  <td >{commande.user.name}</td>
                  <td >{commande.product.length}</td>
                  <td ><button><Link to='/commandes/view' >More Details</Link></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
  {editUserId && (
                <div style={{margin:20,padding:20 }} className='formcontainer' >
                    <h2>Edit User</h2>
                    <input type="text" value={editedUserData.name} onChange={e => setEditedUserData({ ...editedUserData, name: e.target.value })} /> 
                    <input type="text" value={editedUserData.email} onChange={e => setEditedUserData({ ...editedUserData, email: e.target.value })} />
                    <input type="text" value={editedUserData.phone} onChange={e => setEditedUserData({ ...editedUserData, phone: e.target.value })} placeholder="Phone" />
                    <input type="text" value={editedUserData.adresse} onChange={e => setEditedUserData({ ...editedUserData, adresse: e.target.value })} />
                      
                    <button type='submit' className='btn btn-dark' onClick={()=>handleUpdate()}>Update</button>
                </div>
            )}
  
  
  </div>
 
  


  
  )
}

export default Users