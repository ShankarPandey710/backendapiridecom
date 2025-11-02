const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  provider: { type: String, required: true },
  fare: { type: Number, required: true },
  time: { type: String, required: true },
  pickup: { type: String, required: true },
  drop: { type: String, required: true },
  status: { type: String, default: "Confirmed" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
