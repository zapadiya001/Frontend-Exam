import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2>{user?.clinicName}</h2>
      <div className="d-flex align-items-center gap-10">
        <span>Welcome, {user?.name} ({user?.role})</span>
        <button className="btn-logout" onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
