const mongoose = require('mongoose');

const UserLogSchema = new mongoose.Schema({
    date: { type: String, required: true }, // YYYY-MM-DD
    caloriesConsumed: { type: Number, default: 0 },
    gymMinutes: { type: Number, default: 0 },
    foodItems: [{ name: String, cals: Number }],
    waterIntake: { type: Number, default: 0 }
});

module.exports = mongoose.model('UserLog', UserLogSchema);