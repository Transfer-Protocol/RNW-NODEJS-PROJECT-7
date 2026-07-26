const reportModel = require('../models/report');
const fs = require('fs');
const path = require('path');

module.exports.addReport = async (req, res) => {
  req.body.reportFileUrl = '/medical-reports/file/' + req.file?.filename;

  try {
    const data = await reportModel.create(req.body);
    return res.status(201).json({
      status: 201,
      message: 'Reports successfully added!',
      dataId: data._id
    })
  } catch (err){
    console.log(err)
    return res.status(400).json({
      status: 400,
      message: 'Improperly embedded data!'
    })
  }
}

module.exports.getReports = async (req, res) => {
  const doctors = await reportModel.find().populate('patient');
  return res.status(200).json({
    status: 200,
    message: 'Reports fetched!',
    data: doctors
  })
}

module.exports.getReportById = async (req, res) => {
  const id = req.params.id;

  const data = await reportModel.findById(id).populate('patient');

  if (!data) {
    return res.status(404).json({
      status: 404,
      message: 'Report with this ID doesn\'t exists!'
    });
  }

  return res.status(200).json({
    status: 200,
    message: 'Reports found!',
    data
  });
}

module.exports.putReportById = async (req, res) => {
  const id = req.params.id;
  if (req.file) {
    req.body.reportFileUrl = '/medical-reports/file/' + req.file?.filename;
  }

  const data = await reportModel.findByIdAndUpdate(id, req.body).populate('patient');

  if (!data) {
    return res.status(404).json({
      status: 404,
      message: 'Report with this ID doesn\'t exists!'
    });
  }

  if (req.file) {
    fs.unlinkSync(path.join(reportModel.folderPath, '..', '..', data.reportFileUrl));
  }

  return res.status(200).json({
    status: 200,
    message: 'Report updated successfully!',
    previousData: data,
    newData: await reportModel.findById(id).populate('patient')
  })
}

module.exports.deleteReportById = async (req, res) => {
  const id = req.params.id;
  let data = await reportModel.findByIdAndDelete(id).populate('patient');

  if (!data) {
      return res.status(404).json({
          status: 404,
          message: 'No items found!'
      });
  }

  fs.unlinkSync(path.join(reportModel.folderPath, '..', '..', data.reportFileUrl));

  return res.status(200).json({
      status: 200,
      message: 'Report data deleted successfully!',
      previous_data: data
  })
}
