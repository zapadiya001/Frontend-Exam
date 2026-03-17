import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await api.get('/appointments/my');
        setAppointments(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  return (
    <div>
      <h2>My Appointments</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="card mt-20">
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Token Number</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(app => (
                  <tr key={app.id}>
                    <td>{app.id}</td>
                    <td>{new Date(app.appointmentDate).toLocaleDateString()}</td>
                    <td>{app.timeSlot}</td>
                    <td><span className={`badge ${app.status}`}>{app.status}</span></td>
                    <td>{app.queueEntry ? app.queueEntry.tokenNumber : '-'}</td>
                  </tr>
                ))}
                {appointments.length === 0 && (
                  <tr><td colSpan="5">No appointments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
