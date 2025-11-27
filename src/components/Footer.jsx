export default function Footer() {
    return (
        <>
            <footer className="bg-dark text-light py-4">
                <div className="container">
                    <div className="row">
                        {/* About Section */}
                        <div className="col-md-4 mb-3">
                            <h5>About Us</h5>
                            <p>
                                Berimbolo Security specializes in security risk assessments, alarm systems, CCTV installations, and 24/7 monitoring. We are committed to providing reliable security solutions.
                            </p>
                        </div>
                        {/* Quick Links */}
                        <div className="col-md-4 mb-3">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><a href="/#aboutus" className="text-light text-decoration-none">About Us</a></li>
                                <li><a href="/#services" className="text-light text-decoration-none">Services</a></li>
                                <li><a href="/#contactus" className="text-light text-decoration-none">Contact Us</a></li>
                                <li><a href="/products" className="text-light text-decoration-none">Products</a></li>
                            </ul>
                        </div>
                        {/* Contact Information */}
                        <div className="col-md-4 mb-3">
                            <h5>Contact Us</h5>
                            <p>
                                <i className="bi bi-geo-alt-fill"></i> 123 Security Lane, Secure City, SC 12345
                            </p>
                            <p>
                                <i className="bi bi-telephone-fill"></i> +1 (234) 567-890
                            </p>
                            <p>
                                <i className="bi bi-envelope-fill"></i> info@berimbolosecurity.com
                            </p>
                            {/* Social Media */}
                            <div>
                                <a href="#" className="text-light me-3"><i className="bi bi-facebook"></i></a>
                                <a href="#" className="text-light me-3"><i className="bi bi-twitter"></i></a>
                                <a href="#" className="text-light me-3"><i className="bi bi-instagram"></i></a>
                                <a href="#" className="text-light"><i className="bi bi-linkedin"></i></a>
                            </div>
                        </div>
                    </div>
                    <hr className="border-light" />
                    <div className="text-center">
                        <p className="mb-0">&copy; 2025 Berimbolo Security. All rights reserved.</p>
                    </div>
                </div>
            </footer>

        </>
    )
}