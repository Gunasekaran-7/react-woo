import React, { useContext, useState } from 'react';
import { shopcontext } from '../context/shopcontext';
import dropdown_icon from '../components/assests/dropdown_icon.png';
import { Items } from '../components/items/items';

const ShopCategory = (props) => {
  const { dataSource } = useContext(shopcontext);
  const [open, setopendiv] = useState(false);
  const [filters, setFilters] = useState({ low: false, high: false });

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    setFilters(prev => ({ ...prev, [name]: checked }));
  };


  
  
 
  let filtered = dataSource
    ? dataSource.filter(item => item.category === props.category)
    : [];
   console.log(dataSource);
  const high = 500;

  if (filters.low && !filters.high) {
     
    filtered = filtered
      .filter(p => p.new_price < high)
      .sort((a, b) => a.new_price - b.new_price);
  } else if (filters.high && !filters.low) {
   
    filtered = filtered
      .filter(p => p.new_price > high)
      .sort((a, b) => b.new_price - a.new_price);
  } else if (filters.low && filters.high) {
   
    filtered = [...filtered].sort((a, b) => a.new_price - b.new_price);
  }

  const handleSort = () => {
    setopendiv(prev => !prev);
  };

  return (
    <div className="shopcategory">
      <img className="props-img" src={props.banner} alt="bannerimg" />

      <div className="shopcategory-indexsort">
        <div className="shopcategory-topbar">
          <p className="shopcategory-count">
            <span>Showing 1-{filtered.length}</span> out of {filtered.length} products
          </p>
          <div className="shopcategory-sort" onClick={handleSort} >
            Sort by <img alt="" src={dropdown_icon}  />
          </div>
        </div>
      <div
          className={`shopcategory-sort-options ${open ? 'open' : ''}`}
          aria-expanded={open}
        >
          <h3>Filter by Price</h3>
          <label>
            <input
              type="checkbox"
              name="low"
              checked={filters.low}
              onChange={handleCheckboxChange}
            />
            Lowest Price Only
          </label>

          <label style={{ marginLeft: '20px' }}>
            <input
              type="checkbox"
              name="high"
              checked={filters.high}
              onChange={handleCheckboxChange}
            />
            High Price
          </label>
        </div>

        <div className="shopcategory-products">
          {filtered.length > 0 ? (
            <Items data={filtered} />
          ) : (
            <p>No products found in this category.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopCategory;
