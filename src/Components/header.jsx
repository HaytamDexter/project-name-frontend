import { Container, Nav, Navbar, Form ,Button } from 'react-bootstrap';
import { FaSearch } from "react-icons/fa";
import '../Styles/header.css';
import'../Styles/style.css';
import useAuthContext from './Context/AuthContext';
import { PopupMenu } from "react-simple-widgets";
import { CiBellOn } from "react-icons/ci";
import { Link as Linkso ,animateScroll as scroll } from 'react-scroll';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';





export default function Header(){
const {user,logout,getcommandesByuser,userCommandes}=useAuthContext();
const uniqueCollies = [...new Set(userCommandes.map(command => command.collie_id))];

useEffect(() => {
  if (user) {
      getcommandesByuser(user.id);
  };
}, [user]);   


return( 
<Navbar bg='black' variant='dark'  style={{height:70}} >
      <Container className='header-container'  fluid >
       { /*<Button variant='inherit' ><IoIosMenu color='white' size={20} /></Button>*/}
        

        <Navbar.Brand  >

          <Link to='/home'>SHEIN</Link>  
        
           </Navbar.Brand>
        <Navbar.Toggle  />
        
        
        
      
<Nav className='m-auto'>
  <Link style={{ marginRight: '50px' }}  className="nav-link" to="/"> Home</Link>
  <Linkso style={{ marginRight: '50px' }} className="nav-link" to="products"  spy={true}
    smooth={true}
    offset={50}
    duration={500}> Products</Linkso>
  <Linkso style={{ marginRight: '50px' }} className="nav-link" to="commandes"  spy={true}
    smooth={true}
    offset={50}
    duration={500}> Commandes </Linkso>
  <Linkso style={{ marginRight: '50px' }} className="nav-link" to="collies"  spy={true}
    smooth={true}
    offset={50}
    duration={500}> Collies</Linkso>
</Nav>

          
          
          { user ?  ( <> <CiBellOn className='bell' /> <div id="app">
            
      <div className="text-end">
        <PopupMenu>
          
          <div id="circle-avatar-logo" >
                <span>{user.name[0]}</span>
              </div>
          

          <div className="card text-start">
            <div className="card-body px-4 py-4">
              <div id="circle-avatar" className="text-center mx-auto mb-4">
                <span>{user.name[0]}</span>
              </div>

              <h5 className="text-center mb-0">{user.name}</h5>
              <p className="text-center mb-2">{user.email}</p>

              <hr />

              <p
                className="mb-0"
                style={{ color: "#bebebe", fontWeight: "bold", fontSize: 12 }}
              >
                ID:<span style={{color:'black'}} > {user.id}</span>
              </p>
              <p style={{ fontSize: 12 }}>
                {[].join(
                  ", "
                )}
              </p>
              <p
                className="mb-0"
                style={{ color: "#bebebe", fontWeight: "bold", fontSize: 12 }}
              >
                Phone:<span style={{color:'black'}} > {user.phone}</span>
              </p>
              <br/>
              <p
                className="mb-0"
                style={{ color: "#bebebe", fontWeight: "bold", fontSize: 12 }}
              > Commandes:<span style={{color:'black'}} > {userCommandes.length}</span>
              </p>
              <br/>
              <p
                className="mb-0"
                style={{ color: "#bebebe", fontWeight: "bold", fontSize: 12 }}
              > Products:<span style={{color:'black'}} > {userCommandes
                ? userCommandes.reduce((total, command) => total + command.product.length, 0)
                : 0}</span>
              </p>
              <br/>
              <p
                className="mb-0"
                style={{ color: "#bebebe", fontWeight: "bold", fontSize: 12 }}
              > Collies:<span style={{color:'black'}} > {uniqueCollies.length
              }</span>
              </p>
              

              <div
                className="list-group list-group-flush"
                style={{ margin: "0 -24px 0" }}
              >
                <button className="list-group-item list-group-item-action px-4">
                  <small></small>
                </button>
               
              </div>

             

              <div className="d-grid">
                <button className="btn btn-secondary" onClick={logout}>
                  <small>Logout</small>
                </button>
              </div>
            </div>
          </div>
        </PopupMenu>
      </div>
    </div></> ):(<Nav>

<Button style={{ backgroundColor: '#0D1F23' }} variant='secondary' className='sign-up-btn' >
  <Link to={'/register'}>Sign up</Link> 
  </Button>
<Button style={{ backgroundColor: '#0D1F23' }} variant='secondary'  className='sign-in-btn' >
  <Link to={'/signin'}>Sign in</Link>
  </Button> </Nav>)}
            
          
         
          
       
        
      </Container>
    </Navbar>
)

}