const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema({
    site: String,
    time: Number,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Activity", ActivitySchema);