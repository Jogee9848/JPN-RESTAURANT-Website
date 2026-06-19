import { useState } from 'react';
import axios from 'axios';

const Reservation = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    reservationDate: '',
    reservationTime: '',
    numberOfGuests: 2
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Processing your reservation...' });
    
    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/reservations`, formData);
      setStatus({ type: 'success', message: 'Reservation confirmed successfully!' });
      setFormData({
        customerName: '', customerEmail: '', customerPhone: '',
        reservationDate: '', reservationTime: '', numberOfGuests: 2
      });
    } catch (error) {
      console.error('Reservation error:', error);
      setStatus({ type: 'error', message: 'Failed to make reservation. Please try again.' });
    }
  };

  return (
    <div className="container page-section" style={{ maxWidth: '800px' }}>
      <div className="glass-panel">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Book a Table</h2>
        
        {status.message && (
          <div style={{ 
            padding: '1rem', 
            marginBottom: '2rem', 
            borderRadius: '8px',
            backgroundColor: status.type === 'success' ? 'rgba(34, 197, 94, 0.2)' : 
                             status.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)',
            color: status.type === 'success' ? '#4ade80' : 
                   status.type === 'error' ? '#f87171' : '#60a5fa'
          }}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input type="tel" name="customerPhone" value={formData.customerPhone} onChange={handleChange} className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Number of Guests</label>
              <input type="number" name="numberOfGuests" value={formData.numberOfGuests} onChange={handleChange} min="1" max="20" className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" name="reservationDate" value={formData.reservationDate} onChange={handleChange} className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Time</label>
              <input type="time" name="reservationTime" value={formData.reservationTime} onChange={handleChange} className="form-input" required />
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%', maxWidth: '300px' }} disabled={status.type === 'loading'}>
              {status.type === 'loading' ? 'Processing...' : 'Confirm Reservation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Reservation;
