function ContactForm()
{
    return(
        <div className="container mt-5">
            <h3 className="text-center">If You Have Any Query
                .<br/>Please Contact US</h3>
                <p className="text-center">We’re here to help you find the perfect piece that matches your style and occasion.
                    Whether you need assistance with product details, custom jewellery orders, or bridal consultation, our team is ready to guide you.
                    Reach out to us for inquiries, price details, or to book an appointment with our jewellery experts.
                    Fill out the contact form or connect with us via phone or email — we’ll respond at the earliest.
                    Visit our store to explore our exclusive collections and experience luxury in person.
                    Your trust and satisfaction inspire us to craft jewellery that shines with elegance.</p>
                    <div>
                        <form>
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="my-3">
                                        <input type="text " placeholder="Your Name" className="form-control"/>
                                    </div>
                                </div>
                                 <div className="col-lg-6">
                                    <div className="my-3">
                                        <input type="text " placeholder="Your Email" className="form-control"/>
                                    </div>
                                </div>
                                 
                                    <div className="my-3">
                                        <input type="text " placeholder="Subject" className="form-control"/>
                                    </div>
                                
                                    <div className="my-3">
                                        <textarea rows ="5" className="form-control" placeholder="Message">    
                                        </textarea>
                                    </div>
                                    <div className="my-3">
                                    <div className="d-grid gap-2 col-2 mx-auto">
                                         <button className="btn btn-dark" type="Submit">Send Message</button>
                                         </div>
                                         </div>
                                

                            </div>
                        </form>
                    </div>


        </div>
    )
}
export default ContactForm