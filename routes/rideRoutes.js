// const express = require('express');
// const Ride = require('../models/Ride');

// const router = express.Router();

// // GET /api/rides?pickup=X&drop=Y&sort=price|eta
// router.get('/', async (req, res) => {
//   const { pickup, drop, sort } = req.query;
//   try {
//     if (!pickup || !drop) return res.status(400).json({ message: 'pickup and drop required' });

//     // simple regex match to be flexible
//     const rides = await Ride.find({
//       pickup: new RegExp(`^${pickup}$`, 'i'),
//       drop: new RegExp(`^${drop}$`, 'i')
//     });

//     if (sort === 'eta') {
//       rides.sort((a,b) => a.eta - b.eta);
//     } else {
//       rides.sort((a,b) => a.fare - b.fare);
//     }

//     res.json({ rides });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // optional: get single ride
// router.get('/:id', async (req, res) => {
//   try {
//     const r = await Ride.findById(req.params.id);
//     if (!r) return res.status(404).json({ message: 'Ride not found' });
//     res.json(r);
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;


// const express = require("express");
// const Ride = require("../models/Ride");

// const router = express.Router();

// // ✅ GET /api/rides?pickup=X&drop=Y&sort=price|eta
// router.get("/", async (req, res) => {
//   const { pickup, drop, sort } = req.query;

//   try {
//     if (!pickup || !drop) {
//       return res.status(400).json({ message: "pickup and drop required" });
//     }

//     // Match rides whose 'route' contains both pickup and drop
//     const rides = await Ride.find({
//       route: { $regex: new RegExp(`${pickup}.*${drop}|${drop}.*${pickup}`, "i") },
//     });

//     // Sort based on query param
//     if (sort === "eta") {
//       rides.sort((a, b) => a.eta - b.eta);
//     } else {
//       rides.sort((a, b) => a.fare - b.fare);
//     }

//     res.json({ rides });
//   } catch (err) {
//     console.error("❌ Error fetching rides:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Optional: get single ride by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const ride = await Ride.findById(req.params.id);
//     if (!ride) {
//       return res.status(404).json({ message: "Ride not found" });
//     }
//     res.json(ride);
//   } catch (err) {
//     console.error("❌ Error fetching ride:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;


// // server/routes/rideRoutes.js
// const express = require("express");
// const Ride = require("../models/Ride");
// const router = express.Router();

// // GET /api/rides?pickup=X&drop=Y&sort=price|eta
// router.get("/", async (req, res) => {
//   const { pickup, drop, sort } = req.query;

//   try {
//     if (!pickup || !drop) {
//       return res.status(400).json({ message: "pickup and drop required" });
//     }

//     const rides = await Ride.find({
//       pickup: { $regex: new RegExp(pickup, "i") },
//       drop: { $regex: new RegExp(drop, "i") },
//     });

//     if (sort === "eta") {
//       rides.sort((a, b) => a.eta - b.eta);
//     } else {
//       rides.sort((a, b) => a.fare - b.fare);
//     }

//     res.json({ rides });
//   } catch (err) {
//     console.error("❌ Error fetching rides:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;


const express = require("express");
const Ride = require("../models/Ride");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { pickup, drop, sort } = req.query;

    if (!pickup || !drop) {
      return res
        .status(400)
        .json({ message: "Pickup or drop location missing!" });
    }

    const rides = await Ride.find({
      pickup: new RegExp(`^${pickup}$`, "i"),
      drop: new RegExp(`^${drop}$`, "i"),
    });

    if (!rides.length) {
      return res.status(404).json({ message: "No rides found for this route." });
    }

    if (sort === "eta") {
      rides.sort((a, b) => a.eta - b.eta);
    } else {
      rides.sort((a, b) => a.fare - b.fare);
    }

    res.json({ rides });
  } catch (err) {
    console.error("❌ Error fetching rides:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
