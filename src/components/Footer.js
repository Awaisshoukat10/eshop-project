import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'

function Footer() {
    return (
        <footer className=" text-dark">
            <Container>
                <Row className="py-5">
                    {/* Company Info Section */}
                    <Col md={3}>
                        <h5>Herb Health</h5>
                        <p>
                            Your one-stop shop for all your needs. We provide a wide range of products at the best prices.
                        </p>
                    </Col>

                    {/* Links Section */}
                    <Col md={3}>
                        <h5>Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/about" className="text-dark">About Us</Link></li>
                            <li><Link to="/contact" className="text-dark">Contact Us</Link></li>
                            <li><Link to="/products" className="text-dark">Shop</Link></li>
                        </ul>
                    </Col>

                    {/* Customer Service Section */}
                    <Col md={3}>
                        <h5>Customer Service</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/shipping" className="text-dark">Shipping & Delivery</Link></li>
                            <li><Link to="/returns" className="text-dark">Returns & Refunds</Link></li>
                            <li><Link to="/support" className="text-dark">Support</Link></li>
                            <li><Link to="/privacy" className="text-dark">Privacy Policy</Link></li>
                        </ul>
                    </Col>

                    {/* Social Media Section */}
                    <Col md={3} className='text-dark'>
                        <h5>Follow Us</h5>
                        <ul className="list-unstyled">
                            <li><a href="https://www.facebook.com" className="text-dark"><FaFacebook /> Facebook</a></li>
                            <li><a href="https://www.twitter.com" className="text-dark"><FaTwitter /> Twitter</a></li>
                            <li><a href="https://www.instagram.com" className="text-dark"><FaInstagram /> Instagram</a></li>
                            <li><a href="https://www.linkedin.com" className="text-dark"><FaLinkedin /> LinkedIn</a></li>
                        </ul>
                    </Col>
                </Row>

                {/* Bottom Footer */}
                <Row className="text-center py-3">
                    <Col>
                        <p className="mb-0">Copyright &copy; {new Date().getFullYear()} Herb Health. All Rights Reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}

export default Footer
