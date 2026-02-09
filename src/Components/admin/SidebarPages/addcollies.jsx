import React, { useEffect, useState } from 'react'
import { axiosget } from '../../../Api/axios';
import useAuthContext from '../../Context/AuthContext';

function Addcollies() {

const[Errors,seterrors]=useState([]);

const  {getlocations,locations}=useAuthContext();
const [formData,setFormData]=useState({
  id:'',
  name_receiver:'',
  id_receiver:'',
  tel_receiver:'',
  adresse_receiver:'',
  nom_agence:'',
  adresse_agence:'',
  date_envoie:'',
  date_reçu:'',
  location_id:'',
  location_arrival_date:'',



})
useEffect(()=>{
  getlocations


},[])
const handleInputChange = (e)=>{
const {name,value}= e.target;
setFormData({...formData,[name]:value});




}
const handleSubmit= async(e)=>{
 e.preventDefault() 
try{
  const response= await axiosget.post('/collies', formData);

  console.log(response.data); 
  setFormData({
    id:'',
    name_receiver:'',
    id_receiver:'',
    tel_receiver:'',
    adresse_receiver:'',
    nom_agence:'',
    adresse_agence:'',
    date_envoie:'',
    date_reçu:'',
    location_id:'',
    location_arrival_date:'',
    
  });

}
catch(e){

  console.error('Error adding Collie:', e);
  if(e.response.status==422){
    seterrors(e.response.data.errors)
  }

}




}
/*
const handleCommandeChange = (e) => {
  const { options } = e.target;
  const selectedCommandes = [];
  for (let i = 0; i < options.length; i++) {
    if (options[i].selected) {
      selectedCommandes.push(options[i].value);
    }
  }
  setFormData({ ...formData, selectedCommandes });
};*/
useEffect(()=>{
 
},[])





  return (
    <div className='formcontainer'>
      <h2>Add Collie</h2>
      <form onSubmit={handleSubmit}>
       
        <div >
        {Errors.id && <div className="alert alert-danger">{Errors.id[0]}</div>}

          <label>id:</label>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.name_receiver && <div className="alert alert-danger">{Errors.name_receiver[0]}</div>}

          <label>Name of the Receiver:</label>
          <input
            type="text"
            name="name_receiver"
            value={formData.name_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.id_receiver && <div className="alert alert-danger">{Errors.id_receiver[0]}</div>}

          <label>CIN (Receiver):</label>
          <input
            type="text"
            name="id_receiver"
            value={formData.id_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.tel_receiver && <div className="alert alert-danger">{Errors.tel_receiver[0]}</div>}

          <label>Phone (Receiver):</label>
          <input
            type="text"
            name="tel_receiver"
            value={formData.tel_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.adresse_receiver && <div className="alert alert-danger">{Errors.adresse_receiver[0]}</div>}
          <label>Address</label>
          <input
            type="text"
            name="adresse_receiver"
            value={formData.adresse_receiver}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.nom_agence && <div className="alert alert-danger">{Errors.nom_agence[0]}</div>}

          <label>Agency:</label>
          <input
            type="text"
            name="nom_agence"
            value={formData.nom_agence}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.adresse_agence && <div className="alert alert-danger">{Errors.adresse_agence[0]}</div>}

          <label>The Agency Address:</label>
          <input
            type="text"
            name="adresse_agence"
            value={formData.adresse_agence}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.date_envoie && <div className="alert alert-danger">{Errors.date_envoie[0]}</div>}
          <label>Date</label>
          <input
            type="date"
            name="date_envoie"
            value={formData.date_envoie}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.date_reçu && <div className="alert alert-danger">{Errors.date_reçu[0]}</div>}
          <label>Date Receive (Expected)</label>
          <input
            type="date"
            name="date_reçu"
            value={formData.date_reçu}
            onChange={handleInputChange}
          />
        </div>
        {/* 
        <div>
          <label>Select Commandes:</label>
          <select
            name="selectedCommandes"
            multiple
            value={formData.selectedCommandes}
            onChange={handleCommandeChange}
          >
            {commandes.map((commande) => (
              <option key={commande.id} value={commande.id}>
                {commande.id}
              </option>
            ))}
          </select>
        </div>  */}
   <div>
   {Errors.location_id && <div className="alert alert-danger">{Errors.location_id[0]}</div>}
   {Errors.location_arrival_date && <div className="alert alert-danger">{Errors.location_arrival_date[0]}</div>}
                    <label htmlFor="location_id">Select The Location:</label>
                    <select
                        id="location_id"
                        value={formData.location_id}
                        onChange={(e) => setFormData({ ...formData, location_id: e.target.value })}
                    >
                        <option value="">Select Location</option>
                        {locations.map((location) => (
                            <option key={location.id} value={location.id}>
                                {location.name}
                            </option>
                        ))}
                    </select>
                    <input type='date' value={formData.location_arrival_date} onChange={(e)=>setFormData({...formData,location_arrival_date:e.target.value})}  />
                </div>


        <button className='btn btn-dark' type="submit">Add</button>
      </form>
    </div>
  )
}

export default Addcollies