import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const ContactUs = () => {
    return (
        <section className="contact-page bg-light py-5">
            <Container>
                <h2 className="text-center mb-4">Get in Touch</h2>
                <p className="text-center text-muted mb-5">
                    Have questions? We’d love to hear from you. Please fill out the form below and we'll get back to you as soon as possible.
                </p>

                <Row className="justify-content-center">
                    {/* Contact Form */}
                    <Col md={8} lg={6}>
                        <Form className="p-4 rounded shadow-sm bg-white">
                            <Form.Group controlId="formName" className="mb-3">
                                <Form.Label>Your Name</Form.Label>
                                <Form.Control type="text" placeholder="Enter your name" />
                            </Form.Group>

                            <Form.Group controlId="formEmail" className="mb-3">
                                <Form.Label>Your Email</Form.Label>
                                <Form.Control type="email" placeholder="Enter your email" />
                            </Form.Group>

                            <Form.Group controlId="formMessage" className="mb-3">
                                <Form.Label>Your Message</Form.Label>
                                <Form.Control as="textarea" rows={4} placeholder="Write your message" />
                            </Form.Group>

                            <Button variant="success" type="submit" className="w-100">
                                Send Message
                            </Button>
                        </Form>
                    </Col>
                </Row>

                {/* Contact Information & Map */}
                <Row className="mt-5">
                    <Col md={6}>
                        <h4>Our Office</h4>
                        <p>123 Green St, Plant City, USA</p>
                        <p>Email: support@plantcommerce.com</p>
                        <p>Phone: (123) 456-7890</p>
                    </Col>
                    <Col md={6}>
                        {/* Embed Google Map */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354349340833!2d144.9537352158965!3d-37.8172099797517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5772f5f2f0b18f5!2sPlant%20City!5e0!3m2!1sen!2sus!4v1600424449182!5m2!1sen!2sus"
                            width="100%"
                            height="300"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Our Location"
                        ></iframe>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ContactUs;
