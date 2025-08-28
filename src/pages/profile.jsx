 
import {AccountMenu} from '../components/MyaccountMenu/accountmenu'
import { ProfileUpadate } from '../components/profile/profileupdate';
export const Profile = () => {
  return (
    <div className="cartpage-container">
        <div className="menu-wrapper">
          <AccountMenu />
        </div>
        <div className="cart-wrapper">
         <ProfileUpadate />
        </div>
      </div>
  )
}
