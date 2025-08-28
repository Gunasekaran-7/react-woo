import arrow_icon from '../assests/breadcrum_arrow.png';
import './breadcum.css';  
 
export const Breadcum = (props) => {
    const {product} = props ;
     
  return (
    <div className="Breadcum_div">
        <div className="breducum"> 
            HOME <img src={arrow_icon}/> SHOP <img src={arrow_icon}/> {product.category} <img src={arrow_icon}/> {product.name}
        </div>
         
    </div>
  )
}
