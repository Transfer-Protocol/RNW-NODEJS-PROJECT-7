const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');

const profileFolder = path.join(__dirname, '..', 'public', 'doctors', 'profile-image');

const doctorSchema = new mongoose.Schema({
    department: {
        type: mongoose.Schema.ObjectId,
        required: true,
        ref: 'Department'
    },

    name: {
        type: String,
        required: true
    },

    qualification: {
        type: String,
        required: true
    },

    specialization: {
        type: String,
        required: true
    },

    experience: {
        type: String,
        required: true
    },

    contactNumber: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    profileImageUrl: {
        type: String,
        required: true
    }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, profileFolder);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + '-.' + file.originalname.split('.').at(-1));
  }
});

doctorSchema.statics.storage = multer({storage}).single('profileImage');
doctorSchema.statics.profilePath = profileFolder;

const doctorModel = mongoose.model('Doctor', doctorSchema);
module.exports = doctorModel;
