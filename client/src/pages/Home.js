import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>SmartSonod - ডিজিটাল সনদ সেবা</h1>
          <p><strong>ঢালজোড়া ইউনিয়ন পরিষদ, কালিয়াকৈর, গাজীপুর</strong></p>
          <p>আপনার সনদ আবেদন করুন এবং ডিজিটালভাবে পান</p>
          <div>
            <Link to="/register" className="btn btn-primary">নিবন্ধন করুন</Link>
            <Link to="/login" className="btn btn-secondary" style={{ marginLeft: '1rem' }}>লগইন করুন</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>আমরা কি সেবা প্রদান করি?</h2>
          <div className="grid">
            <div className="card">
              <h3>👶 জন্ম নিবন্ধন সনদ</h3>
              <p>আপনার জন্মের তথ্য যাচাই করে ডিজিটাল সনদ পান। মূল্য: ৫০০ টাকা</p>
            </div>
            <div className="card">
              <h3>⚱️ মৃত্যু নিবন্ধন সনদ</h3>
              <p>মৃত্যু নিবন্ধনের জন্য অনলাইন আবেদন করুন। মূল্য: ৫০০ টাকা</p>
            </div>
            <div className="card">
              <h3>💍 বিবাহ নিবন্ধন সনদ</h3>
              <p>বিবাহ নিবন্ধনের সনদ পান সহজেই। মূল্য: ৬০০ টাকা</p>
            </div>
            <div className="card">
              <h3>📚 শিক্ষাগত সনদ</h3>
              <p>স্কুল/কলেজের শিক্ষাগত প্রমাণপত্র পান। মূল্য: ৪০০ টাকা</p>
            </div>
            <div className="card">
              <h3>✅ চরিত্র সনদ</h3>
              <p>চরিত্র সনদ আবেদন করুন অনলাইনে। মূল্য: ৩০০ টাকা</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '3rem 0', background: '#f9f9f9' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>কীভাবে কাজ করে?</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '3rem', color: '#667eea' }}>1️⃣</h3>
              <h4>অ্যাকাউন্ট তৈরি করুন</h4>
              <p>আপনার মৌলিক তথ্য দিয়ে নিবন্ধন করুন</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '3rem', color: '#667eea' }}>2️⃣</h3>
              <h4>আবেদন করুন</h4>
              <p>আপনি যে সনদ চান তার জন্য আবেদন করুন</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '3rem', color: '#667eea' }}>3️⃣</h3>
              <h4>পেমেন্ট করুন</h4>
              <p>অনলাইনে নিরাপদে পেমেন্ট সম্পন্ন করুন</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '3rem', color: '#667eea' }}>4️⃣</h3>
              <h4>অনুমোদন পান</h4>
              <p>আমাদের অফিসার দ্বারা যাচাই করা হবে</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '3rem', color: '#667eea' }}>5️⃣</h3>
              <h4>ডাউনলোড করুন</h4>
              <p>ডিজিটাল সনদ ডাউনলোড করুন</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
