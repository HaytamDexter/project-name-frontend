import React from 'react'
import '../Styles/Products.css';
function Welcome() {
  return (
    <div className='welcome'>
    <div className='content'>
        <p>Call us</p>
        <p>06-35-42-44-60</p>
        <p>Shein</p>
        <p>Choose you're Products and let the Heavy work on us</p>
        <div className='productsbtn' style={{display:'flex',justifyContent:'space-around'}}>
        <button  className='button'><a href='https://wa.me/qr/MPGS2Z3346NFN1'  target="_blank" >WhatsApp</a></button>
        <button  className='button'><a href='https://fr.shein.com/'  target="_blank" >Shein</a></button>
        </div>
       

    </div>
</div>
  )
}

export default Welcome