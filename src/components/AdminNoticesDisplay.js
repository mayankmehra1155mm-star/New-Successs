'use client';

import { useState, useEffect } from 'react';

export default function AdminNoticesDisplay() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminNotices = JSON.parse(localStorage.getItem('admin_notices') || '[]');
    setNotices(adminNotices);
    setLoading(false);
  }, []);

  if (loading) return null;
  if (notices.length === 0) return null;

  return (
    <section style={{ background: '#fff9e6', padding: '2rem 0', marginBottom: '2rem' }}>
      <div className="container">
        <h3 style={{ color: 'var(--primary-navy)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0' }}>
          📢 Latest Notices
        </h3>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {notices.map((notice) => (
            <div 
              key={notice.id}
              style={{
                background: 'white',
                border: '2px solid var(--accent-gold)',
                borderRadius: '8px',
                padding: '1.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-navy)' }}>
                    {notice.title}
                  </h4>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
                    Published on: {new Date(notice.date).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
