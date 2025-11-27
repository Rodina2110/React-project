export default function Home() {
    const navigateToProducts = () => {
        window.location.href = "/products";
    };

    return (
        <>
            {/* About Us */}
            <section id="aboutus" className="py-5">
                <h2 className="text-light text-center m-4">About Us</h2>
                <div className="container rounded-3 bg-light bg-opacity-75 p-4">
                    <p className="text-center">
                        Berimbolo Security provides services like security risk assessments, the sale and installation of alarm systems and CCTV cameras, and 24/7 monitoring. The company wants its new website to tell customers about their services and products, help customers contact them, and work well on both mobile and desktop devices.
                    </p>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="py-5 bg-secondary">
                <h2 className="text-light text-center mb-4">Services</h2>
                <div className="container-lg justify-content-center row row-cols-md-2 row-cols-md-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {/* Card 1 */}
                    <div className="col">
                        <div className="curs card h-100 bg-dark text-light">
                            <img
                                src="/images/DSC4029.jpg"
                                alt="Security Risk Assessments"
                                className="card-img-top img-fluid"
                                style={{ objectFit: "cover", height: "200px" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Security Risk Assessments</h5>
                                <p className="card-text">
                                    We will help you assess the potential risks associated with your business operations.
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="col">
                        <div className="curs card h-100 bg-dark text-light">
                            <img
                                src="/images/OIP.jpg"
                                alt="Alarm System Installation"
                                className="card-img-top img-fluid"
                                style={{ objectFit: "cover", height: "200px" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Alarm System Installation</h5>
                                <p className="card-text">
                                    We will help you install a high-quality, reliable alarm system that meets your needs.
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="col" onClick={navigateToProducts}>
                        <div className="curs card h-100 bg-dark text-light">
                            <img
                                src="/images/R.jpg"
                                alt="Products"
                                className="card-img-top img-fluid"
                                style={{ objectFit: "cover", height: "200px" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Products</h5>
                                <p className="card-text">
                                    Explore our range of high-quality, reliable products tailored to your security needs.
                                </p>
                                <strong>click to see products</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Us */}
            <section id="contactus" className="py-5 bg-light">
                <div className="container">
                    <h2 className="text-center mb-4">Contact Us</h2>
                    <form className="row g-3">
                        <div className="col-md-6">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input type="text" id="name" className="form-control" placeholder="Your Name" />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="phone" className="form-label">Phone Number</label>
                            <input type="text" id="phone" className="form-control" placeholder="Your Phone Number" />
                        </div>
                        <div className="col-12">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea id="message" className="form-control" rows="4" placeholder="Your Message"></textarea>
                        </div>
                        <div className="col-12 text-center">
                            <button type="submit" className="btn btn-warning">Send</button>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
}
