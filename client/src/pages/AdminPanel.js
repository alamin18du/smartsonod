import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

function AdminPanel() {
  const token = localStorage.getItem('token');
  const [certificates, setCertificates] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [certRes, statsRes] = await Promise.all([
          adminAPI.getAllCertificates(token),
          adminAPI.getStats(token)
        ]);
        setCertificates(certRes.data);
        setStats(statsRes.data);
      } catch (error) {
        console.error('ডেটা আনতে ব্যর্থ', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveCertificate(token, id, notes);
      setCertificates(certificates.map(c => c._id === id ? { ...c, status: 'অনুমোদিত' } : c));
      setSelectedCert(null);
      setNotes('');
      alert('অনুমোদিত হয়েছে!');
    } catch (error) {
      alert('ত্রুটি');
    }
  };

  const handleMarkPaid = async (id) => {
    const receiptNumber = window.prompt('পরিষদের রসিদ নম্বর লিখুন');
    if (!receiptNumber?.trim()) return;
    try {
      await adminAPI.markPaid(token, id, receiptNumber.trim());
      setCertificates(certificates.map(c => c._id === id ? { ...c, paymentStatus: 'সম্পন্ন' } : c));
      alert('ফি জমা হয়েছে!');
    } catch (error) {
      alert(error.response?.data?.error || 'ত্রুটি');
    }
  };

  const handleReject = async (id) => {
    try {
      await adminAPI.rejectCertificate(token, id, notes);
      setCertificates(certificates.map(c => c._id === id ? { ...c, status: 'বাতিল করা হয়েছে' } : c));
      setSelectedCert(null);
      setNotes('');
      alert('বাতিল করা হয়েছে!');
    } catch (error) {
      alert('ত্রুটি');
    }
  };

  if (loading) return <div className="container"><p>লোড হচ্ছে...</p></div>;

  return (
    <div className="container">
      <div style={{ margin: '2rem 0' }}>
        <h1>⚙️ প্রশাসক প্যানেল</h1>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="card" style={{ background: '#e0e7ff' }}>
            <h3>📊 মোট ব্যবহারকারী</h3>
            <h2 style={{ color: '#667eea' }}>{stats.totalUsers}</h2>
          </div>
          <div className="card" style={{ background: '#f0fdf4' }}>
            <h3>📋 মোট আবেদন</h3>
            <h2 style={{ color: '#48bb78' }}>{stats.totalCertificates}</h2>
          </div>
          <div className="card" style={{ background: '#fef3c7' }}>
            <h3>⏳ অপেক্ষমান</h3>
            <h2 style={{ color: '#f59e0b' }}>{stats.pendingCertificates}</h2>
          </div>
          <div className="card" style={{ background: '#dbeafe' }}>
            <h3>✅ অনুমোদিত</h3>
            <h2 style={{ color: '#3b82f6' }}>{stats.approvedCertificates}</h2>
          </div>
        </div>

        <h2 style={{ marginTop: '2rem' }}>📋 সকল আবেদন</h2>
        <div className="grid">
          {certificates.map((cert) => (
            <div key={cert._id} className="card">
              <h3>{cert.certificateType}</h3>
              <p><strong>আবেদনকারী:</strong> {cert.userId?.fullName}</p>
              <p><strong>ইমেইল:</strong> {cert.userId?.email}</p>
              <p><strong>ফোন:</strong> {cert.userId?.phone}</p>
              <p><strong>স্ট্যাটাস:</strong> {cert.status}</p>
              <p><strong>আবেদন নম্বর:</strong> {cert.certificateNumber}</p>
              <p><strong>ফি:</strong> {cert.paymentAmount} টাকা ({cert.paymentStatus})</p>
              {cert.paymentStatus === 'অপেক্ষা' && cert.status !== 'বাতিল করা হয়েছে' && (
                <button onClick={() => handleMarkPaid(cert._id)} className="btn btn-primary" style={{ marginRight: '0.5rem' }}>ফি জমা হয়েছে</button>
              )}
              {cert.status === 'আবেদন' && (
                <>
                  <button onClick={() => setSelectedCert(cert._id)} className="btn btn-success" style={{ marginRight: '0.5rem' }}>বিস্তারিত</button>
                </>
              )}
            </div>
          ))}
        </div>

        {selectedCert && (
          <div className="card" style={{ marginTop: '2rem' }}>
            <h2>সিদ্ধান্ত নিন</h2>
            <div className="form-group">
              <label>মন্তব্য</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows="4"></textarea>
            </div>
            <button onClick={() => handleApprove(selectedCert)} className="btn btn-success">অনুমোদন করুন</button>
            <button onClick={() => handleReject(selectedCert)} className="btn btn-danger" style={{ marginLeft: '0.5rem' }}>বাতিল করুন</button>
            <button onClick={() => setSelectedCert(null)} className="btn" style={{ marginLeft: '0.5rem', background: '#ccc' }}>বাতিল</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
