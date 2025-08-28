import { shopcontext } from '../../context/shopcontext';
import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import './relatedproduct.css'; 
import { Link } from 'react-router-dom';
 import images from '../../products/image.js';
export const ReletedProduct = (category) => {
    const { dataSource } = useContext(shopcontext);
    const {productId} = useParams();
   
  const relatedProducts = dataSource
  .filter(product =>
    product.id !== Number(productId) && product.category === category.category
  )
  .slice(0, 4);
  
  return (

    <div className="realted">
      <h2 style={{ textAlign: 'center' }}>Related Products</h2>
      <div className="realtedproduct"> 
    
        {relatedProducts.map((product) => (
          <div key={product.id} className="product_card">
            <Link className="product_info" to={`/product/${product.id}`}>
              <img src={images[product.image] || product.image} alt={product.name} />
            </Link>  
            <h3>{product.name}</h3>
          </div>
        ))}

      </div>
    </div>
  )
}
