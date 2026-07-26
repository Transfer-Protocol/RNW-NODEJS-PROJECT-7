const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: 'Patient'
  },

  doctor: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: 'Doctor'
  },

  department: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: 'Department'
  },

  appointmentDate: {
    type: String,
    required: true
  },

  appointmentTime: {
    type: String,
    required: true
  },

  status: {
    type: String,
    required: true
  }
});

const appointmentModel = mongoose.model('Appointment', appointmentSchema);
module.exports = appointmentModel;
