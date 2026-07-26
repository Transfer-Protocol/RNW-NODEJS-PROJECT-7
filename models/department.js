const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    }
});

const departmentModel = mongoose.model('Department', departmentSchema);
module.exports = departmentModel;
