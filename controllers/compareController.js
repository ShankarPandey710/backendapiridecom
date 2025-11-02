// Mock fare comparison controller
exports.compareFares = async (req, res) => {
  try {
    const { pickup, drop } = req.body;

    if (!pickup || !drop) {
      return res.status(400).json({ message: 'Pickup and drop locations are required' });
    }

    // Generate mock fare data with some randomization based on locations
    const baseFare = 100;
    const pickupHash = pickup.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const dropHash = drop.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const routeHash = pickupHash + dropHash;

    // Mock data for three providers
    const rides = [
      {
        provider: 'Rapido',
        fare: Math.floor(baseFare + (routeHash % 50) + 20),
        time: `${Math.floor(8 + (routeHash % 5))} min`,
        providerId: 'rapido',
      },
      {
        provider: 'Ola',
        fare: Math.floor(baseFare + (routeHash % 50) + 40),
        time: `${Math.floor(10 + (routeHash % 5))} min`,
        providerId: 'ola',
      },
      {
        provider: 'Uber',
        fare: Math.floor(baseFare + (routeHash % 50) + 50),
        time: `${Math.floor(9 + (routeHash % 5))} min`,
        providerId: 'uber',
      },
    ];

    // Sort by fare to ensure consistency
    rides.sort((a, b) => a.fare - b.fare);

    res.json({
      pickup,
      drop,
      rides,
    });
  } catch (error) {
    console.error('Compare fares error:', error);
    res.status(500).json({ message: 'Server error during fare comparison' });
  }
};

