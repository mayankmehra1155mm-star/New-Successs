import Link from 'next/link';
import './page.css';

export const metadata = {
  title: "Admission & Fees | New Success Career Institute | Fee Structure & Enrollment",
  description: "Simple admission process. Transparent fee structure for all classes. Scholarships available. Enroll now!",
};

export default function Admission() {
  return (
    <main className="admission-page">
      {/* HERO */}
      <section className="admission-hero">
        <div className="container">
          <h1>Admission & Fees</h1>
          <p>Simple Enrollment Process | Transparent Pricing</p>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section>
        <div className="container">
          <h2 className="section-title">Admission Process</h2>
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Free Demo Class</h3>
              <p>Attend a free demo class to experience our teaching style and meet your potential teacher.</p>
            </div>
            <div className="timeline-divider"></div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Fill Admission Form</h3>
              <p>Complete the simple admission form with your basic information and preferences.</p>
            </div>
            <div className="timeline-divider"></div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Submit Documents</h3>
              <p>Submit required documents: mark sheet, address proof, and parental contact details.</p>
            </div>
            <div className="timeline-divider"></div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Complete Payment</h3>
              <p>Pay the course fee and get confirmation. Multiple payment options available.</p>
            </div>
            <div className="timeline-divider"></div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>Start Classes</h3>
              <p>Receive your study material and join your batch from the next session start date.</p>
            </div>
          </div>
        </div>
      </section>

      {/* REQUIRED DOCUMENTS */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Required Documents</h2>
          <div className="docs-grid">
            <div className="doc-item">
              <h3>📋 Admission Form</h3>
              <p>Completed admission form with all required information</p>
            </div>
            <div className="doc-item">
              <h3>📄 Previous Mark Sheet</h3>
              <p>Mark sheet from latest examination (copy)</p>
            </div>
            <div className="doc-item">
              <h3>🏠 Address Proof</h3>
              <p>Electricity bill, Aadhaar, or rent agreement (copy)</p>
            </div>
            <div className="doc-item">
              <h3>📸 Photograph</h3>
              <p>Passport-size colored photograph (2 copies)</p>
            </div>
            <div className="doc-item">
              <h3>📱 Contact Details</h3>
              <p>Parent/Guardian phone number and email</p>
            </div>
            <div className="doc-item">
              <h3>🆔 Identification</h3>
              <p>Student's school ID or Aadhaar number</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEE STRUCTURE */}
      <section>
        <div className="container">
          <h2 className="section-title">Fee Structure</h2>
          
          {/* Foundation Fees */}
          <div className="fee-section">
            <h3 className="fee-category">Foundation Series (Class 5–8)</h3>
            <div className="fee-table-wrapper">
              <table className="fee-table">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Monthly Fee</th>
                    <th>Quarterly (3 months)</th>
                    <th>Annual (12 months)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Class 5-6</td>
                    <td>₹3,000</td>
                    <td>₹8,500</td>
                    <td>₹32,000</td>
                  </tr>
                  <tr>
                    <td>Class 7-8</td>
                    <td>₹3,500</td>
                    <td>₹9,500</td>
                    <td>₹35,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Board Fees */}
          <div className="fee-section">
            <h3 className="fee-category">Board Base Series (Class 9–10)</h3>
            <div className="fee-table-wrapper">
              <table className="fee-table">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Monthly Fee</th>
                    <th>Quarterly (3 months)</th>
                    <th>Annual (12 months)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Class 9</td>
                    <td>₹4,000</td>
                    <td>₹11,000</td>
                    <td>₹42,000</td>
                  </tr>
                  <tr>
                    <td>Class 10</td>
                    <td>₹4,500</td>
                    <td>₹12,500</td>
                    <td>₹48,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Advanced Fees */}
          <div className="fee-section">
            <h3 className="fee-category">Advanced Series (Class 11–12)</h3>
            <div className="fee-table-wrapper">
              <table className="fee-table">
                <thead>
                  <tr>
                    <th>Class & Stream</th>
                    <th>Monthly Fee</th>
                    <th>Quarterly (3 months)</th>
                    <th>Annual (12 months)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Class 11 (PCM/PCB)</td>
                    <td>₹5,500</td>
                    <td>₹15,000</td>
                    <td>₹60,000</td>
                  </tr>
                  <tr>
                    <td>Class 11 (Commerce)</td>
                    <td>₹4,500</td>
                    <td>₹12,500</td>
                    <td>₹48,000</td>
                  </tr>
                  <tr>
                    <td>Class 12 (PCM/PCB)</td>
                    <td>₹5,500</td>
                    <td>₹15,000</td>
                    <td>₹60,000</td>
                  </tr>
                  <tr>
                    <td>Class 12 (Commerce)</td>
                    <td>₹4,500</td>
                    <td>₹12,500</td>
                    <td>₹48,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Additional Info */}
          <div className="fee-info">
            <h3>What's Included?</h3>
            <div className="included-grid">
              <div className="included-item">✓ Classroom coaching</div>
              <div className="included-item">✓ Study material & notes</div>
              <div className="included-item">✓ Weekly tests</div>
              <div className="included-item">✓ Doubt clearing sessions</div>
              <div className="included-item">✓ Monthly performance report</div>
              <div className="included-item">✓ Parent-teacher meetings</div>
            </div>
          </div>
        </div>
      </section>

      {/* SCHOLARSHIPS & DISCOUNTS */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Scholarships & Discounts</h2>
          <div className="scholarship-grid">
            <div className="scholarship-card">
              <h3>🏆 Merit Scholarship</h3>
              <p>10% discount for students scoring 85%+ in previous exam</p>
            </div>
            <div className="scholarship-card">
              <h3>👥 Sibling Discount</h3>
              <p>10% discount for second and subsequent siblings</p>
            </div>
            <div className="scholarship-card">
              <h3>📅 Early Enrollment</h3>
              <p>5% discount for annual payment made before 10th of month</p>
            </div>
            <div className="scholarship-card">
              <h3>⏳ Renewal Discount</h3>
              <p>5% discount for students renewing their course</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT OPTIONS */}
      <section>
        <div className="container">
          <h2 className="section-title">Payment Options</h2>
          <div className="payment-options">
            <div className="payment-method">
              <h3>💳 Debit/Credit Card</h3>
              <p>All major cards accepted. Instant confirmation.</p>
            </div>
            <div className="payment-method">
              <h3>🏦 Bank Transfer</h3>
              <p>Direct transfer to our account. Provide receipt for confirmation.</p>
            </div>
            <div className="payment-method">
              <h3>📱 UPI / Digital Wallets</h3>
              <p>Google Pay, PhonePe, Paytm accepted. Instant processing.</p>
            </div>
            <div className="payment-method">
              <h3>💰 Cash Payment</h3>
              <p>Direct cash payment at our center (with receipt).</p>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="section-dark">
        <div className="container">
          <div className="cta-admission">
            <h2>Clear All Your Questions About Admission & Fees</h2>
            <p>Our admission counselor is ready to help with any queries.</p>
            <div className="cta-buttons-admission">
              <a href="tel:+919876543210" className="btn btn-gold">Call: +91 98765 43210</a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-outline">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
