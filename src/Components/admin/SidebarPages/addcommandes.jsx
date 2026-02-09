import React, { useEffect, useState } from 'react'
import useAuthContext from '../../Context/AuthContext';
import { axiosget } from '../../../Api/axios';

function Addcommandes() {
const [Errors,seterrors]=useState([]);
const{commandes,getcommandes,getusers,users,getcollies,collies,getproducts,products}=useAuthContext();
useEffect(()=>{
  getcommandes();
  getusers();
  getcollies();
  getproducts();
},[])
//const [quantity,setquantity]=useState(0)
const [formData, setFormData] = useState({

    user_id: '', // Assuming you have a way to determine user ID
    collie_id: '',// Assuming you have a way to determine collie ID
    selected_products: [], // Array to store selected product IDs
    panier:'', // Add other fields if needed
});
const handleProductChange = (productId, quantity) => {
  const newProduct = {
    id: productId,
    quantity: quantity
  };

  // Check if the product is already selected
  const isProductSelected = formData.selected_products.some(product => product.id === productId);

  if (isProductSelected) {
    // If product is already selected, update its quantity
    const updatedProducts = formData.selected_products.map(product => {
      if (product.id === productId) {
        return { ...product, quantity: quantity };
      }
      return product;
    });
    setFormData({
      ...formData,
      selected_products: updatedProducts
    });
  } else {
    // If product is not selected, add it to the list
    setFormData({
      ...formData,
      selected_products: [...formData.selected_products, newProduct]
    });
  }
 
  };



const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        console.log(formData.selected_products)
        const response = await axiosget.post('/commandes', formData);
        console.log(response.data); // Handle successful response
        setFormData({  user_id:'', 
        collie_id: '', 
        selected_products:[],
        panier:'',
    })
    } catch (e) {

        console.error('Error creating command:', e);
        if(e.response.status==422){seterrors(e.response.data.errors) }
        
    }
};

return (
    <div className='formcontainercmd'>
            <h2>Create Command</h2>
            <form onSubmit={handleSubmit} >
                {/* User ID select */}
                <div>
                {Errors.user_id && <div className="alert alert-danger">{Errors.user_id[0]}</div> } 
                    <label htmlFor="user_id">User:</label>
                    <select
                        id="user_id"
                        value={formData.user_id}
                        onChange={(e) => setFormData({ ...formData, user_id: e.target.value })}
                    >
                        <option value="">Select User</option>
                        {users.map((user) => (
                            <option key={user.id} value={user.id}>
                                {user.name}
                            </option>
                        ))}
                    </select>
                </div>
                {/* Collie ID select */}

                <div>
                {Errors.collie_id && <div className="alert alert-danger">{Errors.collie_id[0]}</div> } 

                    <label htmlFor="collie_id">Collie:</label>
                    <select
                        id="collie_id"
                        value={formData.collie_id}
                        onChange={(e) => setFormData({ ...formData, collie_id: e.target.value })}
                    >
                        <option value="">Select Collie</option>
                        {collies.map((collie) => (
                            <option key={collie.id} value={collie.id}>
                                {collie.id}
                            </option>
                        ))}
                    </select>
                </div>
                {/* Product selection */}
                <div>
                {Errors.selected_products && <div className="alert alert-danger">{Errors.selected_products[0]}</div> } 

                <label>Select Products:</label>
          {products.map((product) => (
            <div key={product.id}>
              <label>
                <input
                  type="checkbox"
                  value={product.id}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    const productId = e.target.value;
                    if (isChecked) {
                      const quantity = parseInt(
                        prompt(`Enter quantity for ${product.nom}`)
                      );
                      handleProductChange(productId, quantity || 1);
                    } else {
                      // Remove the product if unchecked
                      const updatedProducts = formData.selected_products.filter(
                        (p) => p.id !== productId
                      );
                      setFormData({
                        ...formData,
                        selected_products: updatedProducts,
                      });
                    }
                  }}
                />
                <img src={product.image} className='imageprod' />
                {product.nom}
              </label>
            </div>
          ))}
                </div>

                <div>
                    <label htmlFor="panier">Cart Link:</label>
                     <input id='panier' type='text' value={formData.panier} onChange={(e)=>setFormData({...formData,panier:e.target.value})} />
                </div>
                <button className='btn btn-dark' type="submit">Create Command</button>
            </form>
        </div>
);
}

export default Addcommandes