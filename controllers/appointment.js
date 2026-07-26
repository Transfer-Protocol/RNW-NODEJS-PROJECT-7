const appointmentModel = require('../models/appointment');

module.exports.addAppointment = async (req, res) => {
    const data = req.body;
    try {
        const result = await appointmentModel.create(data);
        return res.status(201).json({
            status: 201,
            message: 'Appointment created!',
            returnedId: result._id
        });
    } catch {
        return res.status(201).json({
            status: 400,
            message: 'Please provide a complete parameters!',
        });
    }
}

module.exports.getAppointments = async (_, res) => {
    const departments = await appointmentModel.find().populate(['patient', 'doctor', 'department']);
    res.status(200).json({
        status: 200,
        message: 'Data retrieved!',
        data: departments
    });
}

module.exports.getAppointmentById = async (req, res) => {
    const id = req.params.id;
    const data = await appointmentModel.findById(id).populate(['patient', 'doctor', 'department']);
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data not found!'
        })
    }

    return res.status(200).json({
        status: 200,
        message: 'Department found!',
        data
    });
}

module.exports.putAppointmentById = async (req, res) => {
    const id = req.params.id;
    let data = await appointmentModel.findById(id);
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data does not exists!'
        })
    }

    await appointmentModel.findByIdAndUpdate(id, req.body);
    data = await appointmentModel.findById(id).populate(['patient', 'doctor', 'department']);

    return res.status(200).json({
        status: 200,
        message: 'Appointment changed!',
        data
    });
}

module.exports.deleteAppointmentById = async (req, res) => {
    const id = req.params.id;
    let data = await appointmentModel.findByIdAndDelete(id).populate(['patient', 'doctor', 'department']);

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'No items found!'
        });
    }

    return res.status(200).json({
        status: 200,
        message: 'Appointment deleted successfully!',
        previous_data: data
    })
}
