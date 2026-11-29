let mongoose = require('mongoose');

// Create the service record model
let serviceModel = mongoose.Schema({
    vehicle: String,
    service: String,
    date: String,
    cost: Number,
    status: String
});

module.exports = mongoose.model('Service', serviceModel);