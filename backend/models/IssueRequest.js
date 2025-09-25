const mongoose = require('mongoose');

const issueRequestSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  studentName: { type: String, required: true },
  bookId: { type: String, required: true },
  bookName: { type: String, required: true },
  requestedDate: { type: String, required: true },
  status: { type: String, enum: ['Requested', 'Issued', 'Rejected'], default: 'Requested', required: true }
}, { timestamps: true });

module.exports = mongoose.model('IssueRequest', issueRequestSchema);


