import React, { useContext} from 'react';
import './productdisplay.css';  
import { BiSolidCartAlt } from "react-icons/bi";
import { FaCartArrowDown } from "react-icons/fa6";
import star_icon from '../assests/star_icon.png';
import dull_star_icon from '../assests/star_dull_icon.png';
import { ReletedProduct } from '../Relatedproduct/relatedproduct';
 import { shopcontext } from '../../context/shopcontext';
 import images from '../../products/image.js';
 
export const ProductDispaly = (props) => {
  const { addToCart ,success, warning } = useContext(shopcontext);
  const {product} = props ;
   
 
 
 
   
   

  return (
    <div className="product_display_container">
       
      <div className="product_gallery">
        <div className="product_thumbnails">
          <img src={images[product.image] || product.image} alt="thumb" />
          <img src={images[product.image] || product.image} alt="thumb" />
          <img src={images[product.image] || product.image} alt="thumb" />
          <img src={images[product.image] || product.image} alt="thumb" />
        </div>

        <div className="product_main_image">
          <img src={images[product.image] || product.image} alt="main" />
        </div>
      </div>

      <div className="product_details">
        <h3 className="product_title">{product.name}</h3>
        <div className="product_start">
          <img src={star_icon} />
          <img src={star_icon} />
          <img src={star_icon} />
          <img src={star_icon} />
          <img src={dull_star_icon} />
        </div>
        <p className="product_description">{product.text}</p>
        <p style={{ margin: 0 }}>
          <span style={{ fontWeight: 'bold' }}>Category:</span> {product.category}
        </p>
        <p style={{ margin: 0 }}>
          <span style={{ fontWeight: 'bold' }}>Price:</span> ${product.new_price}
        </p>

        {product.category === "men" && (
          <div style={{ margin: 0 }}>
            <p style={{ margin: 0 }}>
              <span style={{ fontWeight: 'bold' }}>Tag:</span> Polyester, Linen
            </p>
          </div>
        )}

        {product.category === "women" && (
          <div style={{ margin: 0 }}>
            <p style={{ margin: 0 }}>
              <span style={{ fontWeight: 'bold' }}>Tag:</span> Cotton, Cotton-Polyester blend
            </p>
          </div>
        )}

        {product.category === "kid" && (
          <div style={{ margin: 0 }}>
            <p style={{ margin: 0 }}>
              <span style={{ fontWeight: 'bold' }}>Tag:</span> Velvet, Organza
            </p>
          </div>
        )}

        <div className="cart_control">
          <button className="add_cart_btn" onClick = {()=>addToCart(product.id)} >
            <FaCartArrowDown style={{ marginRight: '8px' }} />
            ADD TO CART
          </button>
          <button className="shop_now_btn">
            <BiSolidCartAlt style={{ marginRight: '8px' }} />
            BUY NOW
          </button>
        </div>
        {success && <div className="success-message">{success}</div>}
        {warning && <div className="warning-message">{warning}</div>}
      </div>

      <div className="related-pro">
        < ReletedProduct category={product.category}/>
      </div>
    </div>

    

  )
}
