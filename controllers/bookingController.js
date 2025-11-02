const Booking = require('../models/Booking');
const User = require('../models/User');
const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Create booking
exports.createBooking = async (req, res) => {
  try {
    const { provider, fare, time, pickup, drop } = req.body;
    const userId = req.user.userId;

    if (!provider || !fare || !pickup || !drop) {
      return res.status(400).json({ message: 'Missing required booking details' });
    }

    // Get user details
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Create booking
    const booking = new Booking({
      userId,
      provider,
      fare,
      time,
      pickup,
      drop,
      status: 'Confirmed',
    });

    await booking.save();

    // Send confirmation email
    try {
      const transporter = createTransporter();
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: 'Ride Booking Confirmation - QuickRideCompare',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #4CAF50;">🎉 Ride Booking Confirmed!</h2>
            <p>Hello ${user.name},</p>
            <p>Your ride booking has been confirmed successfully.</p>
            <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>Booking Details:</h3>
              <p><strong>Provider:</strong> ${provider}</p>
              <p><strong>Pickup:</strong> ${pickup}</p>
              <p><strong>Drop:</strong> ${drop}</p>
              <p><strong>Fare:</strong> ₹${fare}</p>
              <p><strong>Estimated Time:</strong> ${time}</p>
              <p><strong>Status:</strong> ${booking.status}</p>
              <p><strong>Booking ID:</strong> ${booking._id}</p>
            </div>
            <p>Thank you for using QuickRideCompare!</p>
            <p>Best regards,<br>QuickRideCompare Team</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log('Confirmation email sent to:', user.email);
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      // Don't fail the booking if email fails
    }

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error during booking creation' });
  }
};

// Get user bookings
exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.userId;

    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });

    res.json({
      bookings,
      count: bookings.length,
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error while fetching bookings' });
  }
};

