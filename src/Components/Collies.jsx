import React, { useEffect } from 'react'
import '../Styles/Collies.css';
import useAuthContext from './Context/AuthContext';
import Location from './Location';

function HomeCollies() {

const {getcommandesByuser, userCommandes, user} = useAuthContext();

useEffect(() => {
    if (user) {
        getcommandesByuser(user.id);
    };
  
}, [user]);



  return (
    <div className='demo' id='collies'>
        {userCommandes.map(commande=><ul key={commande.id}>
           <li>For Order: <strong>{commande.id}</strong></li> 
          <li>Collie id: <strong>{commande.collie.id}</strong></li>
          <li>Agence: <strong>{commande.collie.nom_agence}</strong></li>
          <li>Place: <strong>{commande.collie.adresse_agence}</strong></li>
          <li>Date: <strong>{commande.collie.date_envoie}</strong></li>
          <li>Date Receive (Expected): <strong>{commande.collie.date_reçu}</strong></li>
         {/*
          {commande.collie.location&&<li>Location : <strong> {commande.collie.location.name}</strong></li>}
          {commande.collie.location&&<li>Status : <strong> {commande.collie.location.status}</strong></li>}
          {commande.collie.location&&<li>Arrival To Location Date : <strong> {commande.collie.location_arrival_date}</strong></li>}*/ }
{commande.collie.location&&<Location currentlocation={commande.collie.location} collie={commande.collie} />}

    
     
          
          


          
   



           </ul>)}



        </div>
  )
}

export default HomeCollies;