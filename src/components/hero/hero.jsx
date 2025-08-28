import'./hero.css';
import Hand from '../assests/hand-icon.png';
import Model from '../assests/model.png';
import Arrow from '../assests/icons8-right-arrow-48.png';
export const Hero = () => {
  return (
    <div className="hero">
        <div className="hero-left">
            <h1 className="hand-h1" >NEEW ARRIVALS ONLY</h1>
            <div className="hand-hand-icon">
            <p>New</p>
            <img src={Hand} alt="Hand Icon" className="hand-icon"/>
            </div>
            <p>Collection For everyone</p>
            <div className="hero-latest-btn">
            <div>Latest Collection</div>
            <img src={Arrow} alt="arrow" />
            </div>
        </div>

        <div className="hero-right">
            <img src={Model} alt="model" />
        </div>
    </div>

  )
}
