import React, { useState, useEffect ,useContext } from 'react';
import images from '../../products/image.js';
import './ProductUpdateForm.css';
 import { shopcontext } from '../../context/shopcontext';
export const ProductUpdateForm = ({ product = {}, onUpdate }) => {

 const { dataSource } = useContext(shopcontext);

  
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [image, setImageFile] = useState('');

  const categories = ['Women', 'Men', 'Kid'];
  const [Category, setSelectedCategory] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    // If the clicked checkbox is already selected, unselect it; else select it
    setSelectedCategory(prev => (prev === value ? '' : value));
  };

 
  const [products, setProducts] = useState([]);

 useEffect(() => {
  setProducts(dataSource);
}, [dataSource]);

 
  useEffect(() => {
    if (product) {
      setName(product?.name || '');
      setText(product.text || '');
      setNewPrice(product.new_price || '');
      setOldPrice(product.old_price || '');
      setImageFile(product.image || ''); 
    }
  }, []);

 
   
  const handleSubmit = (e) => {
    e.preventDefault();
 
    const updatedProduct = {
      ...product,
  
      name,
      Category,
      image,
      new_price: parseFloat(newPrice),
      old_price: parseFloat(oldPrice),
      text,
      
       
    };
      console.log(updatedProduct);

    onUpdate(updatedProduct);
  };
 

   
  
  return (
  <div className="container">
  {/* Form Section */}
  <section className="form-section"><h6 className="h6">Add New Product</h6>
    <form onSubmit={handleSubmit} className="product-form">
      <label className="form-label">
        Heading:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="form-input"
        />
      </label>

      <label className="form-label">
        Description:
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          rows={4}
          className="form-textarea"
        />
      </label>

      <label className="form-label">
        New Price:
        <input
          type="number"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
          step="0.01"
          required
          className="form-input"
        />
      </label>

      <label className="form-label">
        Old Price:
        <input
          type="number"
          value={oldPrice}
          onChange={(e) => setOldPrice(e.target.value)}
          step="0.01"
          required
          className="form-input"
        />
      </label>

      <label className="form-label">
        Enter Image Name:
        <input
          type="text"
          value={image}
          onChange={(e) => setImageFile(e.target.value)}
          className="form-file"
        />
      </label>

      <h3>Select one category:</h3>
      {categories.map((category) => (
        <label key={category} style={{ display: 'block', marginBottom: 4 }}>
          <input
            type="checkbox"
            value={category}
            checked={Category === category}
            onChange={handleChange}
          />
          {category}
        </label>
      ))}
      <div style={{ marginTop: 10 }}>
        Selected: {Category || 'None'}
      </div>

      <button type="submit" className="form-submit-btn">Update Product</button>
    </form>
  </section>

  {/* Products Section */}
  <section className="products-section">
    <h1 className="heading">Products</h1>
    <ul className="product-list">
      {products.map((p) => (
        <li key={p.id} className="product-item">
          <img
            src={images[p.image] || ''}
            alt={p.name}
            className="product-image"
          />
          <h2 className="product-name">{p.name}</h2>
          <p className="product-text">{p.text}</p>
          <p className="product-price">
            Price: <strong>${p.new_price}</strong>{' '}
            <del>${p.old_price}</del>
          </p>
        </li>
      ))}
    </ul>
  </section>
</div>


  );
};
