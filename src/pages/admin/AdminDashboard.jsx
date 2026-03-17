import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const AdminDashboard = () => {
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClinic = async () => {
      try {
        const response = await api.get('/admin/clinic');
        setClinic(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClinic();
  }, []);

  if (loading) return <div>Loading Clinic Info...</div>;
  if (!clinic) return <div>Failed to load clinic info</div>;

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="card mt-20">
        <h3>Clinic Information</h3>
        <p><strong>Name:</strong> {clinic.name}</p>
        <p><strong>Code:</strong> {clinic.code}</p>
        <p><strong>Total Users:</strong> {clinic.userCount}</p>
        <p><strong>Total Appointments:</strong> {clinic.appointmentCount}</p>
        <p><strong>Total Queue Entries:</strong> {clinic.queueCount}</p>
        <p><strong>Created At:</strong> {new Date(clinic.createdAt).toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
