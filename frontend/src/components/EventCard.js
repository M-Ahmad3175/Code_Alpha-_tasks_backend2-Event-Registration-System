import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getSeatsClass = () => {
    if (event.availableSeats === 0) return 'seats-full';
    if (event.availableSeats <= event.capacity * 0.2) return 'seats-limited';
    return 'seats-available';
  };

  const getSeatsText = () => {
    if (event.availableSeats === 0) return 'Sold Out';
    if (event.availableSeats <= event.capacity * 0.2) return `${event.availableSeats} spots left`;
    return `${event.availableSeats} seats available`;
  };

  return (
    <Card className="event-card h-100 shadow-sm">
      <div className="img-wrapper position-relative">
        <Card.Img variant="top" src={event.image} alt={event.title} />
        <Badge className="category-badge text-dark">
          {event.category}
        </Badge>
        <div className={`seats-badge position-absolute ${getSeatsClass()}`} 
             style={{ top: '12px', right: '12px' }}>
          {getSeatsText()}
        </div>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold mb-2" style={{ fontSize: '1.1rem' }}>
          {event.title}
        </Card.Title>
        <Card.Text className="text-muted mb-3" style={{ 
          fontSize: '0.9rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {event.description}
        </Card.Text>

        <div className="mt-auto">
          <div className="event-meta mb-2">
            <Calendar size={14} />
            <span>{formatDate(event.date)} at {event.time}</span>
          </div>
          <div className="event-meta mb-3">
            <MapPin size={14} />
            <span>{event.location}</span>
          </div>

          <Button 
            variant="primary" 
            className="w-100"
            onClick={() => navigate(`/events/${event._id}`)}
            disabled={event.availableSeats === 0}
          >
            {event.availableSeats === 0 ? 'Sold Out' : 'View Details'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default EventCard;