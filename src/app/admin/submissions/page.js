'use client';

import { useState, useEffect } from 'react';
import './dashboard.css';

export default function AdminDashboard() {
  const [contacts, setContacts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [activeTab, setActiveTab] = useState('contact');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  async function fetchData() {
    try {
      setLoading(true);

      const [contactRes, inquiryRes] = await Promise.all([
        fetch('/api/contact'),
        fetch('/api/admission'),
      ]);

      if (contactRes.ok) {
        const data = await contactRes.json();
        setContacts(data.data || []);
      }

      if (inquiryRes.ok) {
        const data = await inquiryRes.json();
        setInquiries(data.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <main className="admin-dashboard">
      <div className="container">
        <h1>📊 Admin Dashboard</h1>
        <p className="subtitle">View all student inquiries and submissions</p>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{contacts.length}</div>
            <div className="stat-label">Contact Forms</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">{inquiries.length}</div>
            <div className="stat-label">Admission Inquiries</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">{contacts.length + inquiries.length}</div>
            <div className="stat-label">Total Submissions</div>
          </div>
        </div>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            ✉ Contact Forms ({contacts.length})
          </button>

          <button
            className={`tab-btn ${activeTab === 'inquiry' ? 'active' : ''}`}
            onClick={() => setActiveTab('inquiry')}
          >
            🎓 Admissions ({inquiries.length})
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading data...</div>
        ) : (
          <>
            {activeTab === 'contact' && (
              <div className="table-wrapper">
                <h2>Contact Form Submissions</h2>

                {contacts.length === 0 ? (
                  <p className="no-data">No contact submissions yet</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Message</th>
                        <th>Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {contacts.map((contact) => (
                        <tr key={contact._id}>
                          <td>{contact.name}</td>
                          <td>
                            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                          </td>
                          <td>{contact.email || '-'}</td>
                          <td>{contact.subject || '-'}</td>
                          <td className="message-cell">{contact.message}</td>
                          <td>{formatDate(contact.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === 'inquiry' && (
              <div className="table-wrapper">
                <h2>Admission Inquiries</h2>

                {inquiries.length === 0 ? (
                  <p className="no-data">No admission inquiries yet</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Student Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Class</th>
                        <th>Stream</th>
                        <th>Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {inquiries.map((inquiry) => (
                        <tr key={inquiry._id}>
                          <td>{inquiry.name}</td>
                          <td>
                            <a href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>
                          </td>
                          <td>{inquiry.email || '-'}</td>
                          <td>{inquiry.studentClass || '-'}</td>
                          <td>{inquiry.stream || '-'}</td>
                          <td>{formatDate(inquiry.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </>
        )}

        <div className="refresh-btn-wrapper">
          <button className="btn btn-gold" onClick={fetchData} disabled={loading}>
            {loading ? 'Refreshing...' : '🔄 Refresh Data'}
          </button>
        </div>
      </div>
    </main>
  );
}
