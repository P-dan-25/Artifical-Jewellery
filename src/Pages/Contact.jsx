import Banner from "../Components/Banner"
import ContactForm from "../Components/ContactForm"

function Contact ()
{
    const header_text="Contact As"
    return(
        <div>
            <Banner header_text={header_text}/>
            <ContactForm/>
        </div>
    )
}
export default Contact 