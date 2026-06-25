import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">🎉 EventHub</h5>
            <p className="text-white-50">
              Discover, register, and manage events effortlessly. 
              Your one-stop platform for all event needs.
            </p>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled text-white-50">
              <li><a href="/" className="text-white-50 text-decoration-none">Home</a></li>
              <li><a href="/my-registrations" className="text-white-50 text-decoration-none">My Registrations</a></li>
              <li><a href="/login" className="text-white-50 text-decoration-none">Login</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="text-white-50 mb-1">📧 support@eventhub.com</p>
            <p className="text-white-50">📱 +1 (555) 123-4567</p>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-white-50">
          <small>© {new Date().getFullYear()} EventHub. All rights reserved.</small>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;