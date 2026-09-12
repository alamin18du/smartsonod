import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { certificateAPI } from '../services/api';

function ApplyCertificate() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [certificateType, setCertificateType] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    motherName: '',
    dateOfEvent: '',
    registrationNumber: '',
    location: '',
    additionalInfo: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const certificatePrices = {
    'জন্ম': 500,
    'মৃত্যু': 500,
    'বিবাহ': 600,
    'শিক্ষাগত': 400,
    'চরিত্র': 300
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await certificateAPI.apply(token, {
        certificateType,
        data: formData
      });
      alert('আবেদন সফল হয়েছে!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'আবেদন ব্যর্থ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
        <div className="card">
          <h1 className="card-title">📝 সনদের জন্য আবেদন করুন</h1>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>সনদের ধরন</label>
              <select value={certificateType} onChange={(e) => setCertificateType(e.target.value)} required>
                <option value="">নির্বাচন করুন</option>
                <option value="জন্ম">👶 জন্ম নিবন্ধন (৫০০ টাকা)</option>
                <option value="মৃত্যু">⚱️ মৃত্যু নিবন্ধন (৫০০ টাকা)</option>
                <option value="বিবাহ">💍 বিবাহ নিবন্ধন (৬০০ টাকা)</option>
                <option value="শিক্ষাগত">📚 শিক্ষাগত সনদ (৪০০ টাকা)</option>
                <option value="চরিত্র">✅ চরিত্র সনদ (৩০০ টাকা)</option>
              </select>
            </div>
            <div className="form-group">
              <label>সম্পূর্ণ নাম</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>পিতার নাম</label>
              <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>মাতার নাম</label>
              <input type="text" name="motherName" value={formData.motherName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>ঘটনার তারিখ</label>
              <input type="date" name="dateOfEvent" value={formData.dateOfEvent} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>নিবন্ধন নম্বর (যদি থাকে)</label>
              <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>স্থান</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>অতিরিক্ত তথ্য</label>
              <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'প্রক্রিয়াধীন...' : 'আবেদন করুন'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyCertificate;
