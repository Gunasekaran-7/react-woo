
import { Cartproduct } from '../components/CartProduct/cartproduct';
import {AccountMenu} from '../components/MyaccountMenu/accountmenu'
export const Cart = () => {


  return (
   <div className="cartpage-container">
    <div className="menu-wrapper">
      <AccountMenu />
    </div>
    <div className="cart-wrapper">
      <Cartproduct />
    </div>
  </div>
      
   
  )
}
