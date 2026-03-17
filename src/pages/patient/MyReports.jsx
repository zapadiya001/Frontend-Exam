import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/reports/my');
        setReports(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <div>
      <h2>My Reports</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="card mt-20">
          {reports.length === 0 ? (
            <p>No reports found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {reports.map(r => (
                <div key={r.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '4px' }}>
                  <p><strong>Appointment Date:</strong> {new Date(r.appointment.appointmentDate).toLocaleDateString()}</p>
                  <p><strong>Doctor:</strong> {r.doctor.name}</p>
                  <p><strong>Diagnosis:</strong> {r.diagnosis}</p>
                  <p><strong>Test Recommended:</strong> {r.testRecommended}</p>
                  <p><strong>Remarks:</strong> {r.remarks}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyReports;
