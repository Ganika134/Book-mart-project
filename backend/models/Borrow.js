import mongoose from 'mongoose';

const borrowSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
  borrowDate: { type: Date, default: Date.now },
  dueDate: { type: Date },
  returnDate: { type: Date },
  status: { type: String, enum: ['Borrowed','Returned','Overdue'], default: 'Borrowed' }
}, { timestamps: true });

export default mongoose.model('Borrow', borrowSchema);
