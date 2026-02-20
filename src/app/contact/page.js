import './page.css';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: "Contact Us | New Success Career Institute | Kota",
  description: "Visit us in Kota or contact us via phone, email, or WhatsApp. We're always happy to help!",
};

export default function Contact() {
  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Contact us anytime!</p>
        </div>
      </section>

      {/* CONTACT INFO & MAP */}
      <section>
        <div className="container">
          <div className="contact-grid">
            {/* LEFT - INFO */}
            <div className="contact-info">
              <h2 className="section-title">Contact Information</h2>
              
              <div className="info-block">
                <h3>
                  <span className="icon">📍</span> Address
                </h3>
                <p>
                  New Success Career Institute<br />
                  123 Coaching Lane<br />
                  Kota, Rajasthan 324001<br />
                  India
                </p>
              </div>

              <div className="info-block">
                <h3>
                  <span className="icon">📞</span> Phone
                </h3>
                <p>
                  <a href="tel:+919876543210">+91 98765 43210</a><br />
                  <a href="tel:+919876543211">+91 98765 43211</a>
                </p>
              </div>

              <div className="info-block">
                <h3>
                  <span className="icon">📧</span> Email
                </h3>
                <p>
                  <a href="mailto:info@newsuccesscareer.com">info@newsuccesscareer.com</a><br />
                  <a href="mailto:admissions@newsuccesscareer.com">admissions@newsuccesscareer.com</a>
                </p>
              </div>

              <div className="info-block">
                <h3>
                  <span className="icon">⏰</span> Working Hours
                </h3>
                <p>
                  Monday - Friday: 6:00 AM - 8:00 PM<br />
                  Saturday: 6:00 AM - 2:00 PM<br />
                  Sunday: Closed
                </p>
              </div>

              <div className="cta-buttons-contact">
                <a href="tel:+919876543210" className="btn btn-gold">☎ Call Now</a>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-primary">💬 WhatsApp</a>
              </div>
            </div>

            {/* RIGHT - FORM */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Find Us On The Map</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3568.0537644!2d75.8245!3d25.2135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDEyJzQ4LjYiTiA3NcKwNDknMjcuNiJF!5e0!3m2!1sen!2sin!4v1672531200000"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <p className="map-note">*Embedded map for reference. Please call or WhatsApp for exact directions.</p>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-box">
              <h4>How do I enroll?</h4>
              <p>Simply fill the form on this page or call us. Attend a free demo class first, then complete the admission process.</p>
            </div>
            <div className="faq-box">
              <h4>Can I attend a demo class?</h4>
              <p>Absolutely! We offer free demo classes for all students. No obligation. Call us to book your slot.</p>
            </div>
            <div className="faq-box">
              <h4>What are your timings?</h4>
              <p>Classes run from 6 AM to 8 PM on weekdays and 6 AM to 2 PM on Saturday. Multiple batch timings available.</p>
            </div>
            <div className="faq-box">
              <h4>Do you offer online classes?</h4>
              <p>Currently focusing on in-person classes for better interaction. Contact us for special requests.</p>
            </div>
            <div className="faq-box">
              <h4>What if I can't attend a class?</h4>
              <p>We keep recordings and notes for all classes. You can catch up anytime. Inform your teacher in advance if possible.</p>
            </div>
            <div className="faq-box">
              <h4>Do you provide any scholarships?</h4>
              <p>Yes! We offer merit scholarships, sibling discounts, and early enrollment discounts. Visit the Admission page for details.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-dark">
        <div className="container">
          <div className="cta-final-contact">
            <h2>Ready to Start Your Success Journey?</h2>
            <p>Connect with us today and transform your academic future!</p>
            <div className="cta-buttons-final">
              <a href="tel:+919876543210" className="btn btn-gold">Call: +91 98765 43210</a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
