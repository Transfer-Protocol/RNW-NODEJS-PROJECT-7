const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        default: 'patient',
        enum: ['patient', 'receptionist', 'doctor', 'admin']
    },

    phoneNumber: {
        type: String,
        required: true
    }
});

const userModel = mongoose.model('User', userSchema);
module.exports = userModel;

/**
 * Name
Email
Password
Role (Admin, Doctor, Receptionist, and Patient)
Mobile Number

 */