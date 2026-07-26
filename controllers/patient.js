const patientModel = require('../models/patient');

module.exports.addPatient = async (req, res) => {
    const data = req.body;
    try {
        const result = await patientModel.create(data);
        return res.status(201).json({
            status: 201,
            message: 'Patient added!',
            returnedId: result._id
        });
    } catch {
        return res.status(400).json({
            status: 400,
            message: 'Please provide a complete parameters!',
        });
    }
}

module.exports.getPatients = async (_, res) => {
    const patients = await patientModel.find();
    res.status(200).json({
        status: 200,
        message: 'Data retrieved!',
        data: patients
    });
}

module.exports.getPatientById = async (req, res) => {
    const id = req.params.id;
    const data = await patientModel.findById(id);
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data not found!'
        })
    }

    return res.status(200).json({
        status: 200,
        message: 'Patient found!',
        data
    });
}

module.exports.putPatientById = async (req, res) => {
    const id = req.params.id;
    let data = await patientModel.findById(id);
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data does not exists!'
        })
    }

    await patientModel.findByIdAndUpdate(id, req.body);
    data = await patientModel.findById(id);

    return res.status(200).json({
        status: 200,
        message: 'Patient\'s data changed!',
        data
    });
}

module.exports.deletePatientById = async (req, res) => {
    const id = req.params.id;
    let data = await patientModel.findByIdAndDelete(id);

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'No items found!'
        });
    }

    return res.status(200).json({
        status: 200,
        message: 'Patient data deleted successfully!',
        previous_data: data
    })
}
