const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean,
});

const Employee = mongoose.model('Employee', employeeSchema);

// Correct export statement
module.exports = Employee;
