import { NavLink ,useNavigate} from "react-router-dom"
import { GiPerpendicularRings } from "react-icons/gi";
import { RiHome7Fill } from "react-icons/ri";
import { FaTruck } from "react-icons/fa";
import { RiCustomerService2Fill } from "react-icons/ri";
import { FaInfoCircle } from "react-icons/fa";
import { FaBoxOpen } from "react-icons/fa";
import { IoCart } from "react-icons/io5";
function Navbar(){
    const navigate=useNavigate()
    return(
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
                <div className="container-fluid">
                    <GiPerpendicularRings className="icon-nav" />
                <NavLink className = "navbar-brand" to ="/"> ARTIFICAL-JEWELLERY </NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav ms-auto">
                    <NavLink className="nav-link" to="/"><RiHome7Fill size={22} style={{marginRight:"8px"}}/> </NavLink>
                    <NavLink className="nav-link" to="/About"><FaInfoCircle size={22} style={{marginRight:"8px"}}/></NavLink>
                    <NavLink className="nav-link" to="/Service"><FaTruck  size={22} style={{marginRight:"8px"}}/></NavLink>
                    <NavLink className="nav-link" to="/Product"><FaBoxOpen size={22} style={{marginRight:"8px"}}/></NavLink>
                    <NavLink className="nav-link" to="/Contact"><RiCustomerService2Fill size={22} style={{marginRight:"8px"}}/></NavLink>
                    
                    
                    </div>
                    <button onClick={()=>navigate("/Cart")} className='btn btn-dark'><IoCart size={22} style={{marginRight:"8px"}} /></button>
                </div>
                </div>
            </nav>
        </div>
    )
}
export default Navbar