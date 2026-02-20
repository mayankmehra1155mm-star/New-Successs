import { connectDB } from '@/lib/mongodb';
import ContactForm from '@/lib/models/ContactForm';
import { sendContactFormEmail } from '@/lib/email';

export async function POST(req) {
  try {
    await connectDB();

    const { name, phone, email, subject, message } = await req.json();

    if (!name || !phone || !message) {
      return Response.json(
        { error: 'Name, phone, and message are required' },
        { status: 400 }
      );
    }

    const contact = new ContactForm({
      name,
      phone,
      email,
      subject,
      message,
    });

    await contact.save();

    // Send email notification
    try {
      await sendContactFormEmail(name, email, phone, subject, message);
    } catch (emailError) {
      console.error('Email sending failed (non-critical):', emailError);
    }

    return Response.json(
      { success: true, message: 'Contact form submitted successfully!', id: contact._id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in contact form:', error);
    return Response.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    await connectDB();
    const contacts = await ContactForm.find().sort({ createdAt: -1 }).limit(100);
    return Response.json({ success: true, data: contacts }, { status: 200 });
  } catch (error) {
    return Response.json({ error: 'Failed to fetch contacts' }, { status: 500 });
  }
}
