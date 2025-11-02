
const express = require('express');
const router = express.Router();

const routeDistances = {
  "Vijayawada-Guntur": 30,
  "Vijayawada-Tenali": 35,
  "Guntur-Tenali": 20,
  "Guntur-Ongole": 110,
  "Guntur-Narasaraopeta": 60,
  "Vijayawada-Ongole": 150,
  "Tenali-Ongole": 95,
  "Tenali-Narasaraopeta": 70,
};

const fareRates = { rapido: 3, ola: 4, uber: 5 };
const avgSpeeds = { rapido: 40, ola: 35, uber: 45 };

function generateRides(distance) {
  return [
    {
      name: "🚲 Rapido Bike",
      brand: "rapido",
      capacity: 1,
      fare: distance * fareRates.rapido,
      eta: Math.round((distance / avgSpeeds.rapido) * 60),
    },
    {
      name: "🚘 Ola Auto",
      brand: "ola",
      capacity: 2,
      fare: distance * fareRates.ola,
      eta: Math.round((distance / avgSpeeds.ola) * 60),
    },
    {
      name: "🚗 Uber Mini",
      brand: "uber",
      capacity: 3,
      fare: distance * fareRates.uber,
      eta: Math.round((distance / avgSpeeds.uber) * 60),
    },
  ];
}

router.get('/:routeKey', (req, res) => {
  const { routeKey } = req.params;

  const distance =
    routeDistances[routeKey] ||
    routeDistances[routeKey.split('-').reverse().join('-')]; 

  if (!distance) {
    return res.status(404).json({
      message: " Route not found. Please select a valid pickup and drop combination.",
    });
  }

  const rides = generateRides(distance);
  res.json({ rides });
});

router.get('/', (req, res) => {
  const { pickup, drop } = req.query;
  if (!pickup || !drop) {
    return res.status(400).json({ message: 'pickup and drop required' });
  }

  const routeKey = `${pickup}-${drop}`;
  const distance =
    routeDistances[routeKey] ||
    routeDistances[routeKey.split('-').reverse().join('-')];

  if (!distance) {
    return res.status(404).json({ message: 'Route not found' });
  }

  const rides = generateRides(distance);
  res.json({ rides });
});

module.exports = router;
