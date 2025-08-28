 
import data_product from '../../products/data';

import { Items } from '../items/items';

import './popular.css'; 

import offer_img from '../assests/offer-model.png';

export const Popular = () => {
  return (
    <div className="popular">
      <h1 className="popular_h1">POPULAR IN WOMENS</h1>
      <hr />
      {/* {data_product.map((item) => (
        <Items
          key={item.id}
          id={item.id}
          name={item.name}
          image={item.image}
          new_price={item.new_price}
          old_price={item.old_price}
        />
      ))} */}

      <Items 
        data={data_product}
      />

      <div className="offer_banner">
        <div className="offer-right">
          <h1>Exclusive Offers For You</h1>
          <p>Only on best seller product</p>
          <button>Click now</button>
        </div>
        <div className="offer-left">
          <img src={offer_img} alt=""/>
        </div>
      </div>
    </div>
  );
};
