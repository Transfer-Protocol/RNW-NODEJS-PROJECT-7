const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const models = {}
models.user = require('../models/user');

module.exports.register = async (req, res) => {
    const data = req.body;
    if (!data.password || !data.email){
        return res.status(400).json({
            'status': 400,
            'message': 'Please provide a complete and accurate information!'
        });
    }

    if ((await models.user.findOne({email: data.email})) !== null) {
        return res.status(409).json({
            'status': 409,
            'message': 'Email ID already exists'
        });
    }

    data.password = await bcrypt.hash(data.password, 10);

    try {
        await models.user.create(data);
        res.status(201).json({
            'status': 201,
            'message': 'User created successfully!'
        });

    } catch {
        return res.status(400).json({
            'status': 400,
            'message': 'Please provide a complete and accurate information!'
        });
    }
}

module.exports.login = async (req, res) => {
    const data = req.body;
    if (!data.email || !data.password) {
        return res.status(400).json({
            'status': 400,
            'message': 'Please provide a complete and accurate information!'
        });
    }

    const user = await models.user.findOne({email: data.email});

    if (!user) {
        return res.status(404).json({
            'status': 404,
            'message': 'Email ID is not registered!'
        });
    }

    const passwordMatched = await bcrypt.compare(data.password, user.password);

    if (!passwordMatched) {
        return res.status(401).json({
            'status': 401,
            'message': 'Password is incorrect!'
        });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie('token', token, {
        maxAge: 1000 * 60 * 60 * 24
    });

    res.status(200).json({
        status: 200,
        message: 'Logged in successfully!'
    });
}

module.exports.changePassword = async (req, res) => {
    const data = req.body;
    if (!data.password || !data.email || !data.newPassword) {
        return res.status(403).json({
            status: 403,
            message: 'Please provide complete information!'
        });
    }

    const user = await models.user.findOne({email: data.email});

    if (!user) {
        return res.status(404).json({
            status: 404,
            message: 'Email ID is not registered!'
        });
    }

    const passwordMatch = await bcrypt.compare(data.password, user.password);

    if (!passwordMatch) {
        return res.status(401).json({
            status: 401,
            message: 'Old password incorrect!'
        });
    }

    await models.user.findOneAndUpdate({email: data.email}, {password: await bcrypt.hash(data.newPassword, 10)});

    res.status(200).json({
        status: 200,
        message: 'User password updated successfully'
    })
}