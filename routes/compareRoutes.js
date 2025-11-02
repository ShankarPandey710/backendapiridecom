const express = require('express');
const router = express.Router();
const { compareFares } = require('../controllers/compareController');

router.post('/', compareFares);

module.exports = router;

