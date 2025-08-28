import React, { createContext, useState, useEffect } from "react";
import allproduct from '../products/all_product';

export const shopcontext = createContext(null);

export const Shopcontextprovider = (props) => {

  const getItem = (key) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : null;
  };
  const [userName, setUserName] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem('CurrentUser'));
    return savedUser ? savedUser.name : '';
  });
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("CurrentUser")) || null; 
  });

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('CurrentUser'));
    if (savedUser) {
      setUserName(savedUser.name);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("CurrentUser", JSON.stringify(currentUser));
  }, [currentUser]);

  const [login, loginclick] = useState('');
  const [cartItems, setCartItems] = useState(getItem('cartItems') || []);
  const [success, successclick] = useState(null);
  const [warning, warningclick] = useState(null);

  const API_URL = "http://localhost:5000/products";
  const [dataSource, setDataSource] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);
        if (response.ok) {
          const data = await response.json();
          setDataSource(data);
        } else {
          console.warn("API failed, using fallback.");
          setDataSource(allproduct);
        }
      } catch (error) {
        console.warn("Fetch error, using fallback.", error);
        setDataSource(allproduct);
      }
    };
    fetchItems();
  }, []); // empty dependency, run once on mount

  const addToCart = (id) => {
    setCartItems(prev => {
      if (prev[id]) {
        warningclick("Already added in cart");
        successclick(null);
        return prev;
      } else {
        successclick("Successfully added to cart");
        warningclick(null);
        return {
          ...prev,
          [id]: 1
        };
      }
    });
  };

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const removeFromCart = (id) => {
    setCartItems(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const shopproduct = {
    dataSource,
    cartItems,
    addToCart,
    removeFromCart,
    success,
    warning,
    setCurrentUser,
    currentUser,
    loginclick,
    login,
  };

  return (
    <shopcontext.Provider value={shopproduct}>
      {props.children}
    </shopcontext.Provider>
  );
};

export default Shopcontextprovider;
