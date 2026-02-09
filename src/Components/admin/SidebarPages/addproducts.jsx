import React, { useState } from 'react'
import { axiosget } from '../../../Api/axios';

function Addproducts() {
  const [Errors,seterrors]=useState([]);
  const [Errorsimage,seterrorsimage]=useState();
  const [formData, setFormData] = useState({
    id: '',
    prix: '',
    nom: '',
    quantite: '',
    image: '',
    lien: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
  
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
    };
  
    if (file) {
      reader.readAsDataURL(file);
    }
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosget.post('/products', formData);
      console.log(response.data); // Handle successful response
      // Reset form fields after successful submission
      setFormData({
        id: '',
        prix: '',
        nom: '',
        quantite: '',
        image: '',
        lien: ''
      });
    } catch (error) {
      console.error('Error adding user:', error); // Handle error
      if(error.response.status==422){seterrors(error.response.data.errors) }
      if(error.response.status==500){seterrorsimage('Your Image is too Big') }
      

    }
  };

  return (
    <div className='formcontainer'>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
       
        <div >
        {Errors.id && <div className="alert alert-danger">{Errors.id[0]}</div> } 
          <label>Id:</label>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.nom && <div className="alert alert-danger">{Errors.nom[0]}</div> } 

          <label>Nom:</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.prix && <div className="alert alert-danger">{Errors.prix[0]}</div> } 

          <label>Prix:</label>
          <input
            type="number"
            name="prix"
            value={formData.prix}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.quantite && <div className="alert alert-danger">{Errors.quantite[0]}</div> } 

          <label>Quantite:</label>
          <input
            type="number"
            name="quantite"
            value={formData.quantite}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errors.lien && <div className="alert alert-danger">{Errors.lien[0]}</div> } 

          <label>Lien</label>
          <input
            type="text"
            name="lien"
            value={formData.lien}
            onChange={handleInputChange}
          />
        </div>
        <div>
        {Errorsimage && <div className="alert alert-danger">{Errorsimage}</div> } 

        {formData.image && (<img src={formData.image} alt="Preview" width={50} height={50} />)}
          <input type="file" onChange={handleImageChange} />
           <button className='btn btn-dark  ' type="submit">Add</button>
        </div>
       
       
      </form>
    </div>
  );
}

export default Addproducts