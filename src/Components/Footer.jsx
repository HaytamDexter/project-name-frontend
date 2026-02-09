import React from 'react'
import '../Styles/Footer.css';
import { Link as Linkso ,animateScroll as scroll } from 'react-scroll';
const Footer = () => {
    return (
        <div className='footer'>
            <div className='contain'>
                <ul>
                
  
  
                    <li className='nav-item'>
                        <a >Home</a>
                    </li>
                    <li className='nav-item'>
                        <a ><Linkso  className="nav-link" to="products"  spy={true}
    smooth={true}
    offset={50}
    duration={500}> Products</Linkso></a>
                    </li>
                    <li className='nav-item'><a ><Linkso  className="nav-link" to="commandes" spy={true}
    smooth={true}
    offset={50}
    duration={500}>Commandes</Linkso></a>
                    </li>
                    <li className='nav-item'><a ><Linkso  className="nav-link" to="collies"  spy={true} smooth={true} offset={50}
    duration={500}>Collies</Linkso></a>
                    </li>
                </ul>
                <div className='bottom'>
                    <span className='line'></span>
                    <p>2020 Execute, Inc. All rights reserved</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
