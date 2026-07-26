const jwt = require('jsonwebtoken');
const userModel = require('../models/user');

module.exports.loginProtect = async function(req, res, next) {
    // console.log(req.body)
    try {
        const data = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
        const user = await userModel.findById(data.id);
        if (!user) {
            return res.status(410).json({
                status: 410,
                message: 'You need to authenticate first!'
            });
        }

        req.user = user;
        next();
    } catch {
        return res.status(401).json({
            status: 401,
            message: 'Invalid token!'
        });
    }
}

module.exports.roleProtect = function(...roles) {
    return function (req, res, next) {
        const user = req.user;
        const role = user.role;
        if (!roles.includes(role)) {
            return res.status(403).json({
                status: 403,
                message: 'Access Denied (because of your role)!'
            })
        }

        next();
    }
}
