import React, { useEffect, useState } from 'react';
import { certificateAPI } from '../services/api';

function Dashboard() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await certificateAPI.getMyCertificates(token);
        setCertificates(response.data);
      } catch (error) {
        console.error('ডেটা আনতে ব্যর্থ', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [token]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'আবেদন':
        return '#FFA500';
      case 'অনুমোদিত':
        return '#48bb78';
      case 'বাতিল করা হয়েছে':
        return '#f56565';
      default:
        return '#667eea';
    }
  };

  return (
    <div className="container">
      <div style={{ margin: '2rem 0' }}>
        <h1>📋 আমার ড্যাশবোর্ড</h1>
        <p>আপনার সকল আবেদনের অবস্থা দেখুন</p>

        {loading ? (
          <p>লোড হচ্ছে...</p>
        ) : certificates.length === 0 ? (
          <div className="card">
            <p>এখনো কোনো আবেদন নেই। <a href="/apply-certificate">এখানে আবেদন করুন</a></p>
          </div>
        ) : (
          <div className="grid">
            {certificates.map((cert) => (
              <div key={cert._id} className="card">
                <h3>{cert.certificateType}</h3>
                <p><strong>স্ট্যাটাস:</strong> <span style={{ color: getStatusColor(cert.status) }}>{cert.status}</span></p>
                <p><strong>ফি:</strong> {cert.paymentAmount} টাকা ({cert.paymentStatus})</p>
                {cert.paymentStatus === 'অপেক্ষা' && cert.status !== 'বাতিল করা হয়েছে' && (
                  <p>ঢালজোড়া ইউনিয়ন পরিষদ কার্যালয়ে ফি জমা দিয়ে রসিদ নিন। নিচের নম্বরটি সঙ্গে আনুন।</p>
                )}
                <p><strong>আবেদন নম্বর:</strong> {cert.certificateNumber}</p>
                <p><strong>আবেদনের তারিখ:</strong> {new Date(cert.createdAt).toLocaleDateString('bn-BD')}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
