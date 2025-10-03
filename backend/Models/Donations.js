// Models/Donations.js
const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donationPurpose: {
    type: String,
    required: true,
  },
  donationWho: {
    type: String,
    required: true,
  },
  personImage: { // Field for storing the person's image
    type: String,
    required: true,
  },
  qrScanImage: { // Field for storing the QR scan image
    type: String,
    required: true,
  },
}, { timestamps: true }); // Optional: Automatically manage createdAt and updatedAt fields

module.exports = mongoose.model('Donation', donationSchema);
