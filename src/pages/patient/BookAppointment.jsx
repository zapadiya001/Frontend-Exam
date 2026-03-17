import React, { useState } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

const BookAppointment = () => {
  const [appointmentDate, setAppointmentDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/appointments', { appointmentDate, timeSlot });
      alert('Appointment booked successfully!');
      navigate('/patient');
    } catch (err) {
      alert('Failed to book appointment: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Book Appointment</h2>
      <div className="card mt-20" style={{ maxWidth: '500px' }}>
        <form onSubmit={handleBook}>
          <div className="form-group">
            <label>Date (YYYY-MM-DD)</label>
            <input 
              type="date" 
              value={appointmentDate} 
              onChange={e => setAppointmentDate(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Time Slot</label>
            <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} required>
              <option value="" disabled>Select a slot</option>
              <option value="09:00-09:30">09:00 AM - 09:30 AM</option>
              <option value="09:30-10:00">09:30 AM - 10:00 AM</option>
              <option value="10:00-10:15">10:00 AM - 10:15 AM</option>
              <option value="10:30-11:00">10:30 AM - 11:00 AM</option>
              <option value="11:00-11:30">11:00 AM - 11:30 AM</option>
            </select>
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Booking...' : 'Book Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
