import { connectDB } from '@/lib/mongodb';
import AdmissionInquiry from '@/lib/models/AdmissionInquiry';
import { sendAdmissionInquiryEmail } from '@/lib/email';

export async function POST(req) {
  try {
    await connectDB();

    const { name, phone, email, studentClass, stream, subjects, parentName, message } = await req.json();

    if (!name || !phone || !studentClass) {
      return Response.json(
        { error: 'Student name, phone, and class are required' },
        { status: 400 }
      );
    }

    const inquiry = new AdmissionInquiry({
      name,
      phone,
      email,
      studentClass,
      stream,
      subjects,
      parentName,
      message,
    });

    await inquiry.save();

    // Send email notification
    try {
      await sendAdmissionInquiryEmail(name, phone, email, studentClass, stream);
    } catch (emailError) {
      console.error('Email sending failed (non-critical):', emailError);
    }

    return Response.json(
      { success: true, message: 'Admission inquiry submitted successfully!', id: inquiry._id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in admission inquiry:', error);
    return Response.json(
      { error: 'Failed to submit admission inquiry' },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    await connectDB();
    const inquiries = await AdmissionInquiry.find().sort({ createdAt: -1 }).limit(100);
    return Response.json({ success: true, data: inquiries }, { status: 200 });
  } catch (error) {
    return Response.json({ error: 'Failed to fetch inquiries' }, { status: 500 });
  }
}
