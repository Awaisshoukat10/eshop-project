import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Product from '../components/Product'
import Loader from '../components/Loader'
import Message from '../components/Message'
import Paginate from '../components/Paginate'
import { listProducts } from '../actions/productActions'

function AllProductsScreen({ history }) {
    const dispatch = useDispatch()

    // Get the product list from Redux state
    const productList = useSelector((state) => state.productList)
    const { loading, error, products, page, pages } = productList

    // Get query params (for pagination)
    let keyword = history.location.search

    useEffect(() => {
        // Fetch products with keyword (this includes the page number for pagination)
        dispatch(listProducts(keyword))
    }, [dispatch, keyword])

    return (
        <div>
            <h1>All Products</h1>
            {loading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error}</Message>
            ) : (
                <div>
                    <Row>
                        {products.map((product) => (
                            <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                                <Product product={product} />
                            </Col>
                        ))}
                    </Row>

                    {/* Pagination component for 15 products per page */}
                    <Paginate page={page} pages={pages} keyword={keyword} />
                </div>
            )}
        </div>
    )
}

export default AllProductsScreen
