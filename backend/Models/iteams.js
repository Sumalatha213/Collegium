const mongoose = require('mongoose');

// Define the Lost and Found Item schema
const itemSchema = new mongoose.Schema({
    name: String,
    rollno: String,
    itemName: String,
    description: String,
    place: String,
    phone: String,
    email: String,
    type: {
        type: String,
        enum: ['lost', 'found'],
        required: true
    },
    image: String,
}, { timestamps: true });

// Create a model for the items
const Item = mongoose.model('Item', itemSchema);
