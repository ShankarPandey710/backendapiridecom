const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  name: String,
  brand: String,
  capacity: Number,
  fare: Number,
  eta: Number,
});

const routeSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  rides: [rideSchema],
});

module.exports = mongoose.model("Route", routeSchema);
