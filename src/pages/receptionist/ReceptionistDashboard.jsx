import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ReceptionistDashboard = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchQueue = async (selectedDate) => {
    setLoading(true);
    try {
      const response = await api.get(`/queue?date=${selectedDate}`);
      setQueue(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue(date);
  }, [date]);

  const updateStatus = async (id, status) => {
    try {
      const response = await api.patch(`/queue/${id}`, { status });
      // update local state
      setQueue(prev => prev.map(q => q.id === id ? { ...q, ...response.data } : q));
    } catch (err) {
      alert('Failed to update status: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <h2>Daily Queue Management</h2>

      <div className="card mt-20 d-flex gap-10 align-items-center" style={{ alignItems: 'center' }}>
        <label style={{ fontWeight: 'bold' }}>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button className="btn" onClick={() => fetchQueue(date)} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="card">
        {loading && queue.length === 0 ? (
          <p>Loading...</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Patient Name</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.map(q => (
                  <tr key={q.id}>
                    <td>{q.tokenNumber}</td>
                    <td>{q.appointment?.patient?.name || 'N/A'}</td>
                    <td>{q.appointment?.timeSlot || 'N/A'}</td>
                    <td><span className={`badge ${q.status}`}>{q.status}</span></td>
                    <td>
                      {q.status === 'waiting' && (
                        <div className="d-flex gap-10">
                          <button className="btn" style={{ padding: '5px 10px', fontSize: '14px' }} onClick={() => updateStatus(q.id, 'in-progress')}>Start</button>
                          <button className="btn" style={{ padding: '5px 10px', fontSize: '14px', backgroundColor: '#e74c3c' }} onClick={() => updateStatus(q.id, 'skipped')}>Skip</button>
                        </div>
                      )}
                      {(q.status === 'in_progress' || q.status === 'in-progress') && (
                        <button className="btn" style={{ padding: '5px 10px', fontSize: '14px', backgroundColor: '#2ecc71' }} onClick={() => updateStatus(q.id, 'done')}>Mark Done</button>
                      )}
                      {q.status === 'done' || q.status === 'skipped' ? '-' : null}
                    </td>
                  </tr>
                ))}
                {queue.length === 0 && !loading && (
                  <tr><td colSpan="5">No queue entries for selected date.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
