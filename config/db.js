const mongoose = require("mongoose");

mongoose.connect('mongodb://localhost:27017/API-TESTING')
    .then(() => {
        console.log('MongoDB: mongoose connected!')
    })
    .catch((err) => {
        console.error('Reason with MongoDB:', err)
    })

module.exports = mongoose;