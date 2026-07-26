const doctorModel = require('../models/doctor');
const fs = require('fs');
const path = require('path');

module.exports.addDoctor = async (req, res) => {
  req.body.profileImageUrl = '/doctors/profile-image/' + req.file?.filename;

  try {
    const data = await doctorModel.create(req.body);
    return res.status(201).json({
      status: 201,
      message: 'Doctor successfully added!',
      data: data.populate('department')
    })
  } catch {
    return res.status(400).json({
      status: 400,
      message: 'Improperly embedded data!'
    })
  }
}

module.exports.getDoctors = async (req, res) => {
  const doctors = await doctorModel.find().populate('department');
  return res.status(200).json({
    status: 200,
    message: 'Doctors fetched!',
    data: doctors
  })
}

module.exports.getDoctorById = async (req, res) => {
  const id = req.params.id;

  const data = await doctorModel.findById(id).populate('department');

  if (!data) {
    return res.status(404).json({
      status: 404,
      message: 'Doctor with this ID doesn\'t exists!'
    });
  }

  return res.status(200).json({
    status: 200,
    message: 'Doctor found!',
    data
  });
}

module.exports.putDoctorById = async (req, res) => {
  const id = req.params.id;
  if (req.file) {
    req.body.profileImageUrl = '/doctors/profile-image/' + req.file?.filename;
  }

  const data = await doctorModel.findByIdAndUpdate(id, req.body);

  if (!data) {
    return res.status(404).json({
      status: 404,
      message: 'Doctor with this ID doesn\'t exists!'
    });
  }

  if (req.file) {
    fs.unlinkSync(path.join(doctorModel.profilePath, '..', '..', data.profileImageUrl));
  }

  return res.status(200).json({
    status: 200,
    message: 'Doctor updated successfully!',
    previousData: data.populate('department'),
    newData: await doctorModel.findById(id).populate('department')
  })
}

module.exports.deleteDoctorById = async (req, res) => {
  const id = req.params.id;
  let data = await doctorModel.findByIdAndDelete(id);

  if (!data) {
      return res.status(404).json({
          status: 404,
          message: 'No items found!'
      });
  }

  fs.unlinkSync(path.join(doctorModel.profilePath, '..', '..', data.profileImageUrl));

  return res.status(200).json({
      status: 200,
      message: 'Doctor\'s data deleted successfully!',
      previous_data: data.populate('department')
  })
}
