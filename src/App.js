import './App.css';
import { Nav } from './components/Navbar/nav';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {Shop} from './pages/shop';
import {Product} from './pages/product';
import {Cart} from './pages/cart';
import {Login} from './pages/login';
import {Account} from './pages/account';
import {Profile} from './pages/profile';
import {Orders} from './pages/orders';
import {Logout} from './pages/logout';
import {Practice} from './pages/practice';
import { Footer } from './components/footer/footer';
import ShopCategory  from './pages/shopcategory';
import man_banner from'./components/assests/banner_mens.png';
import women_banner from'./components/assests/banner_women.png';
import kids_banner from'./components/assests/banner_kids.png';
 
 
function App() {
  return (
    <BrowserRouter>
      <Nav />  
      <Routes>
        <Route path="/" element={<Shop  />} />
        <Route path="/mens" element={<ShopCategory banner={man_banner} category="men" />} />
        <Route path="/womens" element={<ShopCategory banner={women_banner} category="women" />} />
        <Route path="/kids" element={<ShopCategory banner={kids_banner} category="kid" />} />

         <Route path="/product" element={<Product />}>
          <Route path=":productId" element={<Product />} />
        </Route>

        <Route path="/cart" element={<Cart  />} />
        <Route path="/login" element={<Login  />} />
        <Route path="/account" element={<Account />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/logout" element={<Logout />} />
 
        <Route path="/practice" element={<Practice  />} />
    
 
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
