const mongoose = require('mongoose');

const { Schema } = mongoose;
mongoose.Promise = global.Promise;

const otpSch1 = new Schema(
    {
        
  
    email: { type: String, required: true},
    otp: { type: String },
    otpExpires: { type: Date }
    
    }
);

module.exports =
    mongoose.models.optmodel || mongoose.model('otpval', otpSch1);
