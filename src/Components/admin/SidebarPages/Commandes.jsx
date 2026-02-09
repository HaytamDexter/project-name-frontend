import React, { useEffect, useState } from 'react';
import useAuthContext from '../../Context/AuthContext';
import { axiosget } from '../../../Api/axios';

function Commandes() {
    const [editedFormData, setEditedFormData] = useState({
        user_id: '',
        collie_id: '',
        selected_products: [],
        panier: '',
    });
    const [reload, setReload] = useState(false);
    const [editCommandeId, setEditCommandeId] = useState(null);
    const { commandes, getcommandes, getusers, users, getcollies, collies, getproducts, products } = useAuthContext();

    useEffect(() => {
        getcommandes();
    }, [reload]);

    // Function to handle updating the commande
    const handleUpdateCommande = async (editCommandeId, editedFormData) => {
        try {
            // Make API call to update the commande
            await axiosget.put(`/commandes/${editCommandeId}`, editedFormData);

            // Update state and fetch updated commandes
            setEditCommandeId(null);
            if(reload){setReload(false);
            }
            else{
                setReload(true)
            }
            
            // Reset edited form data
            setEditedFormData({
                user_id: '',
                collie_id: '',
                selected_products: [],
                panier: '',
            });
        } catch (error) {
            console.error('Error updating command:', error);
        }
    };
    const confirmDeleteCommande = (commandId) => {
        // Display a confirmation dialog
        const confirmDelete = window.confirm('Are you sure you want to delete this user?');
      
        // If user confirms deletion, call handleDeleteUser
        if (confirmDelete) {
            handleDelete(commandId);
            
        }
      }; 

      const handleDelete = async(commandId) =>{
        try{
        await axiosget.delete(`/commandes/${commandId}`) 
        if(reload){setReload(false);
            }
            else{
                setReload(true)
            }
        
        }
        catch(e){
        
        console.error('Error accured while deleting Commande',e)
        
        }}  
        const handleProductChange = (productId, quantity) => {
            const newProduct = {
              id: productId,
              quantity: quantity
            };
          
            // Check if the product is already selected
            const isProductSelected = editedFormData.selected_products.some(product => product.id === productId);
          
            if (isProductSelected) {
              // If product is already selected, update its quantity
              const updatedProducts = editedFormData.selected_products.map(product => {
                if (product.id === productId) {
                  return { ...product, quantity: quantity };
                }
                return product;
              });
              setEditedFormData({
                ...editedFormData,
                selected_products: updatedProducts
              });
            } else {
              // If product is not selected, add it to the list
              setEditedFormData({
                ...editedFormData,
                selected_products: [...editedFormData.selected_products, newProduct]
              });
            }
           
            };

  function calculateTotalPrice(commande) {
      let totalPrice = 0;
      // Iterate through each product in the commande
      commande.product.forEach((prod) => {
          // Calculate the total price for each product by multiplying the price with the quantity
          totalPrice += prod.prix * prod.pivot.quantity;
      });
      // Add 10% tax (assuming tax is 10%)
      const tax = totalPrice * 0.1;
      totalPrice += tax;
      return totalPrice.toFixed(2); // Return the total price rounded to 2 decimal places
  }
  const handleDeleteProduct = async(commandeId,productId) => {
    console.log(commandeId,productId)


    try{
        await axiosget.delete(`/commandes/product/${commandeId}/${productId}`)
        if(reload){setReload(false);
            }
            else{
                setReload(true)
            }
        
        }
        catch(e){
        
        console.error('Error accured while deleting Product',e)
        
        }
  };
  // Function to handle editing a commande
  const handleEditCommande = async (cmdId) => {
      setEditCommandeId(cmdId);
      getusers();
      getcollies();
      getproducts();
      try {
          const response = await axiosget(`/commandes/${cmdId}`);
          const commandeData = response.data;
          setEditedFormData({
              user_id: commandeData.user_id,
              collie_id: commandeData.collie_id,
              selected_products: commandeData.product.map((prod) => ({ id: prod.id, quantity: prod.pivot.quantity })),
              panier: commandeData.panier,
          });
      } catch (error) {
          console.error('Error fetching commande:', error);
      }
     
  };

  return (
      <div>
          {/* Commandes table */}
          <table id="customers">
              {/* Table header */}
              <thead>
                  <tr>
                      <th>id</th>
                      <th>collie</th>
                      <th>user</th>
                      <th>Products Numbers</th>
                      <th>Products</th>
                      <th>Price</th>
                      <th>Quantitate</th>
                      <th>Total</th>
                      <th>Cart</th>
                      <th>Operation</th>
                  </tr>
              </thead>
              {/* Table body */}
              <tbody>
                  {commandes.map((commande) => (
                      <tr key={commande.id}>
                          <td>{commande.id}</td>
                          <td>{commande.collie.id}</td>
                          <td>{commande.user.name}</td>
                          <td>{commande.product.length}</td>
                          <td>
                              <ul>
                                  {commande.product.map((prod) => (
                                      <li key={prod.id}><img src={prod.image} style={{height: '30px',
                                        width: '20px'}} className='imageprod' />{prod.nom} <button style={{backgroundColor:'#0D1F23',border:'0px',width:'20px',color:'white'}} onClick={()=>handleDeleteProduct(commande.id,prod.id)} >-</button> </li>
                                  ))}
                              </ul>
                          </td>
                          <td>
                              <ul>
                                  {commande.product.map((prod) => (
                                      <li key={prod.id}>{prod.prix}</li>
                                  ))}
                              </ul>
                          </td>
                          <td>
                              <ul>
                                  {commande.product.map((prod) => (
                                      <li key={prod.id}>{prod.pivot.quantity}</li>
                                  ))}
                              </ul>
                          </td>
                          <td>{calculateTotalPrice(commande)}</td>
                          <td>{commande.panier && <a rel="stylesheet" href={commande.panier} target="_blank">Check</a>}</td>
                          <td>
                              <button onClick={() => handleEditCommande(commande.id)}>Update</button>
                              <button onClick={() => confirmDeleteCommande(commande.id)}>Delete</button>
                          </td>
                      </tr>
                  ))}
              </tbody>
          </table>

          {/* Edit Commande form */}
          {editCommandeId && (
              <div   >
                  <h2>Edit Commande</h2>
                  <div >
                      <label htmlFor="user_id">User:</label>
                      <select
                          id="user_id"
                          value={editedFormData.user_id}
                          onChange={(e) => setEditedFormData({ ...editedFormData, user_id: e.target.value })}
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
                      <label htmlFor="collie_id">Collie:</label>
                      <select
                          id="collie_id"
                          value={editedFormData.collie_id}
                          onChange={(e) => setEditedFormData({ ...editedFormData, collie_id: e.target.value })}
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
      const quantity = parseInt(prompt(`Enter quantity for ${product.nom}`));
      handleProductChange(productId, quantity || 1);
    } else {
      // Remove the product if unchecked
      const updatedProducts = editedFormData.selected_products.filter(
        (p) => p.id !== productId
      );
      setEditedFormData({
        ...editedFormData,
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
                      <input
                          id="panier"
                          type="text"
                          value={editedFormData.panier}
                          onChange={(e) => setEditedFormData({ ...editedFormData, panier: e.target.value })}
                      />
                  </div>
                  <button style={{margin:'10px'}} className='btn btn-dark' type="submit" onClick={() => handleUpdateCommande(editCommandeId, editedFormData)}>
                      Update Commande
                  </button>
              </div>
          )}
      </div>
  );
}

export default Commandes;