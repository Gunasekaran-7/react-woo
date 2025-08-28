import './items.css';  
import { Link } from 'react-router-dom';
import images from '../../products/image.js';
// export const Items = ({ image, name, new_price, old_price }) => {
//   return (
//     <div className="whole_grid">
 
//       <div className="item">
//         <img src={image} alt={name} />
//         <p>{name}</p>
//         <div className='item_prices'>
//           <div className="item_new_price">{new_price}</div>
//           {old_price && <div className="item_old_price"><s>{old_price}</s></div>}
//         </div>
//       </div>
      
//     </div>
//   );
// };

// export const Items = ({ data }) => {
//   return (
//     <div className="whole_grid">
//       {data.map((item, index) => (
//         <div className="item" key={index}>
//           <img src={item.image} alt={item.name} />
//           <p>{item.name}</p>
//           <div className='item_prices'>
//             <div className="item_new_price">{item.new_price}</div>
//             {item.old_price && (
//               <div className="item_old_price"><s>{item.old_price}</s></div>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

export const Items = ({ data }) => {
  console.log(data);
  return (
    <div className="whole_grid">
      {data.map((item, index) => (
        <div className="item" key={index}>
          <Link className="product_info" to={`/product/${item.id}`}>
            {/* <img src={item.image} alt={item.name} /> */}
            
                <img  src={images[item.image] || item.image} alt={item.name} />
          </Link>
          <p>{item.name}</p>
          <div className='item_prices'>
            <div className="item_new_price">{item.new_price}</div>
            {item.old_price && (
              <div className="item_old_price"><s>{item.old_price}</s></div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
