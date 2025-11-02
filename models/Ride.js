const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  name: { type: String, required: true },
  fare: { type: Number, required: true },
  eta: { type: Number, required: true },
  capacity: { type: Number, default: 4 },
  pickup: { type: String, required: true },
  drop: { type: String, required: true },
});

module.exports = mongoose.model("Ride", rideSchema);
