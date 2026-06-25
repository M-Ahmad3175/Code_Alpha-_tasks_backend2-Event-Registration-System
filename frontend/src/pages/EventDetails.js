import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Card, Spinner } from 'react-bootstrap';
import { Calendar, MapPin, Clock, Users, User, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-toastify';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEventDetails();
    if (user) {
      checkRegistration();
    }
  }, [id, user]);

  const fetchEventDetails = async () => {
    try {
      const response = await api.get(`/events/${id}`);
      setEvent(response.data.data);
    } catch (error) {
      toast.error('Failed to load event details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const checkRegistration = async () => {
    try {
      const response = await api.get('/registrations/my');
      const registrations = response.data.data;
      const registered = registrations.some(reg => reg.eventId._id === id);
      setIsRegistered(registered);
    } catch (error) {
      console.error('Failed to check registration status');
    }
  };

  const handleRegister = async () => {
    if (!user) {
      toast.info('Please login to register for this event');
      navigate('/login');
      return;
    }

    try {
      setRegistering(true);
      await api.post('/registrations', { eventId: id });
      toast.success('Successfully registered for the event!');
      setIsRegistered(true);
      fetchEventDetails();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <Container className="page-container text-center py-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!event) return null;

  return (
    <Container className="page-container">
      <Button 
        variant="outline-secondary" 
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} className="me-2" />
        Back
      </Button>

      <Row>
        <Col lg={8}>
          <div className="position-relative mb-4">
            <img 
              src={event.image} 
              alt={event.title}
              className="w-100 rounded-4"
              style={{ height: '400px', objectFit: 'cover' }}
            />
            <Badge 
              className="position-absolute top-0 start-0 m-3 px-3 py-2"
              bg="light" 
              text="dark"
              style={{ fontSize: '0.9rem' }}
            >
              {event.category}
            </Badge>
          </div>

          <h1 className="fw-bold mb-3">{event.title}</h1>

          <div className="d-flex flex-wrap gap-4 mb-4 text-muted">
            <div className="d-flex align-items-center gap-2">
              <Calendar size={18} />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Clock size={18} />
              <span>{event.time}</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <MapPin size={18} />
              <span>{event.location}</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <User size={18} />
              <span>By {event.organizer}</span>
            </div>
          </div>

          <Card className="border-0 shadow-sm mb-4">
            <Card.Body>
              <h5 className="fw-bold mb-3">About This Event</h5>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                {event.description}
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm sticky-top" style={{ top: '90px' }}>
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-4">Registration</h5>

              <div className="d-flex align-items-center gap-2 mb-3">
                <Users size={20} className="text-primary" />
                <div>
                  <div className="fw-semibold">{event.availableSeats} / {event.capacity}</div>
                  <small className="text-muted">Seats available</small>
                </div>
              </div>

              <div className="progress mb-4" style={{ height: '8px' }}>
                <div 
                  className="progress-bar bg-primary" 
                  style={{ 
                    width: `${((event.capacity - event.availableSeats) / event.capacity) * 100}%` 
                  }}
                />
              </div>

              {isRegistered ? (
                <div className="text-center p-3 bg-success bg-opacity-10 rounded-3">
                  <div className="text-success fw-bold mb-1">✅ Registered!</div>
                  <small className="text-muted">You're all set for this event</small>
                </div>
              ) : event.availableSeats === 0 ? (
                <Button variant="secondary" className="w-100" disabled>
                  Sold Out
                </Button>
              ) : (
                <Button 
                  variant="primary" 
                  className="w-100"
                  onClick={handleRegister}
                  disabled={registering}
                >
                  {registering ? (
                    <Spinner size="sm" className="me-2" />
                  ) : null}
                  Register Now
                </Button>
              )}

              <small className="text-muted d-block mt-3 text-center">
                Free registration • Cancel anytime
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default EventDetails;