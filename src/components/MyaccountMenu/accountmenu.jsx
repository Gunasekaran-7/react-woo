import './accountmenu.css'; 
import { useNavigate, useLocation } from 'react-router-dom';


export const AccountMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', route: '/account' },
    { name: 'Profile', route: '/profile' },
    { name: 'Cart', route: '/cart' },
    { name: 'Orders', route: '/orders' },
    { name: 'Logout', route: '/logout' },
  ];

  return (
    <div className="account">
      <ul className="account_menu">
        {menuItems.map((item) => (
          <li
            key={item.route}
            className={location.pathname === item.route ? 'active' : ''}
            onClick={() => navigate(item.route)}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
};
