import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner, Modal } from 'react-bootstrap';
import { Calendar, MapPin, Clock, Trash2, Ticket } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner';

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await api.get('/registrations/my');
      setRegistrations(response.data.data);
    } catch (error) {
      toast.error('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelClick = (registration) => {
    setSelectedRegistration(registration);
    setShowCancelModal(true);
  };

  const confirmCancel = async () => {
    if (!selectedRegistration) return;

    try {
      setCancelling(true);
      await api.delete(`/registrations/${selectedRegistration._id}`);
      toast.success('Registration cancelled successfully');
      setRegistrations(registrations.filter(r => r._id !== selectedRegistration._id));
      setShowCancelModal(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel registration');
    } finally {
      setCancelling(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="page-container">
      <h2 className="section-title">
        <Ticket className="me-2" size={28} />
        My Registrations
      </h2>

      {registrations.length > 0 ? (
        <Row className="g-4">
          {registrations.map((registration) => (
            <Col key={registration._id} md={6} lg={4}>
              <Card className="border-0 shadow-sm h-100">
                <div className="position-relative">
                  <Card.Img 
                    variant="top" 
                    src={registration.eventId.image} 
                    style={{ height: '180px', objectFit: 'cover' }}
                  />
                  <Badge 
                    bg="success" 
                    className="position-absolute top-0 end-0 m-2"
                  >
                    Registered
                  </Badge>
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold mb-3">
                    {registration.eventId.title}
                  </Card.Title>

                  <div className="event-meta mb-2">
                    <Calendar size={14} />
                    <span>{formatDate(registration.eventId.date)}</span>
                  </div>
                  <div className="event-meta mb-2">
                    <Clock size={14} />
                    <span>{registration.eventId.time}</span>
                  </div>
                  <div className="event-meta mb-3">
                    <MapPin size={14} />
                    <span>{registration.eventId.location}</span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      Registered on {formatDate(registration.registrationDate)}
                    </small>
                  </div>

                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    className="w-100 mt-3"
                    onClick={() => handleCancelClick(registration)}
                  >
                    <Trash2 size={14} className="me-1" />
                    Cancel Registration
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🎫</div>
          <h4>No registrations yet</h4>
          <p className="text-muted">Browse events and register for ones that interest you</p>
          <Button variant="primary" href="/">Browse Events</Button>
        </div>
      )}

      <Modal show={showCancelModal} onHide={() => setShowCancelModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Cancel Registration</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to cancel your registration for:</p>
          <p className="fw-bold">"{selectedRegistration?.eventId.title}"</p>
          <p className="text-muted small">This action cannot be undone.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCancelModal(false)}>
            Keep Registration
          </Button>
          <Button 
            variant="danger" 
            onClick={confirmCancel}
            disabled={cancelling}
          >
            {cancelling ? <Spinner size="sm" className="me-2" /> : null}
            Yes, Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MyRegistrations;