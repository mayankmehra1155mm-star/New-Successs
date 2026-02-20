import mongoose from 'mongoose';

const AdmissionInquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  studentClass: String,
  stream: String,
  subjects: [String],
  parentName: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: 'new', enum: ['new', 'contacted', 'enrolled', 'rejected'] }
});

export default mongoose.models.AdmissionInquiry || mongoose.model('AdmissionInquiry', AdmissionInquirySchema);
