import AdminCoursesDisplay from '@/components/AdminCoursesDisplay';
import Link from 'next/link';
import './page.css';

export const metadata = {
  title: "Classes & Courses | New Success Career Institute | CBSE/RBSE Coaching",
  description: "Comprehensive courses for Classes 5-12. Foundation, Board Base, and Advanced series with expert teaching. Book your free demo class today!",
};

export default function Courses() {
  return (
    <main className="courses-page">
      {/* HERO */}
      <section className="courses-hero">
        <div className="container">
          <h1>Our Classes & Courses</h1>
          <p>Expert Coaching for Classes 5-12 | CBSE & RBSE</p>
        </div>
      </section>

      {/* ADMIN ADDED COURSES */}
      <AdminCoursesDisplay />

      {/* FOUNDATION SERIES (5-8) */}
      <section id="foundation">
        <div className="container">
          <div className="course-series-header">
            <h2>Foundation Series</h2>
            <p className="series-tagline">Class 5–8: Building Strong Basics</p>
          </div>

          <div className="series-intro">
            <p>The foundation years are critical for developing conceptual understanding. We focus on making learning fun, interactive, and result-oriented. Students gain confidence in fundamentals that serve them throughout their academic journey.</p>
          </div>

          <div className="subject-grid">
            {['Mathematics', 'Science', 'English', 'Social Studies'].map((subject, idx) => (
              <div key={idx} className="subject-card">
                <h3>{subject}</h3>
                <div className="subject-highlights">
                  <div className="highlight-badge">✓ Conceptual Clarity</div>
                  <div className="highlight-badge">✓ Activity-Based Learning</div>
                  <div className="highlight-badge">✓ Weekly Practice Tests</div>
                  <div className="highlight-badge">✓ Easy-to-Understand Notes</div>
                </div>
                <p className="subject-description">
                  Interactive sessions with real-world examples. Problem-solving approach with regular assessments.
                </p>
                <Link href="#contact" className="btn btn-outline">Learn More</Link>
              </div>
            ))}
          </div>

          <div className="series-features">
            <h3>What You'll Get</h3>
            <ul className="features-list">
              <li>📚 Comprehensive study material for all subjects</li>
              <li>📝 Weekly chapter tests with detailed solutions</li>
              <li>💬 Regular doubt-clearing sessions</li>
              <li>👨‍🏫 Interactive classroom teaching</li>
              <li>📊 Monthly progress reports</li>
              <li>🎯 Personalized learning support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BOARD BASE SERIES (9-10) */}
      <section id="board" className="section-light">
        <div className="container">
          <div className="course-series-header">
            <h2>Board Base Series</h2>
            <p className="series-tagline">Class 9–10: Mastering Board Concepts</p>
          </div>

          <div className="series-intro">
            <p>Board years demand focused preparation and exam strategy. We provide comprehensive concept teaching combined with board-pattern testing. Students learn not just what to study, but how to study efficiently.</p>
          </div>

          <div className="subject-grid">
            {['Mathematics', 'Science', 'English', 'Social Studies'].map((subject, idx) => (
              <div key={idx} className="subject-card">
                <h3>{subject}</h3>
                <div className="subject-highlights">
                  <div className="highlight-badge">✓ Board-Level Content</div>
                  <div className="highlight-badge">✓ Board-Pattern Tests</div>
                  <div className="highlight-badge">✓ Deep Concepts</div>
                  <div className="highlight-badge">✓ Formula & Trick Notes</div>
                </div>
                <p className="subject-description">
                  Detailed theory followed by variety of problems. Emphasis on exam techniques and time management.
                </p>
                <Link href="#contact" className="btn btn-outline">Learn More</Link>
              </div>
            ))}
          </div>

          <div className="series-features">
            <h3>Curriculum Highlights</h3>
            <ul className="features-list">
              <li>📚 Complete CBSE/RBSE curriculum coverage</li>
              <li>🎯 Exam-focused study material</li>
              <li>📋 Multiple question types (MCQ, Short Answer, Long Answer)</li>
              <li>⏰ Time management strategies</li>
              <li>✅ Board-level answer sheet evaluation</li>
              <li>🤝 Personal mentor support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ADVANCED SERIES (11-12) */}
      <section id="advanced">
        <div className="container">
          <div className="course-series-header">
            <h2>Advanced Series</h2>
            <p className="series-tagline">Class 11–12: Stream-Focused Excellence</p>
          </div>

          <div className="series-intro">
            <p>Advanced classes demand specialized stream-based coaching. Whether you're in PCM, PCB, or Commerce, we provide in-depth concept building combined with competitive exam preparation.</p>
          </div>

          {/* Science Stream */}
          <div className="stream-section">
            <h3 className="stream-title">Science Stream (PCM/PCB)</h3>
            <div className="subject-grid">
              {['Physics', 'Chemistry', 'Mathematics/Biology'].map((subject, idx) => (
                <div key={idx} className="subject-card science-card">
                  <h4>{subject}</h4>
                  <div className="subject-highlights">
                    <div className="highlight-badge">✓ Deep Concept Clarity</div>
                    <div className="highlight-badge">✓ Problem-Solving</div>
                    <div className="highlight-badge">✓ Numerical Practice</div>
                    <div className="highlight-badge">✓ JEE/NEET Prep</div>
                  </div>
                  <p className="subject-description">
                    Advanced problem-solving with emphasis on concepts. Preparation for boards and competitive exams.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Commerce Stream */}
          <div className="stream-section">
            <h3 className="stream-title">Commerce Stream</h3>
            <div className="subject-grid">
              {['Accountancy', 'Business Studies', 'Economics'].map((subject, idx) => (
                <div key={idx} className="subject-card commerce-card">
                  <h4>{subject}</h4>
                  <div className="subject-highlights">
                    <div className="highlight-badge">✓ Practical Knowledge</div>
                    <div className="highlight-badge">✓ Real-World Cases</div>
                    <div className="highlight-badge">✓ Problem Analysis</div>
                    <div className="highlight-badge">✓ Board Focus</div>
                  </div>
                  <p className="subject-description">
                    Application-based learning with case studies and practical scenarios.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="series-features">
            <h3>Advanced Program Features</h3>
            <ul className="features-list">
              <li>📚 Complete JEE/NEET/Boards curriculum</li>
              <li>🧪 Lab concept clarity with demonstrations</li>
              <li>💻 Advanced problem banks and question sets</li>
              <li>📊 Detailed mock test analysis</li>
              <li>🎯 Stream-specific career guidance</li>
              <li>🤝 One-on-one mentoring sessions</li>
              <li>🔍 Error identification and improvement strategy</li>
            </ul>
          </div>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="section-dark">
        <div className="container">
          <div className="cta-final-courses">
            <h2>Choose Your Path to Success</h2>
            <p>Every course is designed with passion and expertise. Join New Success and transform your academic journey!</p>
            <div className="cta-buttons-courses">
              <a href="tel:+919876543210" className="btn btn-gold">  Call: +91 98765 43210</a>
              <Link href="/batches" className="btn btn-outline">View Batches & Timings</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
