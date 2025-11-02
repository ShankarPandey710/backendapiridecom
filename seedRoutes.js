// // seedRoutes.js
// require("dotenv").config();
// const connectDB = require("./db");
// const Route = require("./models/Route");

// const routeDistances = {
//   "Vijayawada-Guntur": 30,
//   "Vijayawada-Tenali": 35,
//   "Guntur-Tenali": 20,
//   "Guntur-Ongole": 110,
//   "Guntur-Narasaraopeta": 60,
//   "Vijayawada-Ongole": 150,
//   "Tenali-Ongole": 95,
//   "Tenali-Narasaraopeta": 70
// };

// const fareRates = { rapido: 3, ola: 4, uber: 5 };
// const avgSpeeds = { rapido: 40, ola: 35, uber: 45 };

// async function seed() {
//   await connectDB(process.env.MONGO_URI);
//   await Route.deleteMany({});
//   const entries = Object.entries(routeDistances);
//   for (const [route, distance] of entries) {
//     const rides = [
//       { name: "🚲 Rapido Bike", brand: "rapido", capacity: 1, fare: distance * fareRates.rapido, eta: Math.round((distance / avgSpeeds.rapido) * 60) },
//       { name: "🚘 Ola Auto", brand: "ola", capacity: 2, fare: distance * fareRates.ola, eta: Math.round((distance / avgSpeeds.ola) * 60) },
//       { name: "🚗 Uber Mini", brand: "uber", capacity: 3, fare: distance * fareRates.uber, eta: Math.round((distance / avgSpeeds.uber) * 60) }
//     ];
//     await Route.create({ key: route, rides });
//   }
//   console.log("Seeded routes.");
//   process.exit(0);
// }

// seed().catch(err => { console.error(err); process.exit(1); });



// server/seed.js
// require("dotenv").config();
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// // Import models
// const User = require("./models/User");
// const Ride = require("./models/Ride");
// const Booking = require("./models/Booking");
// const Route = require("./models/Route");

// // MongoDB connection
// const MONGO_URI = process.env.MONGO_URI;
// if (!MONGO_URI) {
//   console.error("❌ MONGO_URI not found in .env file");
//   process.exit(1);
// }

// const routeDistances = {
//   "Vijayawada-Guntur": 30,
//   "Vijayawada-Tenali": 35,
//   "Guntur-Tenali": 20,
//   "Guntur-Ongole": 110,
//   "Guntur-Narasaraopeta": 60,
//   "Vijayawada-Ongole": 150,
//   "Tenali-Ongole": 95,
//   "Tenali-Narasaraopeta": 70,
// };

// const fareRates = { rapido: 3, ola: 4, uber: 5 };
// const avgSpeeds = { rapido: 40, ola: 35, uber: 45 };

// async function seed() {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log("✅ MongoDB connected successfully");

//     // 🧹 Clear existing data
//     await Promise.all([
//       User.deleteMany({}),
//       Ride.deleteMany({}),
//       Booking.deleteMany({}),
//       Route.deleteMany({})
//     ]);
//     console.log("🧹 Cleared old data from all collections");

//     // 👤 Seed Users
//     const users = await User.insertMany([
//       {
//         email: "alice@example.com",
//         password: await bcrypt.hash("password123", 10),
//       },
//       {
//         email: "bob@example.com",
//         password: await bcrypt.hash("password456", 10),
//       },
//     ]);
//     console.log("👤 Users seeded");

//       // 🚗 Seed Rides
//     const rides = await Ride.insertMany([
//     {
//       name: "Ola Mini",
//       fare: 120,
//       eta: 5,
//       capacity: 4,
//       pickup: "Vijayawada",
//       drop: "Guntur",
//     },
//     {
//       name: "Uber Go",
//       fare: 150,
//       eta: 7,
//       capacity: 4,
//       pickup: "Vijayawada",
//       drop: "Tenali",
//     },
//     {
//       name: "Rapido Bike",
//       fare: 80,
//       eta: 3,
//       capacity: 1,
//       pickup: "Guntur",
//       drop: "Tenali",
//     },
//   ]);

//     console.log("🚗 Rides seeded");

