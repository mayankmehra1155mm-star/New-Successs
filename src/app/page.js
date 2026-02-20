import AdminNoticesDisplay from '@/components/AdminNoticesDisplay';
import Link from 'next/link';
import './page.css';

export const metadata = {
  title: "New Success Career Institute | Best Coaching for Class 5th-12th | Kota",
  description: "Top coaching for CBSE/RBSE students. Expert faculty, small batches, weekly tests, dedicated doubt support. Classes 5-12. Book your free demo now!"
};

export default function Home() {
  return (
    <main className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Best Coaching for Class 5th–12th<br />
              <span className="highlight">(RBSE/CBSE)</span>
            </h1>
            <p className="hero-subtitle">
              Strong Basics • Board Exam Mastery • Weekly Tests • Doubt Support • Small Batches
            </p>
            <div className="hero-cta">
              <Link href="/contact" className="btn btn-outline">Learn More</Link>
            </div>
          </div>
          <div className="hero-trust-badges">
            <div className="badge-item">✓ 500+ Students</div>
            <div className="badge-item">✓ 10+ Years</div>
            <div className="badge-item">✓ 95% Success</div>
          </div>
        </div>
      </section>

      {/* ADMIN NOTICES */}
      <AdminNoticesDisplay />

      {/* WHY CHOOSE US */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Why Choose New Success?</h2>
          <div className="grid">
            <div className="card">
              <div className="card-icon">👨‍🏫</div>
              <h3>Experienced Faculty</h3>
              <p>Dedicated teachers with 10+ years of experience in board exam coaching.</p>
            </div>
            <div className="card">
              <div className="card-icon">👥</div>
              <h3>Small Batches</h3>
              <p>Limited students per batch for personalized attention & interaction.</p>
            </div>
            <div className="card">
              <div className="card-icon">📝</div>
              <h3>Weekly Tests</h3>
              <p>Regular assessments with detailed performance reports & feedback.</p>
            </div>
            <div className="card">
              <div className="card-icon">🤝</div>
              <h3>Doubt Support</h3>
              <p>Extra doubt classes & one-on-one sessions as needed.</p>
            </div>
            <div className="card">
              <div className="card-icon">📚</div>
              <h3>Notes & Study Material</h3>
              <p>Comprehensive notes, practice sheets & homework support.</p>
            </div>
            <div className="card">
              <div className="card-icon">📱</div>
              <h3>Digital Learning</h3>
              <p>Online resources, video explanations & digital doubt resolution.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES OVERVIEW */}
      <section>
        <div className="container">
          <h2 className="section-title">Our Classes & Courses</h2>
          <div className="courses-grid">
            <Link href="/courses" className="course-card foundation">
              <div className="course-header">
                <h3>Foundation Series</h3>
                <p className="course-class">Class 5–8</p>
              </div>
              <div className="course-body">
                <p>Build strong fundamentals in Maths, Science, English & SST with interactive teaching & practical examples.</p>
              </div>
              <div className="course-footer">
                <span className="course-link">Explore →</span>
              </div>
            </Link>

            <Link href="/courses" className="course-card board">
              <div className="course-header">
                <h3>Board Base Series</h3>
                <p className="course-class">Class 9–10</p>
              </div>
              <div className="course-body">
                <p>Master board-level concepts. Detailed theory, practice problems & board-pattern tests.</p>
              </div>
              <div className="course-footer">
                <span className="course-link">Explore →</span>
              </div>
            </Link>

            <Link href="/courses" className="course-card advanced">
              <div className="course-header">
                <h3>Advanced Series</h3>
                <p className="course-class">Class 11–12</p>
              </div>
              <div className="course-body">
                <p>Stream-focused coaching (PCM/PCB/Commerce). Deep concepts + JEE/NEET/Boards preparation.</p>
              </div>
              <div className="course-footer">
                <span className="course-link">Explore →</span>
              </div>
            </Link>
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-xl)' }}>
            <Link href="/courses" className="btn btn-primary">View All Courses</Link>
          </div>
        </div>
      </section>

  

      {/* ACHIEVEMENTS */}
      <section className="section-dark">
        <div className="container">
          <h2 className="section-title" style={{ color: 'white' }}>Board Results & Achievements</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>500+</h3>
              <p>Active Students</p>
            </div>
            <div className="stat-card">
              <h3>95%</h3>
              <p>Pass Rate</p>
            </div>
            <div className="stat-card">
              <h3>50+</h3>
              <p>90%+ Scorers</p>
            </div>
            <div className="stat-card">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section>
        <div className="container">
          <h2 className="section-title">What Students & Parents Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"My son's maths improved from 65% to 92%. The teachers are very patient and explain clearly." </p>
              <p className="testimonial-author">- Priya Sharma, Parent (Class 9)</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Best coaching in Kota! Doubt classes really helped me understand tough concepts."</p>
              <p className="testimonial-author">- Aditya Kumar, Student (Class 10)</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Weekly tests kept me on track. The feedback helped identify weak areas early."</p>
              <p className="testimonial-author">- Neha Patel, Student (Class 11 PCM)</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-container">
            <div className="faq-item">
              <h4>What is the batch size?</h4>
              <p>Our batches have a maximum of 20-25 students to ensure personalized attention for each student.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer demo classes?</h4>
              <p>Yes! You can attend a free demo class to experience our teaching style before enrolling.</p>
            </div>
            <div className="faq-item">
              <h4>What are the course fees?</h4>
              <p>Fees vary by class and course. Contact us or visit the admission page for detailed fee structure.</p>
            </div>
            <div className="faq-item">
              <h4>Can my child switch batches later?</h4>
              <p>Yes, we allow batch changes based on schedule compatibility and availability.</p>
            </div>
            <div className="faq-item">
              <h4>Do you provide study materials?</h4>
              <p>Comprehensive notes, practice sheets & homework are provided for all subjects.</p>
            </div>
            <div className="faq-item">
              <h4>Can students attend doubt classes?</h4>
              <p>Yes! Extra doubt reduction classes are conducted regularly & one-on-one sessions are available.</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-xl)' }}>
            <Link href="/contact" className="btn btn-outline">More Questions? Contact Us</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-dark">
        <div className="container">
          <div className="cta-final">
            <h2>Ready to Excel?</h2>
            <p>Join 500+ successful students and transform your learning journey.</p>
            <div className="cta-buttons">
              <a href="tel:+919876543210" className="btn btn-gold">Call Now: +91 98765 43210</a>
              <a href="https://wa.me/919876543210" className="btn btn-outline" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
