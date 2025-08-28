 import "./collection.css"
 import { Link } from 'react-router-dom';
export const Collection = ({ collections }) => {
  return (
    <div className="collection_wrapper">
      <h1 className="collection_text">New Collection</h1>
      <hr />
      <div className="collection">
        {collections.map((item, index) => (
          <div className="collection_item" key={item.id || index}>
              <Link className="product_info" to={`/product/${item.id}`}>
                <img src={item.image} alt={item.name} />
               </Link>
            <h3>{item.name}</h3>
            <div className="prices">
              <span className="new_price">{item.new_price}</span>
              {item.old_price && (
                <span className="old_price"><s>{item.old_price}</s></span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
