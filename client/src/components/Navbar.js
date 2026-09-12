import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ isAuthenticated, userRole, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav>
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">🎯 SmartSonod</Link>
          <ul>
            {isAuthenticated ? (
              <>
                <li><Link to="/dashboard">📋 ড্যাশবোর্ড</Link></li>
                <li><Link to="/apply-certificate">📝 আবেদন করুন</Link></li>
                {userRole === 'admin' && <li><Link to="/admin">⚙️ প্রশাসন</Link></li>}
                <li><button onClick={handleLogout} className="btn btn-secondary">লগআউট</button></li>
              </>
            ) : (
              <>
                <li><Link to="/register">নিবন্ধন</Link></li>
                <li><Link to="/login">লগইন</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
