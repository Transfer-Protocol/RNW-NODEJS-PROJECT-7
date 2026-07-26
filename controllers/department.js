const departmentModel = require('../models/department');

module.exports.addDepartment = async (req, res) => {
    const data = req.body;
    try {
        const result = await departmentModel.create(data);
        return res.status(201).json({
            status: 201,
            message: 'Department created!',
            returnedId: result._id
        });
    } catch {
        return res.status(201).json({
            status: 400,
            message: 'Please provide a complete parameters!',
        });
    }
}

module.exports.getDepartments = async (_, res) => {
    const departments = await departmentModel.find();
    res.status(200).json({
        status: 200,
        message: 'Data retrieved!',
        data: departments
    });
}

module.exports.getDepartmentById = async (req, res) => {
    const id = req.params.id;
    const data = await departmentModel.findById(id);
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

module.exports.putDepartmentById = async (req, res) => {
    const id = req.params.id;
    let data = await departmentModel.findById(id);
    // console.log(id)

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'Data does not exists!'
        })
    }

    await departmentModel.findByIdAndUpdate(id, req.body);
    data = await departmentModel.findById(id); 

    return res.status(200).json({
        status: 200,
        message: 'Department changed!',
        data
    });
}

module.exports.deleteDepartmentById = async (req, res) => {
    const id = req.params.id;
    let data = await departmentModel.findByIdAndDelete(id);

    if (!data) {
        return res.status(404).json({
            status: 404,
            message: 'No items found!'
        });
    }

    return res.status(200).json({
        status: 200,
        message: 'Department deleted successfully!',
        previous_data: data
    })
}