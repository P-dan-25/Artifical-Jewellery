import AboutUs from "../Components/AboutUs"
import Banner from "../Components/Banner"
import OurTeam from "../Components/OurTeam"

function About ()
{
    const header_text="AboutUS"
    return(
        <div>
            <Banner header_text={header_text}/>
            <AboutUs/>
            <OurTeam/>
        </div>
    )
}
export default About