const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    place: { type: String, required: true },
    complaint: { type: String, required: true },
    imageUrl: { type: String },
  
});

module.exports = mongoose.model('Complaint', complaintSchema);
