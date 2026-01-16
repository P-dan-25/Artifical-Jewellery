import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import bracelet1 from "../assets/bracelet1.avif";
import neck1 from "../assets/neck1.avif";
import ear1 from"../assets/ear1.avif";
import ring1 from "../assets/ring1.avif";

function Footer()
{
    return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row align-items-start text-center text-md-start">
          
          
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3 text-warning">Office Address</h5>
            <p><FaMapMarkerAlt className="me-2" />48 Street, New Delhi, India</p>
            <p><FaPhoneAlt className="me-2" />+012 345 67890</p>
            <p><FaEnvelope className="me-2" />jewellery@lover.com</p>
            
          </div>

          
          <div className="col-md-4 mb-4 d-flex flex-column align-items-center">
            <h5 className="fw-bold mb-3 text-warning">Quick Links</h5>
            <div className="list-unstyled text-center">
              <div><Link to="/" className="text-light text-decoration-none d-block mb-1">Home</Link></div>
              <div><Link to="/about" className="text-light text-decoration-none d-block mb-1">About Us</Link></div>
              <div><Link to="/service" className="text-light text-decoration-none d-block mb-1">Our Services</Link></div>
              <div><Link to="/contact" className="text-light text-decoration-none d-block mb-1">Contact Us</Link></div>
              <div><Link to="/cart" className="text-light text-decoration-none d-block mb-1">Cart</Link></div>
              <div><Link to="/order" className="text-light text-decoration-none d-block mb-1">Orders</Link></div>
            </div>
          </div>

        
          <div className="col-md-4 mb-4 text-md-end text-center">
            <h5 className="fw-bold mb-3 text-warning">Photo Gallery</h5>
            <div className="d-flex flex-wrap justify-content-md-end justify-content-center gap-2">
              {[bracelet1, ring1, ear1, neck1].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="img-thumbnail"
                  width="70"
                  height="70"
                  alt={`bread-${i}`}
                />
              ))}
            </div>
          </div>

        </div>

        <hr className="text-secondary" />
        <p className="text-center m-0">&copy; Artifical-Jewellery | All Rights Reserved</p>
      </div>
    </footer>
  );
}
export default Footer