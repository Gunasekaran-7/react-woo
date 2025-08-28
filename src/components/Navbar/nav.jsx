import React , { useState,useContext } from 'react';
import './navbar.css';
import logo from '../assests/logo.png';
import trolly from '../assests/trolly.png';
import { Link } from 'react-router-dom';
import { shopcontext } from '../../context/shopcontext';
 
export const Nav = () => {
  const {cartItems} = useContext(shopcontext);
  const [menu,setMenu] = useState("");
  const login = JSON.parse(localStorage.getItem('account'));
   const logintext = login ? 'Account' : 'Login';
  return (
    <div className='navbar'>
      <div className='nav-log'>
       <img src={logo} alt="Let's Shop" />
       <p className="nav-text">Let's Shop</p>
      </div>
      <ul className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration:'none'}} to="/">Shop</Link>{ menu==="shop" ?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("mens")}}><Link style={{textDecoration:'none'}} to="/mens">Mens</Link>{ menu==="mens" ?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("womens")}}><Link style={{textDecoration:'none'}} to="/womens">Womens</Link>{ menu==="womens" ?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration:'none'}} to="/kids">Kids</Link>{ menu==="kids" ?<hr/>:<></>}</li>
      </ul>
      <div className="nav-login-cart">
        <button onClick={()=>{setMenu("login")}}><Link style={{textDecoration:'none'}} to={login === 'account' ? '/account' : '/login'}>{logintext}</Link> </button>
        <Link style={{textDecoration:'none'}} to="/cart"><img src={trolly} alt="trolly"  className="trolly" /></Link>
        <div className="nav-cart-count">{Object.keys(cartItems).length}</div>
      </div>
    </div>
  );
};