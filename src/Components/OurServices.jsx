import jewellery1 from '../assets/jewellery1.avif'
import jewellery2 from '../assets/jewellery2.avif'
function OurServices()
{
    return(
        <div className="container mt-5">
            <div className="row">
                <div className="col-lg-6">
                    <h3>What Do WE Offer For You?</h3>
                    <p>At Artifical-Jewellery, we offer a stunning collection of finely crafted jewellery designed to add elegance to every occasion.
                        From timeless gold and silver pieces to modern diamond and gemstone designs, we bring you quality and craftsmanship you can trust.
                        Our catalogue includes rings, necklaces, earrings, bangles, bridal sets, and custom-made jewellery tailored to your unique style.
                        We ensure authenticity, purity, and exceptional detailing in every piece you choose.
                        Whether it’s for daily wear, gifting, or a special celebration, we have jewellery that makes every moment sparkle.</p>
                         <div className="row">
                            <div className="col-lg-6">
                                <h4>Quality Product</h4>
                                <p>“Crafted with uncompromising quality for a refined experience.”</p>
                            </div>
                            <div className="col-lg-6">
                                <h4>Custom Product</h4>
                                <p>“Made for you, exactly the way you imagine.”</p>
                            </div>
                         </div>
                         <div className="row">
                            <div className="col-lg-6">
                                <h4>Online Order</h4>
                                <p>“Convenient online ordering — your favorite treats delivered fresh to your door.”</p>
                            </div>
                            <div className="col-lg-6">
                                <h4>Home Delivery</h4>
                                <p>“Your favourites are just a tap away — order online and get it delivered fast!”</p>
                            </div>
                         </div>
                </div>
                <div className="col-lg-6">
                    <div className="row gy-3">
                        <div className='col-lg-6'>
                            <img src={jewellery1} alt='' className='img-flud'/>
                        </div>
                        <div className='col-lg-6'>
                            <img src={jewellery2} alt='' className='img-flud'/>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default OurServices