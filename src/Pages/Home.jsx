import Banner from "../Components/Banner"
import OurFeatures from "../Components/OurFeatures"
import Call from "../Components/Call"
import ProductList from "../Components/ProductList"
function Home()
{
    const header_text="Shine with Elegance – Discover Your Perfect Jewelry "
    return(
        <div>
            <Banner header_text={header_text}/>
            <OurFeatures/>
            <Call/>
            <ProductList/>
        </div>
    )
}
export default Home