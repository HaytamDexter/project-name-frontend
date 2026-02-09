import React, { useEffect, useState } from 'react'
import useAuthContext from '../../Context/AuthContext';
import { axiosget } from '../../../Api/axios';
import { Link } from 'react-router-dom';
function Collies() {
const {collies,getcollies,getlocations,locations} = useAuthContext(); 
const [reload, setReload] = useState(false);
const [editCollieId, setEditCollieId] = useState(null);
const [editedCollieData, setEditedCollieData] = useState({});
const [selectedCollieid, setSelectedCollieid] = useState(null); 
const [showCommandDetails, setShowCommandDetails] = useState(false); 
const [collieCommandes, setCollieCommandes] = useState([]); 





 useEffect(()=>{
  getcollies()
  getlocations();

 },[reload])

 const confirmDelete = (collieId) => {
  // Display a confirmation dialog
  const confirmDelete = window.confirm('Are you sure you want to delete this user?');

  // If user confirms deletion, call handleDeleteUser
  if (confirmDelete) {
      handleDelete(collieId);
      
  }
}; 

const handleDelete = async(collieId) =>{
try{
await axiosget.delete(`/collies/${collieId}`) 
 if(reload){setReload(false);
            }
            else{
                setReload(true)
            }

}
catch(e){

console.error('Error accured while deleting Commande',e)

}



} 

const handleEdit = async(collieId) => {
  setEditCollieId(collieId); 
  try {
    const response = await axiosget.get(`/collies/${collieId}`);
    setEditedCollieData(response.data); // Set the user data in the form
} catch (error) {
    console.error('Error fetching user data for editing:', error);
}
};
const handleInputChange = (e)=>{
  const {name,value}= e.target;
  setEditedCollieData({...editedCollieData,[name]:value});
  
  
  
  
  }
const  handleUpdate = async() =>{
  try {
    await axiosget.put(`/collies/${editCollieId}`, editedCollieData);
     if(reload){setReload(false);
            }
            else{
                setReload(true)
            }         
  } catch (error) {
      console.error('Error editing user:', error);
  }
  setEditCollieId(null);
 setEditedCollieData({});
  if(reload){setReload(false);
            }
            else{
                setReload(true)
            }  
}  
const  toggleCommandDetails =async(collieid)=>{
  if (!showCommandDetails || selectedCollieid !== collieid) {
    try {
      const response = await axiosget.get(`/collies/${collieid}/commandes`);
      setCollieCommandes(response.data);
      setSelectedCollieid(collieid);
      setShowCommandDetails(true);
    } catch (error) {
      console.error('Error fetching user commandes:', error);
    }
  } else {
    setShowCommandDetails(false);
  }
}


 
 
  return ( 

    <div> 
    <table id="customers">
    <tr>
      <th>id</th>
      <th>Date</th>
      <th>Date Receive</th>
      <th>Name Receiver</th>
      <th>id Receiver</th>
      <th>Tel Receiver</th>
      <th>Adresse Receiver</th>
      <th>nom Agence </th>
      <th>Adresse Agence </th>
      <th>Commandes Number </th>
      <th>Commandes</th>
      <th>Location</th>
      <th>Status</th>

      <th>Location Arrival Date </th>


      <th>Operation</th>
    </tr>
    
    {collies.map(collie => (
                    <tr key={collie.id}>
                        <td>{collie.id}</td>
                        <td>{collie.date_envoie}</td>
                        <td>{collie.date_reçu}</td>
                        <td>{collie.name_receiver}</td>  
                        <td>{collie.id_receiver}</td>
                        <td>{collie.tel_receiver}</td>
                        <td>{collie.adresse_receiver}</td>

                        <td>{collie.nom_agence}</td>
                        <td>{collie.adresse_agence}</td>
                        <td>{collie.commande.length}</td>
                        <td>{collie.commande.map((commd)=><ul key={commd.id} style={{listStyleType: 'none', padding: 0 }} >
                             <li>ID :{commd.id}  {commd.panier && <a href={commd.panier} rel="stylesheet" target="_blank"  >Cart</a>}</li>
                        </ul>)}</td>
                        
                        <td>{collie.location&&collie.location.name}</td>
                        <td>{collie.location&&collie.location.status}</td>
                        <td>{collie.location&&collie.location_arrival_date}</td>
                        <td><button onClick={()=>handleEdit(collie.id)}>Update</button>
                        <button onClick={()=>confirmDelete(collie.id)}>Delete</button>
                        <button onClick={()=>toggleCommandDetails(collie.id)}>Details</button>

                        
                        </td>
               

                    </tr>
                ))}
    
    
  </table>
  {showCommandDetails && selectedCollieid && (
        <div style={{ margin: 20, padding: 20 }} className="CommandDetails">
          <h2>Command Details for Collie ID: {selectedCollieid}</h2>
          <table id="customers">
            <thead>
              <tr>
              <th>id</th>   
              <th>user</th>
              <th>Products Numbers</th>
              <th>Cart</th>


              <th></th>

              
              </tr>
            </thead>
            <tbody>
              {collieCommandes.map(commande => (
                <tr key={commande.id}>
                  <td>{commande.id}</td> 
                  <td >{commande.user.name}</td>
                  <td >{commande.product.length}</td>
                  <td >{commande.panier&&<a rel="stylesheet" href={commande.panier} target="_blank"> Check </a> }</td>

                  <td ><button><Link to='/commandes/view' >More Details</Link></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
   {editCollieId && (
    <div style={{margin:20,padding:20 }} className='formcontainer' >
        <h2>Edit Collies </h2>
        <div >
          <label>id:</label>
          <input
            type="text"
            name="id"
            value={editedCollieData.id}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Name of the Receiver:</label>
          <input
            type="text"
            name="name_receiver"
            value={editedCollieData.name_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>CIN (Receiver):</label>
          <input
            type="text"
            name="id_receiver"
            value={editedCollieData.id_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Phone (Receiver):</label>
          <input
            type="text"
            name="tel_receiver"
            value={editedCollieData.tel_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Address</label>
          <input
            type="text"
            name="adresse_receiver"
            value={editedCollieData.adresse_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Agency:</label>
          <input
            type="text"
            name="nom_agence"
            value={editedCollieData.nom_agence}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>The Agency Address:</label>
          <input
            type="text"
            name="adresse_agence"
            value={editedCollieData.adresse_agence}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Date</label>
          <input
            type="date"
            name="date_envoie"
            value={editedCollieData.date_envoie}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Date Receive (Expected)</label>
          <input
            type="date"
            name="date_reçu"
            value={editedCollieData.date_reçu}
            onChange={handleInputChange}
          />
        </div>
        <div>
        <select
                        id="location_id"
                        name='location_id'
                        value={editedCollieData.location_id}
                        onChange={handleInputChange}
                    >
                        <option value="">Select Location</option>
                        {locations.map((location) => (
                            <option key={location.id} value={location.id}>
                                {location.name}/{location.status}
                            </option>
                        ))}
                    </select>
                    <input type='date' value={editedCollieData.location_arrival_date} name='location_arrival_date' onChange={handleInputChange}  />


        </div>
        
        <button type='submit' className='btn btn-dark' onClick={()=>handleUpdate()}>Update</button>
    </div>
)}
</div>   


  )
}

export default Collies