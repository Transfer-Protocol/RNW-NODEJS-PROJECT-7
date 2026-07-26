const mongoose = require('mongoose');

/*
  Appointment ID
  Medicines
  Diagnosis
  Doctor Notes
*/

const prescriptionSchema = new mongoose.Schema({
  appointment: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: 'Appointment'
  },

  medicines: {
    type: String,
    required: true
  },

  diagnosis: {
    type: String,
    required: true
  },

  doctorNotes: {
    type: String,
    required: true
  }
});

const prescriptionModel = mongoose.model('Prescription', prescriptionSchema);
module.exports = prescriptionModel;
