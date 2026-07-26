const mongoose = require('mongoose');
const path = require('path');
const multer = require('multer');

const medicalReportFilesFolder = path.join(__dirname, '..', 'public', 'medical-reports', 'file');

const medicalReportSchema = new mongoose.Schema({
    patient: {
      type: mongoose.Schema.ObjectId,
      required: true,
      ref: 'Patient'
    },

    reportTitle: {
      type: String,
      required: true
    },

    reportFileUrl: {
      type: String,
      required: true
    },

    uploadDate: {
      type: String,
      required: true
    }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, medicalReportFilesFolder);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + '-.' + file.originalname.split('.').at(-1));
  }
});

medicalReportSchema.statics.storage = multer({storage}).single('reportFile');
medicalReportSchema.statics.folderPath = medicalReportFilesFolder;

const medicalReportModel = mongoose.model('Report', medicalReportSchema);
module.exports = medicalReportModel;
