import React, { useEffect, useState } from 'react';
import useAuthContext from '../Context/AuthContext';
import './adminstyles/users.css'
import { axiosget } from '../../Api/axios';

function Products() {
  const { products, getproducts, handleDeleteProduct, handleEditProduct } = useAuthContext(); 
  const [reload, setReload] = useState(false);
  const [editProductId, setEditProductId] = useState(null);
  const [editedProductData, setEditedProductData] = useState({});
  const [toggleedit, setToggleEdit] = useState(false);

  const confirmDeleteProduct = (productId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (confirmDelete) {
      handleDeleteProduct(productId);
      setReload(true);
    }
  };

  const handleEdit = async (productId) => {
    setToggleEdit(true);
    setEditProductId(productId); 
    try {
      const response = await axiosget.get(`/products/${productId}`);
      setEditedProductData(response.data);
    } catch (error) {
      console.error('Error fetching product data for editing:', error);
    }
  };

  const handleUpdate = () => {
    handleEditProduct(editProductId, editedProductData, setReload);
    setEditProductId(null);
    setEditedProductData({});
    setToggleEdit(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setEditedProductData({ ...editedProductData, image: reader.result });
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    getproducts();
  }, [reload]);

  return (
    <div>
      <table id="customers">
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Link</th>
            <th>Operation</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td><img src={product.image} alt="Description of the image" /></td>
              <td>{product.nom}</td>
              <td>{product.prix}</td>
              <td>{product.quantite}</td>
              <td><a rel="stylesheet" href={product.lien} target="_blank" >Details </a></td>
              <td>
                <button className="delete-button" onClick={() => confirmDeleteProduct(product.id)}>Delete</button>
                <button className="edit-button" onClick={() => handleEdit(product.id)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editProductId || toggleedit ? (
        <div style={{ margin: 20, padding: 20 }} className='formcontainer'>
          <h2>Edit Product</h2>
          <input type="text" value={editedProductData.nom} onChange={e => setEditedProductData({ ...editedProductData, nom: e.target.value })} />
          <input type="text" value={editedProductData.prix} onChange={e => setEditedProductData({ ...editedProductData, prix: e.target.value })} />
          <input type="number" value={editedProductData.quantite} onChange={e => setEditedProductData({ ...editedProductData, quantite: e.target.value })} placeholder="Quantity" />
          
          <input type="text" value={editedProductData.lien} onChange={e => setEditedProductData({ ...editedProductData, lien: e.target.value })} placeholder="Link" />
          <div>
          {editedProductData.image && <img src={editedProductData.image} alt="Preview"  width={50} />}
          <input type="file" onChange={handleImageChange} /></div>

           <button type='submit' className='btn btn-dark' onClick={handleUpdate}>Update</button>
          
         
        </div>
      ) : null}
    </div>
  );
}

export default Products;
