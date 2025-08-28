
import "./footer.css"
import insta from '../assests/instagram_icon.png';
import pintester from '../assests/pintester_icon.png';
import whatsapp from '../assests/whatsapp_icon.png';
import logo from '../assests/logo.png';
export const Footer = () => {

const year = new Date().getFullYear();
  return (
    <div className="footer">
       <img  className="f-img" src={logo} alt=""/>
       <ul>
         <li>Company</li>
         <li>Products</li>
         <li>Offices</li>
         <li>About</li>
         <li>Contact</li>
       </ul>

       <div className="footer_imgs">
            <img  className="f-img1" src={insta} alt=""/>
            <img  className="f-img2" src={pintester} alt=""/>
            <img  className="f-img3" src={whatsapp} alt=""/>
        </div>
        <hr/>
        <div>
           <p>Copyrights@{year}</p>
        </div>
    </div>
  )
}
