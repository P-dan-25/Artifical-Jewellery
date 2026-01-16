import { NavLink } from "react-router-dom"
function Banner({header_text})
{
    
    return(
        <div  className="Banner">
            <div className="Banner-text">
                <h1>{header_text}</h1>
                <p>"At Sparkle Jewelers, we believe every piece of jewelry tells a story — of love, beauty, and timeless elegance."</p>
            <div>
                <NavLink to="/product" className="btn-order">Order Now</NavLink>
            </div>
           </div> 
        </div>
    )
}
export default Banner