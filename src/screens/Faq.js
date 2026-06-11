import React from 'react';
import { Container, Accordion, Row, Col } from 'react-bootstrap';

const Faq = () => {
    return (
        <section className="faq-page bg-light py-5">
            <Container>
                <h2 className="text-center mb-4">Frequently Asked Questions</h2>
                <p className="text-center text-muted mb-5">
                    Find answers to the most common questions about our plant e-commerce platform and diagnosis tools.
                </p>

                <Row className="justify-content-center">
                    <Col md={10}>
                        <Accordion defaultActiveKey="0" flush>
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>What types of plants do you sell?</Accordion.Header>
                                <Accordion.Body>
                                    We offer a wide range of plants, including indoor and outdoor plants, succulents, flowers, herbs, and more. Each plant is carefully curated to help you build your perfect green space.
                                </Accordion.Body>
                            </Accordion.Item>

                            <Accordion.Item eventKey="1">
                                <Accordion.Header>How does the plant diagnosis tool work?</Accordion.Header>
                                <Accordion.Body>
                                    Our plant diagnosis tool helps you identify issues with your plants by analyzing symptoms such as discoloration, wilting, and pests. Simply upload a picture or describe the symptoms, and our tool will provide a diagnosis and solutions.
                                </Accordion.Body>
                            </Accordion.Item>

                            <Accordion.Item eventKey="2">
                                <Accordion.Header>Do you offer plant care tips?</Accordion.Header>
                                <Accordion.Body>
                                    Yes, we provide detailed plant care guides for every plant we sell. You can find these guides on the individual plant pages, which include watering schedules, sunlight requirements, and fertilization tips.
                                </Accordion.Body>
                            </Accordion.Item>

                            <Accordion.Item eventKey="3">
                                <Accordion.Header>What is your return policy?</Accordion.Header>
                                <Accordion.Body>
                                    If you are not satisfied with your plant or if it arrives damaged, you can return it within 14 days for a full refund or replacement. Please make sure to contact our support team with a picture of the issue.
                                </Accordion.Body>
                            </Accordion.Item>

                            <Accordion.Item eventKey="4">
                                <Accordion.Header>How long does shipping take?</Accordion.Header>
                                <Accordion.Body>
                                    Shipping times vary based on your location, but generally, plants are shipped within 3-5 business days. We take great care to ensure your plants arrive in perfect condition, using special packaging to protect them during transit.
                                </Accordion.Body>
                            </Accordion.Item>

                            <Accordion.Item eventKey="5">
                                <Accordion.Header>How can I track my order?</Accordion.Header>
                                <Accordion.Body>
                                    Once your order is shipped, you will receive a tracking number via email. You can use this number to track your plant's journey and see when it will arrive at your door.
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Faq;
