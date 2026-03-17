import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        CMS Panel
      </div>
      <div className="sidebar-nav">
        {user?.role === 'admin' && (
          <>
            <NavLink to="/admin" end className="sidebar-link">Dashboard</NavLink>
            <NavLink to="/admin/users" className="sidebar-link">Users</NavLink>
          </>
        )}
        
        {user?.role === 'patient' && (
          <>
            <NavLink to="/patient" end className="sidebar-link">My Appointments</NavLink>
            <NavLink to="/patient/book" className="sidebar-link">Book Appointment</NavLink>
            <NavLink to="/patient/prescriptions" className="sidebar-link">Prescriptions</NavLink>
            <NavLink to="/patient/reports" className="sidebar-link">Reports</NavLink>
          </>
        )}

        {user?.role === 'receptionist' && (
          <>
            <NavLink to="/receptionist" end className="sidebar-link">Daily Queue</NavLink>
          </>
        )}

        {user?.role === 'doctor' && (
          <>
            <NavLink to="/doctor" end className="sidebar-link">Today's Queue</NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
