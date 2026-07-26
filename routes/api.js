const router = require('express').Router();

const userCtl = require('../controllers/user');
const departmentsCtl = require('../controllers/department');
const doctorCtl = require('../controllers/doctor');
const patientCtl = require('../controllers/patient');
const appointmentCtl = require('../controllers/appointment');
const prescriptionCtl = require('../controllers/prescription');
const reportCtl = require('../controllers/report');

const doctorModel = require('../models/doctor');
const reportModel = require('../models/report');

const protection = require('../middleware/routeProtect');
const processMiddleware = require('../middleware/process');


// auth
router.post('/register', userCtl.register);
router.post('/login', userCtl.login);
router.put('/change-password', userCtl.changePassword);

// Department
router.post('/departments', protection.loginProtect, protection.roleProtect('admin'), departmentsCtl.addDepartment);
router.get('/departments', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), departmentsCtl.getDepartments);
router.get('/departments/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), departmentsCtl.getDepartmentById);
router.put('/departments/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), departmentsCtl.putDepartmentById);
router.delete('/departments/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), departmentsCtl.deleteDepartmentById);

// Doctor
router.post('/doctors', processMiddleware.multerProcess(doctorModel.storage), protection.loginProtect, protection.roleProtect('admin'), doctorCtl.addDoctor);
router.get('/doctors', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist', 'patient'), doctorCtl.getDoctors);
router.get('/doctors/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist', 'patient'), doctorCtl.getDoctorById);
router.put('/doctors/:id', processMiddleware.multerProcess(doctorModel.storage), protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist', 'patient'), doctorCtl.putDoctorById);
router.delete('/doctors/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist', 'patient'), doctorCtl.deleteDoctorById);


// Patient
router.post('/patients', protection.loginProtect, protection.roleProtect('admin'), patientCtl.addPatient);
router.get('/patients', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), patientCtl.getPatients);
router.get('/patients/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), patientCtl.getPatientById);
router.put('/patients/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), patientCtl.putPatientById);
router.delete('/patients/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), patientCtl.deletePatientById);

// Appointment --
router.post('/appointments', protection.loginProtect, protection.roleProtect('admin'), appointmentCtl.addAppointment);
router.get('/appointments', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), appointmentCtl.getAppointments);
router.get('/appointments/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), appointmentCtl.getAppointmentById);
router.put('/appointments/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), appointmentCtl.putAppointmentById);
router.delete('/appointments/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), appointmentCtl.deleteAppointmentById);

// Prescription --
router.post('/prescriptions', protection.loginProtect, protection.roleProtect('admin'), prescriptionCtl.addPrescription);
router.get('/prescriptions', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), prescriptionCtl.getPrescriptions);
router.get('/prescriptions/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), prescriptionCtl.getPrescriptionById);
router.put('/prescriptions/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), prescriptionCtl.putPrescriptionById);
router.delete('/prescriptions/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), prescriptionCtl.deletePrescriptionById);

// Medical Report --
router.post('/reports', processMiddleware.multerProcess(reportModel.storage), protection.loginProtect, protection.roleProtect('admin'), reportCtl.addReport);
router.get('/reports', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), reportCtl.getReports);
router.get('/reports/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), reportCtl.getReportById);
router.put('/reports/:id', processMiddleware.multerProcess(reportModel.storage), protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), reportCtl.putReportById);
router.delete('/reports/:id', protection.loginProtect, protection.roleProtect('admin', 'doctor', 'receptionist'), reportCtl.deleteReportById);

module.exports = router;
