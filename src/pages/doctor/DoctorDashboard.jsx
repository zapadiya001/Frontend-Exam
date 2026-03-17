import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AddPrescriptionReportModal = ({ appointmentId, onClose, onAdded }) => {
  const [activeTab, setActiveTab] = useState('prescription');
  
  // Prescription state
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);
  const [notes, setNotes] = useState('');
  
  // Report state
  const [diagnosis, setDiagnosis] = useState('');
  const [testRecommended, setTestRecommended] = useState('');
  const [remarks, setRemarks] = useState('');

  const [loading, setLoading] = useState(false);

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', duration: '' }]);
  };

  const handleMedicineChange = (index, field, value) => {
    const newMeds = [...medicines];
    newMeds[index][field] = value;
    setMedicines(newMeds);
  };

  const handlePrescriptionSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/prescriptions/${appointmentId}`, { medicines, notes });
      alert('Prescription added successfully!');
      onAdded();
    } catch (err) {
      alert('Failed to add prescription: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/reports/${appointmentId}`, { diagnosis, testRecommended, remarks });
      alert('Report added successfully!');
      onAdded();
    } catch (err) {
      alert('Failed to add report: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
      <div className="card" style={{ width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="d-flex justify-between" style={{ alignItems: 'center' }}>
          <h3>Add Prescription / Report</h3>
          <button className="btn" style={{ background: '#e74c3c' }} onClick={onClose}>X</button>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button className="btn" style={{ flex: 1, background: activeTab === 'prescription' ? '#2980b9' : '#3498db' }} onClick={() => setActiveTab('prescription')}>Prescription</button>
          <button className="btn" style={{ flex: 1, background: activeTab === 'report' ? '#2980b9' : '#3498db' }} onClick={() => setActiveTab('report')}>Report</button>
        </div>

        {activeTab === 'prescription' && (
          <form onSubmit={handlePrescriptionSubmit}>
            <div className="form-group">
              <label>Notes</label>
              <textarea 
                value={notes} 
                onChange={e => setNotes(e.target.value)} 
                style={{ width: '100%', padding: '10px', minHeight: '80px' }} 
              />
            </div>
            
            <label>Medicines</label>
            {medicines.map((med, index) => (
              <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                <input placeholder="Name" value={med.name} onChange={e => handleMedicineChange(index, 'name', e.target.value)} required />
                <input placeholder="Dosage" value={med.dosage} onChange={e => handleMedicineChange(index, 'dosage', e.target.value)} required />
                <input placeholder="Duration" value={med.duration} onChange={e => handleMedicineChange(index, 'duration', e.target.value)} required />
              </div>
            ))}
            <button type="button" className="btn" style={{ background: '#2ecc71', marginBottom: '15px' }} onClick={addMedicine}>+ Add Medicine</button>
            
            <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>Save Prescription</button>
          </form>
        )}

        {activeTab === 'report' && (
          <form onSubmit={handleReportSubmit}>
            <div className="form-group">
              <label>Diagnosis</label>
              <input value={diagnosis} onChange={e => setDiagnosis(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Test Recommended</label>
              <input value={testRecommended} onChange={e => setTestRecommended(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Remarks</label>
              <textarea 
                value={remarks} 
                onChange={e => setRemarks(e.target.value)} 
                style={{ width: '100%', padding: '10px', minHeight: '80px' }} 
              />
            </div>
            <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>Save Report</button>
          </form>
        )}

      </div>
    </div>
  );
};

const DoctorDashboard = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const response = await api.get('/doctor/queue');
      setQueue(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  return (
    <div>
      <h2>Doctor's Queue (Today)</h2>
      
      {selectedAppointmentId && (
        <AddPrescriptionReportModal 
          appointmentId={selectedAppointmentId} 
          onClose={() => setSelectedAppointmentId(null)} 
          onAdded={() => {
            setSelectedAppointmentId(null);
            fetchQueue();
          }} 
        />
      )}

      <div className="card mt-20">
        <button className="btn" onClick={fetchQueue} style={{ marginBottom: '15px' }}>Refresh Queue</button>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Token Number</th>
                  <th>Patient Name</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.map(q => (
                  <tr key={q.id}>
                    <td>{q.tokenNumber}</td>
                    <td>{q.patientName}</td>
                    <td><span className={`badge ${q.status}`}>{q.status}</span></td>
                    <td>
                      <button 
                        className="btn" 
                        onClick={() => setSelectedAppointmentId(q.appointmentId)}
                      >
                        Add Rx / Report
                      </button>
                    </td>
                  </tr>
                ))}
                {queue.length === 0 && (
                  <tr><td colSpan="4">No patients in queue today.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
