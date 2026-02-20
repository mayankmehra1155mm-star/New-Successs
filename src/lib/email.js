import nodemailer from 'nodemailer';

// Local testing: Use ethereal email service (free for testing)
let transporter;

async function initTransporter() {
  if (!transporter) {
    // For production, use real SMTP
    // For development, create ethereal test account
    if (process.env.NODE_ENV === 'production') {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
    } else {
      // Development: Use console logging
      transporter = {
        sendMail: async (options) => {
          console.log('\n📧 EMAIL NOTIFICATION:');
          console.log('To:', options.to);
          console.log('Subject:', options.subject);
          console.log('Text:', options.text);
          console.log('---\n');
          return { messageId: 'dev-mode' };
        }
      };
    }
  }
  return transporter;
}

export async function sendEmail(to, subject, text, html) {
  try {
    const transport = await initTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@newsuccesscareer.com',
      to,
      subject,
      text,
      html: html || text,
    };

    const result = await transport.sendMail(mailOptions);
    console.log('✓ Email sent:', result.messageId);
    return result;
  } catch (error) {
    console.error('✗ Error sending email:', error);
    throw error;
  }
}

export async function sendDemoBookingConfirmation(studentName, studentEmail, studentPhone) {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@newsuccesscareer.com';
  
  // Email to student
  await sendEmail(
    studentEmail || adminEmail,
    'Demo Class Booking Confirmed - New Success Career Institute',
    `Hi ${studentName},\n\nThank you for booking a free demo class with us!\n\nWe'll contact you on ${studentPhone} shortly.\n\nBest regards,\nNew Success Career Institute`,
    `<h2>Demo Class Booking Confirmed</h2><p>Hi ${studentName},</p><p>Thank you for booking a free demo class with us!</p><p>We'll contact you on <strong>${studentPhone}</strong> shortly.</p><p>Best regards,<br>New Success Career Institute</p>`
  );

  // Email to admin
  await sendEmail(
    adminEmail,
    `New Demo Booking: ${studentName}`,
    `New demo class booking:\n\nName: ${studentName}\nPhone: ${studentPhone}\nEmail: ${studentEmail || 'Not provided'}`,
    `<h2>New Demo Class Booking</h2><table border="1" cellpadding="10"><tr><td><strong>Name</strong></td><td>${studentName}</td></tr><tr><td><strong>Phone</strong></td><td>${studentPhone}</td></tr><tr><td><strong>Email</strong></td><td>${studentEmail || 'Not provided'}</td></tr></table>`
  );
}

export async function sendContactFormEmail(name, email, phone, subject, message) {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@newsuccesscareer.com';

  // Email to admin
  await sendEmail(
    adminEmail,
    `New Contact Form: ${subject || name}`,
    `New contact form submission:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`,
    `<h2>New Contact Form Submission</h2><table border="1" cellpadding="10"><tr><td><strong>Name</strong></td><td>${name}</td></tr><tr><td><strong>Phone</strong></td><td>${phone}</td></tr><tr><td><strong>Email</strong></td><td>${email || 'Not provided'}</td></tr><tr><td><strong>Subject</strong></td><td>${subject || 'N/A'}</td></tr><tr><td><strong>Message</strong></td><td>${message}</td></tr></table>`
  );
}

export async function sendAdmissionInquiryEmail(name, phone, email, studentClass, stream) {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@newsuccesscareer.com';

  // Email to admin
  await sendEmail(
    adminEmail,
    `New Admission Inquiry: ${name} - Class ${studentClass}`,
    `New admission inquiry:\n\nStudent Name: ${name}\nClass: ${studentClass}\nStream: ${stream || 'N/A'}\nParent Phone: ${phone}\nParent Email: ${email || 'Not provided'}`,
    `<h2>New Admission Inquiry</h2><table border="1" cellpadding="10"><tr><td><strong>Student Name</strong></td><td>${name}</td></tr><tr><td><strong>Class</strong></td><td>${studentClass}</td></tr><tr><td><strong>Stream</strong></td><td>${stream || 'N/A'}</td></tr><tr><td><strong>Parent Phone</strong></td><td>${phone}</td></tr><tr><td><strong>Parent Email</strong></td><td>${email || 'Not provided'}</td></tr></table>`
  );
}
