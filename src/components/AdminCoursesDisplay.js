'use client';

import { useState, useEffect } from 'react';

export default function AdminCoursesDisplay() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminCourses = JSON.parse(localStorage.getItem('admin_courses') || '[]');
    setCourses(adminCourses);
    setLoading(false);
  }, []);

  if (loading) return null;
  if (courses.length === 0) return null;

  return (
    <section className="admin-courses-section">
      <div className="container">
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary-navy), var(--primary-darkblue))',
          color: 'white',
          padding: '2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h3 style={{ marginTop: 0, marginBottom: '0.5rem' }}>📚 Available Batches & Courses</h3>
          <p style={{ margin: 0, opacity: 0.9 }}>Updated by our coaching team</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {courses.map((course) => (
            <div 
              key={course.id} 
              style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '2px solid var(--accent-gold)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <h4 style={{ color: 'var(--primary-navy)', marginTop: 0 }}>{course.title}</h4>
              
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ marginBottom: '0.75rem' }}>
                  <span style={{ color: '#666', fontSize: '0.9rem' }}>📅 Timing:</span>
                  <div style={{ color: 'var(--primary-navy)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    {course.batch}
                  </div>
                </div>

                <div>
                  <span style={{ color: '#666', fontSize: '0.9rem' }}>💰 Fee:</span>
                  <div style={{ color: 'var(--accent-gold)', fontWeight: 'bold', fontSize: '1.3rem' }}>
                    ₹{course.fee}
                  </div>
                </div>
              </div>

              <button 
                className="btn btn-gold" 
                style={{ width: '100%' }}
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    document.querySelector('#demoBooking')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Enroll Now →
              </button>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(207, 181, 59, 0.1)',
          borderRadius: '8px',
          color: '#666'
        }}>
          💡 Interested in a course? Book your free demo class below!
        </div>
      </div>
    </section>
  );
}
