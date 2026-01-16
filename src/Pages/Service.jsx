import Banner from "../Components/Banner"
import OurFeatures from "../Components/OurFeatures"
import OurServices from "../Components/OurServices"

function Service()
{
    const header_text="Services"
    return(
        <div>
            <Banner header_text={header_text} />
            <OurFeatures/>
            <OurServices/>
        </div>
    )
}
export default Service