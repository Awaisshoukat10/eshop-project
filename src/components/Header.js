import React from 'react';
import { Nav, Navbar, Container, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import SearchBox from './SearchBox';
import { logout } from '../actions/userActions';

function Header() {
    const userLogin = useSelector(state => state.userLogin);
    const { userInfo } = userLogin;

    const dispatch = useDispatch();

    const logoutHandler = () => {
        dispatch(logout());
    };

    return (
        <header>
            <Navbar expand="lg" className="bg-success" collapseOnSelect>
                <Container>
                    <LinkContainer to='/'>
                        <Navbar.Brand className="text-uppercase text-white font-weight-bold">
                            Herb Health
                        </Navbar.Brand>
                    </LinkContainer>

                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <SearchBox />

                        <Nav className="ml-auto">
                            <LinkContainer to='/cart'>
                                <Nav.Link className="text-white">
                                    <i className='fas fa-shopping-cart'></i> Cart
                                </Nav.Link>
                            </LinkContainer>

                            <LinkContainer to='/chat'>
                                <Nav.Link className="text-white">
                                    <i className='fas fa-comments'></i> Chat
                                </Nav.Link>
                            </LinkContainer>

                            {userInfo ? (
                                <NavDropdown title={<span className="text-white">{userInfo.name}</span>} id="username">
                                    <LinkContainer to='/profile'>
                                        <NavDropdown.Item style={{ color: '#fff' }}>Profile</NavDropdown.Item>
                                    </LinkContainer>
                                    <NavDropdown.Item onClick={logoutHandler}>
                                        Log out
                                    </NavDropdown.Item>
                                </NavDropdown>
                            ) : (
                                <LinkContainer to='/login'>
                                    <Nav.Link className="text-white">
                                        <i className='fas fa-user'></i> Login
                                    </Nav.Link>
                                </LinkContainer>
                            )}

                            {userInfo && userInfo.isAdmin && (
                                <NavDropdown title={<span className="text-white">Admin</span>} id="adminmenu">
                                    <LinkContainer to='/admin/userList'>
                                        <NavDropdown.Item style={{ color: '#fff' }}>Users</NavDropdown.Item>
                                    </LinkContainer>
                                    <LinkContainer to='/admin/productsList'>
                                        <NavDropdown.Item style={{ color: '#fff' }}>Products</NavDropdown.Item>
                                    </LinkContainer>
                                    <LinkContainer to='/admin/orderList'>
                                        <NavDropdown.Item style={{ color: '#fff' }}>Orders</NavDropdown.Item>
                                    </LinkContainer>
                                </NavDropdown>
                            )}

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
}

export default Header;
