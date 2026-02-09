import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Authprovider } from './Components/Context/AuthContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import './Styles/index.css';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
   <Authprovider>

    <App />
    </Authprovider> 
    </BrowserRouter>
  </React.StrictMode>,
)
