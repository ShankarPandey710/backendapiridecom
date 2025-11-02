const express = require('express');
const auth = require('../middleware/auth');
const Booking = require('../models/Booking');
const Ride = require('../models/Ride');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { rideId, pickup, drop } = req.body;
  if (!rideId) return res.status(400).json({ message: 'rideId required' });

  try {
    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ message: 'Ride not found' });

    const booking = new Booking({
      userEmail: req.user.email,
      rideId: ride._id,
      pickup: pickup || ride.pickup,
      drop: drop || ride.drop,
      fare: ride.fare,
      eta: ride.eta
    });

    await booking.save();

    res.json({ booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});


router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userEmail: req.user.email }).populate('rideId');
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
