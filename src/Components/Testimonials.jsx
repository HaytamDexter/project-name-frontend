import React, { useEffect, useState } from 'react'

import '../Styles/Testimonials.css';
import useAuthContext from './Context/AuthContext';
import { axiosget } from '../Api/axios';

const Testimonials = () => {


const {user,getcommandesByuser,userCommandes}=useAuthContext();


useEffect(()=>{
    if (user) {
        getcommandesByuser(user.id);
    };
},[user]);





    return (
        <div className='testimonials' id='products'>
          <div className='testcontainer'>
                <h2>Your Products</h2>
                <span className='line'></span>
              <div className='content'>
               <div className='card' >
                    {userCommandes.map(usercmd=><div  >
                        
                        {usercmd.product.map(prod=><div className='ProductsCmd'> 
                        <img src={prod.image} alt='user1' width={100} height={150}/>
                        <p style={{display:'flex',flexDirection:'column'}}>
                            <span style={{marginBottom:'10px'}} ><a rel="stylesheet" href={prod.lien} target="_blank" >{prod.nom}</a></span>
                           <b>{prod.prix}DH</b>
                        </p>
                        <p><a rel="stylesheet" href={prod.lien} target="_blank" >Check it Out</a></p>
                        </div>)
                        }
                    </div> )
                    }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonials
