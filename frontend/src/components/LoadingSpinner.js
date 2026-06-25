import React from 'react';
import { Spinner } from 'react-bootstrap';

const LoadingSpinner = () => (
  <div className="loading-spinner">
    <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
    <p className="mt-3 text-muted">Loading...</p>
  </div>
);

export default LoadingSpinner;