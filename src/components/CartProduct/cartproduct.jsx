import React, { useContext , useState } from 'react';
import { shopcontext } from '../../context/shopcontext';
import './cartproduct.css'
import images from '../../products/image.js';
export const Cartproduct = () => {
  const { dataSource, cartItems, removeFromCart } = useContext(shopcontext);

  const cartProducts = dataSource.filter(product => cartItems[product.id] > 0);
    const [count, setCount] = useState({});  
      const increment = (id) => {
        setCount(prev => ({
            ...prev,
            [id]: (prev[id] || 1) + 1
        }));
    };
    const decrement = (id) => {
        setCount(prev => {
            const current = prev[id] || 1;
            return {
            ...prev,
            [id]: current > 1 ? current - 1 : 1
            };
        });
    };
     



    if (cartProducts.length === 0) {
        return <h1>Empty</h1>;
    }

    return (
       <div className="cart-items">
        <h2 className="cart-heading">Your Shopping Cart</h2>

        <table className="cart-table">
            <thead>
            <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Remove</th>
            </tr>
            </thead>

            <tbody>
            {cartProducts.map(product => (
                <tr key={product.id}>
                <td className="product-cell">
                    <img src={images[product.image] || product.image} alt={product.name} className="item-image" />
                    <span className="product-name">{product.name}</span>
                </td>

                <td> 
                    <div className="quantity_controls">
                        <button className="less-count" onClick={() => decrement(product.id)}>-</button>
                            <p>{count[product.id] || 1}</p>
                        <button className="less-count" onClick={() => increment(product.id)}>+</button>
                    </div>
                </td>

                <td>${product.new_price}</td>

                <td>
                    
                    ${(count[product.id] && count[product.id] > 1 ? count[product.id] : 1) * product.new_price}

                     
                </td>

                <td>
                    <button className="remove-btn" onClick={() => removeFromCart(product.id)}>
                    Remove
                    </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    )
};
