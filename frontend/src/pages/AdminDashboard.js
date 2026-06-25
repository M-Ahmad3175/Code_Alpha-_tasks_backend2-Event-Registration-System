import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Table, Button, Badge, Spinner, Nav } from 'react-bootstrap';
import { 
  Calendar, Users, Ticket, TrendingUp, 
  Plus, Edit2, Trash2, BarChart3, List 
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    fetchEvents();
    fetchRegistrations();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/registrations/stats/dashboard');
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to load statistics');
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events?limit=100');
      setEvents(response.data.data);
    } catch (error) {
      toast.error('Failed to load events');
    }
  };

  const fetchRegistrations = async () => {
    try {
      const response = await api.get('/registrations');
      setRegistrations(response.data.data);
    } catch (error) {
      toast.error('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event? All registrations will also be deleted.')) {
      return;
    }

    try {
      await api.delete(`/events/${eventId}`);
      toast.success('Event deleted successfully');
      setEvents(events.filter(e => e._id !== eventId));
      fetchStats();
    } catch (error) {
      toast.error('Failed to delete event');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) return <LoadingSpinner />;

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <Card className={`stat-card border-0 shadow-sm`}>
      <div className="d-flex align-items-center">
        <div className={`stat-icon me-3`} style={{ background: `${color}20`, color: color }}>
          {icon}
        </div>
        <div>
          <h3 className="fw-bold mb-0">{value}</h3>
          <small className="text-muted">{title}</small>
          {subtitle && <div className="text-success small mt-1">{subtitle}</div>}
        </div>
      </div>
    </Card>
  );

  return (
    <Container fluid className="page-container">
      <Row>
        <Col lg={3} className="mb-4">
          <div className="admin-sidebar">
            <h5 className="fw-bold mb-4 px-3">Admin Panel</h5>
            <Nav className="flex-column">
              <Nav.Link 
                className={activeTab === 'stats' ? 'active' : ''}
                onClick={() => setActiveTab('stats')}
              >
                <BarChart3 size={18} className="me-2" />
                Dashboard
              </Nav.Link>
              <Nav.Link 
                className={activeTab === 'events' ? 'active' : ''}
                onClick={() => setActiveTab('events')}
              >
                <Calendar size={18} className="me-2" />
                Manage Events
              </Nav.Link>
              <Nav.Link 
                className={activeTab === 'registrations' ? 'active' : ''}
                onClick={() => setActiveTab('registrations')}
              >
                <List size={18} className="me-2" />
                All Registrations
              </Nav.Link>
            </Nav>
          </div>
        </Col>

        <Col lg={9}>
          {activeTab === 'stats' && stats && (
            <div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Dashboard Overview</h4>
                <Button variant="primary" onClick={() => navigate('/admin/create-event')}>
                  <Plus size={18} className="me-2" />
                  Create Event
                </Button>
              </div>

              <Row className="g-4 mb-4">
                <Col md={6} xl={3}>
                  <StatCard 
                    title="Total Events" 
                    value={stats.totalEvents} 
                    icon={<Calendar size={24} />}
                    color="#0d6efd"
                  />
                </Col>
                <Col md={6} xl={3}>
                  <StatCard 
                    title="Total Users" 
                    value={stats.totalUsers} 
                    icon={<Users size={24} />}
                    color="#198754"
                  />
                </Col>
                <Col md={6} xl={3}>
                  <StatCard 
                    title="Registrations" 
                    value={stats.totalRegistrations} 
                    icon={<Ticket size={24} />}
                    color="#ffc107"
                    subtitle={`+${stats.recentRegistrations} this week`}
                  />
                </Col>
                <Col md={6} xl={3}>
                  <StatCard 
                    title="Upcoming Events" 
                    value={stats.upcomingEvents} 
                    icon={<TrendingUp size={24} />}
                    color="#dc3545"
                  />
                </Col>
              </Row>

              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold mb-4">Events by Category</h5>
                  <Row>
                    {stats.eventsByCategory.map((cat) => (
                      <Col key={cat._id} md={4} className="mb-3">
                        <div className="d-flex justify-content-between align-items-center p-3 bg-light rounded-3">
                          <span className="fw-medium">{cat._id}</span>
                          <Badge bg="primary" pill>{cat.count}</Badge>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Card.Body>
              </Card>
            </div>
          )}

          {activeTab === 'events' && (
            <div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Manage Events</h4>
                <Button variant="primary" onClick={() => navigate('/admin/create-event')}>
                  <Plus size={18} className="me-2" />
                  Add Event
                </Button>
              </div>

              <div className="table-responsive">
                <Table hover>
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Date</th>
                      <th>Category</th>
                      <th>Capacity</th>
                      <th>Available</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event._id}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <img 
                              src={event.image} 
                              alt="" 
                              style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                            />
                            <div>
                              <div className="fw-semibold">{event.title}</div>
                              <small className="text-muted">{event.location}</small>
                            </div>
                          </div>
                        </td>
                        <td>{formatDate(event.date)}<br/><small className="text-muted">{event.time}</small></td>
                        <td><Badge bg="info">{event.category}</Badge></td>
                        <td>{event.capacity}</td>
                        <td>
                          <Badge bg={event.availableSeats > 0 ? 'success' : 'danger'}>
                            {event.availableSeats}
                          </Badge>
                        </td>
                        <td>
                          <Button 
                            variant="outline-primary" 
                            size="sm" 
                            className="me-2"
                            onClick={() => navigate(`/admin/edit-event/${event._id}`)}
                          >
                            <Edit2 size={14} />
                          </Button>
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => handleDeleteEvent(event._id)}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </div>
          )}

          {activeTab === 'registrations' && (
            <div>
              <h4 className="fw-bold mb-4">All Registrations</h4>
              <div className="table-responsive">
                <Table hover>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Event</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg) => (
                      <tr key={reg._id}>
                        <td>
                          <div className="fw-semibold">{reg.userId.name}</div>
                          <small className="text-muted">{reg.userId.email}</small>
                        </td>
                        <td>
                          <div className="fw-semibold">{reg.eventId.title}</div>
                          <small className="text-muted">{reg.eventId.category}</small>
                        </td>
                        <td>{formatDate(reg.registrationDate)}</td>
                        <td>
                          <Badge bg={reg.status === 'Registered' ? 'success' : 'secondary'}>
                            {reg.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;