//     // 📦 Seed Bookings
//     await Booking.insertMany([
//       {
//         userId: users[0]._id,
//         rideId: rides[0]._id,
//         pickup: "Ameerpet",
//         drop: "Madhapur",
//         status: "Confirmed",
//       },
//       {
//         userId: users[1]._id,
//         rideId: rides[2]._id,
//         pickup: "Kukatpally",
//         drop: "Hitech City",
//         status: "Pending",
//       },
//     ]);
//     console.log("📦 Bookings seeded");

//     // 🛣️ Seed Routes
//     const entries = Object.entries(routeDistances);
//     for (const [route, distance] of entries) {
//       const ridesForRoute = [
//         {
//           name: "🚲 Rapido Bike",
//           brand: "rapido",
//           capacity: 1,
//           fare: distance * fareRates.rapido,
//           eta: Math.round((distance / avgSpeeds.rapido) * 60),
//         },
//         {
//           name: "🚘 Ola Auto",
//           brand: "ola",
//           capacity: 2,
//           fare: distance * fareRates.ola,
//           eta: Math.round((distance / avgSpeeds.ola) * 60),
//         },
//         {
//           name: "🚗 Uber Mini",
//           brand: "uber",
//           capacity: 3,
//           fare: distance * fareRates.uber,
//           eta: Math.round((distance / avgSpeeds.uber) * 60),
//         },
//       ];
//       await Route.create({ key: route, rides: ridesForRoute });
//     }
//     console.log("🛣️ Routes seeded");

//     console.log("✅ All models seeded successfully!");
//     process.exit(0);
//   } catch (error) {
//     console.error("❌ Error while seeding database:", error);
//     process.exit(1);
//   }
// }

// seed();



require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Ride = require("./models/Ride");
const Booking = require("./models/Booking");
const Route = require("./models/Route");

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error(" MONGO_URI not found in .env file");
  process.exit(1);
}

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

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(" MongoDB connected successfully");

    await Promise.all([
      User.deleteMany({}),
      Ride.deleteMany({}),
      Booking.deleteMany({}),
      Route.deleteMany({})
    ]);
    console.log("🧹 Cleared old data");

    const users = await User.insertMany([
      {
        email: "s@gmail.com",
        password: await bcrypt.hash("password123", 10),
      },
      {
        email: "bob@example.com",
        password: await bcrypt.hash("password456", 10),
      },
    ]);
    console.log("👤 Users seeded");

    const rides = await Ride.insertMany([
      { name: "Ola Mini", fare: 120, eta: 5, capacity: 4, pickup: "Vijayawada", drop: "Guntur" },
      { name: "Uber Go", fare: 150, eta: 7, capacity: 4, pickup: "Vijayawada", drop: "Tenali" },
      { name: "Rapido Bike", fare: 80, eta: 3, capacity: 1, pickup: "Guntur", drop: "Tenali" },
    ]);
    console.log("🚗 Rides seeded");

    await Booking.insertMany([
      { userId: users[0]._id, rideId: rides[0]._id, pickup: "Vijayawada", drop: "Guntur", status: "Confirmed" },
      { userId: users[1]._id, rideId: rides[2]._id, pickup: "Guntur", drop: "Tenali", status: "Pending" },
    ]);
    console.log("📦 Bookings seeded");

    for (const [route, distance] of Object.entries(routeDistances)) {
      const [pickup, drop] = route.split("-");
      const ridesForRoute = [
        { name: "🚲 Rapido Bike", brand: "rapido", capacity: 1, fare: distance * fareRates.rapido, eta: Math.round((distance / avgSpeeds.rapido) * 60) },
        { name: "🚘 Ola Auto", brand: "ola", capacity: 2, fare: distance * fareRates.ola, eta: Math.round((distance / avgSpeeds.ola) * 60) },
        { name: "🚗 Uber Mini", brand: "uber", capacity: 3, fare: distance * fareRates.uber, eta: Math.round((distance / avgSpeeds.uber) * 60) },
      ];
      await Route.create({ key: route, pickup, drop, rides: ridesForRoute });
    }
    console.log("🛣️ Routes seeded");

    console.log(" All models seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error(" Error while seeding:", error);
    process.exit(1);
  }
}

seed();
