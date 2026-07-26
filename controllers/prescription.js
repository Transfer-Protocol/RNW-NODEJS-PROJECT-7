const prescriptionModel = require('../models/prescription');

module.exports.addPrescription = async (req, res) => {
    const data = req.body;
    try {
        const result = await prescriptionModel.create(data).populate('appointment');
        return res.status(201).json({
            status: 201,
            message: 'Prescription created!',
            returnedId: result._id
        });
    } catch {
        return res.status(201).json({
            status: 400,
            message: 'Please provide a complete parameters!',
        });
    }
}

module.exports.getPrescriptions = async (_, res) => {
    const departments = await prescriptionModel.find().populate('appointment');
    res.status(200).json({
        status: 200,
        message: 'Data retrieved!',
        data: departments
    });
}

module.exports.getPrescriptionById = async (req, res) => {
    const id = req.params.id;
    const data = await prescriptionModel.findById(id).populate('appointment');
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data not found!'
        })
    }

    return res.status(200).json({
        status: 200,
        message: 'Prescription found!',
        data
    });
}

module.exports.putPrescriptionById = async (req, res) => {
    const id = req.params.id;
    let data = await prescriptionModel.findById(id);
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data does not exists!'
        })
    }

    await prescriptionModel.findByIdAndUpdate(id, req.body);
    data = await prescriptionModel.findById(id).populate('appointment');

    return res.status(200).json({
        status: 200,
        message: 'Prescription changed!',
        data
    });
}

module.exports.deletePrescriptionById = async (req, res) => {
    const id = req.params.id;
    const data = await prescriptionModel.findByIdAndDelete(id).populate('appointment');

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'No items found!'
        });
    }

    return res.status(200).json({
        status: 200,
        message: 'Prescription deleted successfully!',
        previous_data: data
    })
}
