 
import {AccountMenu} from '../components/MyaccountMenu/accountmenu'
import { useNavigate } from 'react-router-dom';
import { shopcontext } from '../context/shopcontext';
import React, { useState,useContext } from "react";
export const Logout = () => {
    const [success, setSuccess] = useState('');
      const { setCurrentUser ,loginclick } = useContext(shopcontext);
    const navigate  = useNavigate();
    const handleLogout = () =>{
        console.log("hi");
       localStorage.removeItem("CurrentUser");
       localStorage.removeItem("account");
       setCurrentUser(null);
       setSuccess('Logout successful!');
        setTimeout(() => {
            setSuccess('');
            navigate('/login');
        }, 1000);
    }

  return (
    <div className="cartpage-container">
     { success && <div className="success-logout">{success}</div>}
        <div className="menu-wrapper">
            <AccountMenu />
        </div>
        <div className="cart-wrapper">
            <h5 className="Logout">Logout</h5>
            <div className="logout-container">
                <h6 className="logout-message">Are you sure you want to logout?</h6>
                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>
    
    </div>
  )
}
