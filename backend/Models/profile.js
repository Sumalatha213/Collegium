const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

  email: {
    type: String,
    required: true,
    unique: true,
  },
  profilePicture: {
    type: String, // To store the path of the uploaded profile picture
    required:true // Default value if no profile picture is uploaded
  }
 
});



const profiles = mongoose.model('profiles', userSchema);

module.exports = profiles;
