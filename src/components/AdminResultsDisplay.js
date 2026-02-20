'use client';

import { useState, useEffect } from 'react';

export default function AdminResultsDisplay() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminResults = JSON.parse(localStorage.getItem('admin_results') || '[]');
    setResults(adminResults);
    setLoading(false);
  }, []);

  if (loading) return null;
  if (results.length === 0) return null;

  return (
    <section style={{ marginBottom: '3rem' }}>
      <div className="container">
        <h3 style={{ color: 'var(--primary-navy)', textAlign: 'center', marginBottom: '2rem' }}>
          🏆 Student Success Stories
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          {results.map((result) => (
            <div 
              key={result.id}
              style={{
                background: 'linear-gradient(135deg, var(--primary-navy), var(--primary-darkblue))',
                color: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
            >
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Class {result.className}</div>
              <h4 style={{ color: 'var(--accent-gold)', margin: '0.5rem 0' }}>{result.name}</h4>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.75rem 0' }}>
                {result.percent}%
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>Excellent Performance!</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
