import mongoose from 'mongoose';

const ContactFormSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  subject: String,
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: 'new', enum: ['new', 'replied', 'spam'] }
});

export default mongoose.models.ContactForm || mongoose.model('ContactForm', ContactFormSchema);
