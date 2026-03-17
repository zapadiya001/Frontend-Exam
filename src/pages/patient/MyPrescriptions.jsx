import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const MyPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const response = await api.get('/prescriptions/my');
        setPrescriptions(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPrescriptions();
  }, []);

  return (
    <div>
      <h2>My Prescriptions</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="card mt-20">
          {prescriptions.length === 0 ? (
            <p>No prescriptions found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {prescriptions.map(p => (
                <div key={p.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '4px' }}>
                  <p><strong>Appointment Date:</strong> {new Date(p.appointment.appointmentDate).toLocaleDateString()}</p>
                  <p><strong>Doctor:</strong> {p.doctor.name}</p>
                  <p><strong>Notes:</strong> {p.notes}</p>
                  <div style={{ marginTop: '10px' }}>
                    <strong>Medicines:</strong>
                    <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
                      {p.medicines.map((m, idx) => (
                        <li key={idx}>
                          {m.name} - {m.dosage} ({m.duration})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyPrescriptions;
