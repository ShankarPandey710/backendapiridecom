require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const compareRoutes = require('./routes/compareRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('🚕 QuickRideCompare API is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/compare', compareRoutes);
app.use('/api/bookings', bookingRoutes);

app.use(errorHandler); 

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
  console.error(" MONGO_URI not found in .env file");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log(' MongoDB connected');
    app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error(' MongoDB connection error:', err.message);
  });
