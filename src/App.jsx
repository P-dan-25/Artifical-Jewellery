import { Routes,Route } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Product from "./Pages/Product"
import Cart from "./Pages/Cart"
import Order from "./Pages/Order"
import Service from "./Pages/Service"
import Footer from "./Components/Footer"
function App()
{
  return(
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path="/service" element={<Service/>}/>
         <Route path='/product' element={<Product/>}/>
        
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path="/Order" element={<Order/>}/>


      </Routes>
      <Footer/>

    </div>
  )
}
export default App