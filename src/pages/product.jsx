import React, { useContext } from 'react';
import { shopcontext } from '../context/shopcontext';
import { useParams } from 'react-router-dom';
import { Breadcum } from '../components/Breadcum/breadcum';
import { ProductDispaly } from '../components/productdisplay/productdisplay';
 

export const Product = () => {
  const { dataSource } = useContext(shopcontext);
  const {productId} = useParams();

  if (!dataSource || dataSource.length === 0) {
    return <h2>Loading...</h2>;
  }
  console.log(dataSource);

  let product;

  if (Array.isArray(dataSource)) {
    // If it's an array, use .find()
    product = dataSource.find((e) => e.id === Number(productId));
  } else if (typeof dataSource === 'object' && dataSource !== null) {
    // If it's a single object
    if (dataSource.id === Number(productId)) {
      product = dataSource;
    }
  } else {
    console.warn("Invalid dataSource");
  }

  if (!product) {
    return <h2>Product not found... Please check</h2>;
  }
  

  return (
    <div>
      <Breadcum product={product}/>
      <ProductDispaly product={product}/>
    </div>
  )
}
