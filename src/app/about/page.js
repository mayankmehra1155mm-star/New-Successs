import Link from 'next/link';
import './page.css';

export const metadata = {
  title: "About Us | New Success Career Institute | Kota",
  description: "Learn about New Success Career Institute. Mission, vision, teaching methodology, and why parents trust us for quality coaching.",
};

export default function About() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="container">
          <h1>About New Success Career Institute</h1>
          <p>Transforming Lives Through Quality Education Since 2013</p>
        </div>
      </section>

      {/* OUR STORY */}
      <section>
        <div className="container">
          <div className="story-grid">
            <div className="story-col">
              <h2>Our Story</h2>
              <p>New Success Career Institute was founded in 2013 with a simple vision: to provide high-quality, personalized coaching to students in Kota. What started with just 50 students has grown into a trusted institution serving 500+ students annually.</p>
              <p>We believe that every student has the potential to excel. With the right guidance, support, and teaching methodology, any student can achieve outstanding results.</p>
            </div>
            <div className="story-col">
              <h2>Our Mission</h2>
              <p>To empower students with strong conceptual knowledge, problem-solving skills, and confidence to achieve excellence in board exams and beyond.</p>
              <h2>Our Vision</h2>
              <p>To be the most trusted coaching institute in Kota, recognized for producing top scorers and all-around achievers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Excellence</h3>
              <p>We strive for the highest standards in teaching, curriculum design, and student outcomes.</p>
            </div>
            <div className="value-card">
              <h3>Integrity</h3>
              <p>We are transparent and honest in all our dealings with students and parents.</p>
            </div>
            <div className="value-card">
              <h3>Student-Centric</h3>
              <p>Every decision we make is focused on the best interests of our students.</p>
            </div>
            <div className="value-card">
              <h3>Innovation</h3>
              <p>We continuously improve our teaching methods and incorporate modern educational technology.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PARENTS TRUST US */}
      <section>
        <div className="container">
          <h2 className="section-title">Why Parents Trust Us</h2>
          <div className="trust-grid">
            <div className="trust-item">
              <h3>📚 Proven Track Record</h3>
              <p>95% pass rate with 50+ students scoring 90%+ in board exams over the last 5 years.</p>
            </div>
            <div className="trust-item">
              <h3>👨‍🎓 Qualified Faculty</h3>
              <p>All teachers have 10+ years of experience and are subject matter experts.</p>
            </div>
            <div className="trust-item">
              <h3>📊 Transparent Communication</h3>
              <p>Regular parent-teacher meetings and detailed performance reports every month.</p>
            </div>
            <div className="trust-item">
              <h3>💪 Individual Attention</h3>
              <p>Small batch sizes (20-25 students) ensure personalized mentoring.</p>
            </div>
            <div className="trust-item">
              <h3>📚 Study Material & Support</h3>
              <p>Comprehensive notes, practice sheets, and unlimited doubt-clearing sessions.</p>
            </div>
            <div className="trust-item">
              <h3>✅ Results-Oriented</h3>
              <p>Our teaching focuses on concept clarity and board-exam mastery, not rote learning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEACHING METHODOLOGY */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Our Teaching Methodology</h2>
          <div className="methodology-grid">
            <div className="methodology-item">
              <h3>1. Interactive Sessions</h3>
              <p>Class discussions, problem-solving activities, and student participation to ensure concept clarity.</p>
            </div>
            <div className="methodology-item">
              <h3>2. Regular Assessments</h3>
              <p>Weekly tests and monthly exams to track progress and identify weak areas early.</p>
            </div>
            <div className="methodology-item">
              <h3>3. Doubt Resolution</h3>
              <p>Extra doubt classes and one-on-one sessions to clarify complex topics.</p>
            </div>
            <div className="methodology-item">
              <h3>4. Personalized Feedback</h3>
              <p>Detailed error analysis and customized learning plans for each student.</p>
            </div>
            <div className="methodology-item">
              <h3>5. Digital Support</h3>
              <p>Online resources, video explanations, and digital answer sheet submissions.</p>
            </div>
            <div className="methodology-item">
              <h3>6. Holistic Development</h3>
              <p>Focus on time management, confidence building, and exam strategies alongside academics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEST & ASSESSMENT SYSTEM */}
      <section>
        <div className="container">
          <h2 className="section-title">Our Test & Assessment System</h2>
          <div className="test-system">
            <div className="test-item">
              <h4>📋 Weekly Chapter Tests</h4>
              <p>Quick assessments to reinforce chapter concepts and identify learning gaps immediately.</p>
            </div>
            <div className="test-item">
              <h4>📑 Monthly Unit Tests</h4>
              <p>Comprehensive tests covering multiple chapters with detailed performance analysis.</p>
            </div>
            <div className="test-item">
              <h4>🎯 Half-Yearly & Final Exams</h4>
              <p>Full-length board-pattern papers to prepare students for actual board exams.</p>
            </div>
            <div className="test-item">
              <h4>📊 Detailed Report Card</h4>
              <p>Each test comes with error analysis, rank, percentile, and actionable improvement suggestions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section-dark">
        <div className="container">
          <div className="cta-about">
            <h2>Experience the New Success Difference!</h2>
            <p>Join 500+ successful students who have transformed their academic journey with us.</p>
            <div className="cta-buttons-about">
              <Link href="/courses" className="btn btn-gold">View Our Courses</Link>
              <Link href="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
