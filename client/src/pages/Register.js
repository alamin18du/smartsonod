import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

function Register({ setIsAuthenticated }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    nid: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('পাসওয়ার্ড মেলে না');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.register({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        nid: formData.nid,
        password: formData.password
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', 'user');
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'নিবন্ধন ব্যর্থ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '500px', margin: '3rem auto' }}>
        <div className="card">
          <h1 className="card-title">নতুন অ্যাকাউন্ট তৈরি করুন</h1>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>সম্পূর্ণ নাম</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>ইমেইল</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>ফোন নম্বর</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>জাতীয় পরিচয়পত্র নম্বর (NID)</label>
              <input
                type="text"
                name="nid"
                value={formData.nid}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>পাসওয়ার্ড</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>পাসওয়ার্ড নিশ্চিত করুন</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'প্রক্রিয়াধীন...' : 'নিবন্ধন করুন'}
            </button>
          </form>
          <p style={{ marginTop: '1rem', textAlign: 'center' }}>
            ইতিমধ্যে অ্যাকাউন্ট আছে? <a href="/login" style={{ color: '#667eea' }}>লগইন করুন</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
