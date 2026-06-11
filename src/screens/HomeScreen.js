import React, { useState, useEffect } from 'react'
import products from '../products'
import { Container, Row, Col } from 'react-bootstrap';
import { FaRocket, FaSyncAlt, FaCreditCard, FaGift, FaHeadset } from 'react-icons/fa'; // Font Awesome icons
import Product from '../components/Product'
import Loader from '../components/Loader'
import Message from '../components/Message'
import ProductCarousel from '../components/ProductCarousel'

import Paginate from '../components/Paginate'

import { useDispatch, useSelector } from 'react-redux'
import { listProducts } from '../actions/productActions'


function HomeScreen({ history }) {

    const dispatch = useDispatch()
    const productList = useSelector(state => state.productList)
    const { error, loading, products, page, pages } = productList


    let keyword = history.location.search

    useEffect(() => {
        dispatch(listProducts(keyword))

    }, [dispatch, keyword])
    const services = [
        {
            image: 'https://baghbani.pk/wp-content/uploads/2022/06/Lawn.png',
            title: 'Lawn Decoration & Landscaping',
            description: 'The best high-quality landscaping services in your area and garden services at a reasonable price.',
        },
        {
            image: 'https://baghbani.pk/wp-content/uploads/2022/06/Tools.png',
            title: 'Gardening Tools',
            description: 'The best online gardening tool and other accessories in your area at a reasonable price.',
        },
        {
            image: 'https://baghbani.pk/wp-content/uploads/2022/06/Seeds.png',
            title: 'Seeds Supply',
            description: 'The best vegetable seeds, flower seeds, and all plant seeds in your area at a reasonable price.',
        },
        {
            image: 'https://baghbani.pk/wp-content/uploads/2022/06/GreenNet.png',
            title: 'Green Net',
            description: 'The high-quality green net solution for your plants to save them from weather disturbances.',
        },
        {
            image: 'https://baghbani.pk/wp-content/uploads/2022/06/Delivery.png',
            title: 'Plants at your doorstep',
            description: 'Pakistani’s No 1 online plant nursery providing all plant and gardening services at your doorstep.',
        },
        {
            image: 'https://baghbani.pk/wp-content/uploads/2022/06/Rental.png',
            title: 'Rental Plants',
            description: 'Best rental indoor plants, outdoor plants in pots, and containers are available at our store.',
        },
    ];


    return (
        <div>

            {(!keyword || keyword.startsWith('?keyword=&page')) && (
                <div>
                    <h1>Top Rated Products</h1>
                    <ProductCarousel />
                </div>
            )
            }
            {/* section  */}
            <section className="services-section py-5 bg-white d-flex justify-content-center align-items-center">
                <Container>
                    <Row className="text-center justify-content-between">
                        <Col md={2} className="service-item p-4 m-2 rounded shadow-sm">
                            <FaRocket size={40} style={{ color: '#7db86e' }} />
                            <h5 className="mt-3">Home Delivery</h5>
                            <p>Delivery service in all cities</p>
                        </Col>

                        <Col md={2} className="service-item p-4 m-2 rounded shadow-sm">
                            <FaSyncAlt size={40} style={{ color: '#7db86e' }} />
                            <h5 className="mt-3">Immediate Return</h5>
                            <p>If plants have problems</p>
                        </Col>

                        <Col md={2} className="service-item p-4 m-2 rounded shadow-sm">
                            <FaCreditCard size={40} style={{ color: '#7db86e' }} />
                            <h5 className="mt-3">Easy Payment</h5>
                            <p>Using Paypal</p>
                        </Col>

                        <Col md={2} className="service-item p-4 m-2 rounded shadow-sm">
                            <FaGift size={40} style={{ color: '#7db86e' }} />
                            <h5 className="mt-3">Site Visits</h5>
                            <p>Paid on-demand visits</p>
                        </Col>

                        <Col md={2} className="service-item p-4 m-2 rounded shadow-sm">
                            <FaHeadset size={40} style={{ color: '#7db86e' }} />
                            <h5 className="mt-3">24/7 Support</h5>
                            <p>Dedicated support</p>
                        </Col>
                    </Row>
                </Container>
            </section>


            <h1>Latest Products</h1>

            {loading ? <Loader />
                : error ? <Message variant='danger'>{error}</Message>
                    :
                    <div>
                        <Row>
                            {!products.length == 0 ? (products.map(product => (
                                <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                                    <Product product={product} />
                                </Col>
                            )))
                                : (
                                    <Message variant='info'>No results found</Message>
                                )
                            }


                        </Row>

                        {/* <Paginate page={page} pages={pages} keyword={keyword} /> */}
                    </div>

            }
            <section className="py-5">
                <Container>
                    <h2 className="text-center mb-5">Services</h2>
                    <Row>
                        {services.map((service, index) => (
                            <Col key={index} md={4} className="text-center mb-4">
                                <div className="service-item p-4 rounded shadow-sm" style={{ transition: 'transform 0.3s', backgroundColor: '#f9f9f9' }}>
                                    <div className="service-img mb-3">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="rounded-circle"
                                            style={{ width: '120px', height: '120px', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                                        />
                                    </div>
                                    <h5>{service.title}</h5>
                                    <p>{service.description}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>


        </div>

    )
}

export default HomeScreen
