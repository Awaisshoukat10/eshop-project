import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaStar, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaComments } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function AboutUs() {
    return (
        <div>
            {/* Header Section */}
            <section className="about-header bg-success text-light text-center py-5 rounded shadow-lg">
                <Container>
                    <h1>About Our Plant E-Commerce</h1>
                    <p>Your go-to platform for all things plants. From gardening essentials to diagnosing plant issues, we’ve got you covered.</p>
                </Container>
            </section>


            {/* Company Info Section */}
            <section className="company-info py-5">
                <Container>
                    <Row className="text-center">
                        <Col>
                            <h2>Who We Are</h2>
                            <p>
                                We are passionate plant lovers on a mission to bring nature closer to your home.
                                Our goal is to provide high-quality plants, gardening tools, and expert advice
                                to help you grow your dream garden.
                            </p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Reviews/Testimonials Section */}
            <section className="reviews bg-light py-5">
                <Container>
                    <Row className="text-center mb-4">
                        <Col>
                            <h2>What Our Customers Say</h2>
                        </Col>
                    </Row>
                    <Row>
                        {Array.from({ length: 3 }).map((_, idx) => (
                            <Col md={4} key={idx}>
                                <Card className="mb-3">
                                    <Card.Body>
                                        <Card.Title><FaStar className="text-warning" /> Customer {idx + 1}</Card.Title>
                                        <Card.Text>
                                            "I’ve ordered several plants from here and they all arrived in excellent condition! The customer service was exceptional."
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Blog Section */}
            <section className="blogs py-5">
                <Container>
                    <Row className="text-center mb-4">
                        <Col>
                            <h2>Our Latest Blogs</h2>
                        </Col>
                    </Row>
                    <Row>
                        {Array.from({ length: 3 }).map((_, idx) => (
                            <Col md={4} key={idx}>
                                <Card className="mb-3">
                                    <Card.Img variant="top" src={`https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=600+${idx + 1}`} />
                                    <Card.Body>
                                        <Card.Title>How to Grow Healthy Plants {idx + 1}</Card.Title>
                                        <Card.Text>
                                            Learn the best practices for growing and maintaining healthy plants, whether indoors or outdoors.
                                        </Card.Text>
                                        <Link to={`/blog/${idx + 1}`} className="btn btn-success">Read More</Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Chat Support Section */}
            <section className="chat-support bg-success text-light py-5">
                <Container>
                    <Row className="text-center mb-4">
                        <Col>
                            <h2>Chat Support</h2>
                            <p>Need help with diagnosing plant diseases? Chat with our experts for guidance and solutions.</p>
                        </Col>
                    </Row>
                    <Row className="text-center">
                        <Col>
                        
                            <Button variant="light" className="btn-lg" > 
                                <FaComments /> Start Chatting with an Expert
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </section>

          
        </div>
    );
}

export default AboutUs;
