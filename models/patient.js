const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  age: {
    type: String,
    required: true
  },

  gender: {
    type: String,
    required: true,
    enum: [
      'male',
      'female'
    ]
  },

  address: {
    type: String,
    required: true
  },

  mobileNumber: {
    type: String,
    required: true
  },

  bloodGroup: {
    type: String,
    required: true
  }
});

const patientModel = mongoose.model('Patient', patientSchema);
module.exports = patientModel;
