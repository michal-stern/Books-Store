import React from 'react';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { logout } from '../../store/userSlice';

const NavbarComponent = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.user.currentUser);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/');
  };

  if (!user) return null;

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top" dir="rtl">
      <Container>
        <Navbar.Brand onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
          חנות הספרים שלי 📚
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link onClick={() => navigate('/home')}>דף הבית</Nav.Link>
            <Nav.Link onClick={() => navigate('/products')}>מוצרים</Nav.Link>
            <Nav.Link onClick={() => navigate('/profile')}>פרופיל</Nav.Link>
            <Nav.Link onClick={() => navigate('/cart')} className="d-flex align-items-center">
              הסל שלי
              <Badge bg="light" text="dark" className="me-1">
                {cartItems.length}
              </Badge>
            </Nav.Link>
          </Nav>

          <Navbar.Text className="ms-3">
            שלום, <strong>{user.name}</strong>
          </Navbar.Text>
          <Button variant="outline-light" onClick={logoutHandler}>
            התנתק
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>

  );
};

export default NavbarComponent;
