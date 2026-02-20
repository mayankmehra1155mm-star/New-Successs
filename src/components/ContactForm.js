'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const WHATSAPP_NUMBER = '917300267149'; // 7300267149 with country code
  const ENQUIRY_KEY = 'website_enquiries';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const cleanPhone = (phone) => (phone || '').replace(/\D/g, '').slice(0, 10);

  const safeJson = async (response) => {
    const text = await response.text();
    try {
      return { ok: true, data: JSON.parse(text) };
    } catch {
      return { ok: false, data: { raw: text } };
    }
  };

  const saveToLocalStorage = (payload) => {
    const items = JSON.parse(localStorage.getItem(ENQUIRY_KEY) || '[]');
    items.unshift({
      id: crypto.randomUUID(),
      name: payload.name,
      phone: payload.phone,
      email: payload.email || '',
      subject: payload.subject || '',
      message: payload.message,
      time: new Date().toLocaleString()
    });
    localStorage.setItem(ENQUIRY_KEY, JSON.stringify(items));
  };

  const openWhatsApp = (payload) => {
    const msg =
      `New Enquiry from Website\n\n` +
      `Name: ${payload.name}\n` +
      `Phone: ${payload.phone}\n` +
      `Email: ${payload.email || '-'}\n` +
      `Subject: ${payload.subject || '-'}\n` +
      `Message: ${payload.message}\n`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      phone: cleanPhone(formData.phone),
    };

    if (!payload.name || !payload.phone || !payload.message) {
      setError('Please fill in all required fields');
      return;
    }
    if (!/^\d{10}$/.test(payload.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      let apiOk = false;

      // ✅ Map Contact form -> Admission API fields
      const admissionPayload = {
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        studentClass: payload.subject?.trim() || 'General Inquiry', // required in your API
        stream: '',
        subjects: '',
        parentName: '',
        message: payload.message,
      };

      try {
        // ✅ IMPORTANT: correct route here
        const response = await fetch('/api/admission', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admissionPayload),
        });

        const parsed = await safeJson(response);

        if (!response.ok) {
          const apiError =
            (parsed.ok && parsed.data?.error)
              ? parsed.data.error
              : `Failed (${response.status})`;
          throw new Error(apiError);
        }

        apiOk = true;
      } catch (apiErr) {
        console.warn('API error (ignored, lead will still be captured):', apiErr);
      }

      // ✅ Always capture lead
      saveToLocalStorage(payload);
      openWhatsApp(payload);

      setSubmitted(true);

      setTimeout(() => {
        setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
        setSubmitted(false);
      }, 3000);

    } catch (err) {
      setError(err?.message || 'Something went wrong');
      console.error('Contact submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-wrapper">
      <h2 className="section-title">Send us a Message</h2>

      {submitted ? (
        <div className="success-message">
          <h4>✓ Thank you, {formData.name}!</h4>
          <p>We&apos;ve received your message and will contact you soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="10-digit number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g., Demo Class Inquiry"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your message here..."
              rows="5"
            />
          </div>

          <button type="submit" className="btn btn-gold" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Sending...' : 'Send Message →'}
          </button>

          <p style={{ marginTop: 10, fontSize: 12, opacity: 0.75 }}>
            * Required fields. Leads go to WhatsApp + Admin dashboard.
          </p>
        </form>
      )}
    </div>
  );
}
