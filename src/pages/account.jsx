import {AccountMenu} from '../components/MyaccountMenu/accountmenu'
import { shopcontext } from '../context/shopcontext';
import { useContext } from 'react';
export const Account = () => {
  const {currentUser} = useContext(shopcontext);
    if (!currentUser) {
    return <div>Please log in to view your account.</div>;
  }
  return (
    <div className="cartpage-container">
      <div className="menu-wrapper">
        <AccountMenu />
      </div>
      <div className="cart-wrapper">
        <h1 className="dashboard-card">
          WELCOME...! <span className="user-name">@{currentUser.name }</span>
        </h1>

        <div className="dashboard-card">
          <h3>Profile</h3>
          <p>You can view and edit your profile details here. Update your name, email, and other information as needed.</p>
        </div>

        <div className="dashboard-card">
          <h3>Orders</h3>
          <p>View your past orders, track their status, and reorder items from your previous purchases.</p>
        </div>

        <div className="dashboard-card">
          <h3>Cart</h3>
          <p>Check the items in your cart, update quantities, or proceed to checkout for payment.</p>
        </div>

        <div className="dashboard-card">
          <h3>Settings</h3>
          <p>Customize your account preferences here. Manage security settings, update personal details, and more!</p>
        </div>
      </div>

    </div>
  )
}
