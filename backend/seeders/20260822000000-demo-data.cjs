'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Seed Cities
    await queryInterface.bulkInsert('Cities', [
      {
        name: 'Paris',
        country: 'France',
        region: 'Europe',
        description: 'The City of Light, famous for its cafe culture and the Eiffel Tower.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop',
        costIndex: 1.5,
        popularity: 100,
      },
      {
        name: 'Tokyo',
        country: 'Japan',
        region: 'Asia',
        description: 'A bustling metropolis mixing the ultramodern and the traditional.',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop',
        costIndex: 1.4,
        popularity: 95,
      },
      {
        name: 'New York',
        country: 'United States',
        region: 'North America',
        description: 'The Big Apple, home to the Empire State Building and Times Square.',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop',
        costIndex: 1.8,
        popularity: 90,
      },
      {
        name: 'Rome',
        country: 'Italy',
        region: 'Europe',
        description: 'The Eternal City, featuring the Colosseum and ancient ruins.',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311f5?q=80&w=1000&auto=format&fit=crop',
        costIndex: 1.3,
        popularity: 85,
      },
      {
        name: 'Bali',
        country: 'Indonesia',
        region: 'Asia',
        description: 'Island of the Gods, known for its beaches and coral reefs.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop',
        costIndex: 0.7,
        popularity: 88,
      }
    ], {});

    // Fetch the inserted cities to get their IDs
    const cities = await queryInterface.sequelize.query(
      `SELECT id, name from "Cities";`
    );
    
    const cityRows = cities[0];
    const cityMap = {};
    cityRows.forEach(c => {
      cityMap[c.name] = c.id;
    });

    // 2. Seed Activities
    const activities = [
      // Paris Activities
      {
        cityId: cityMap['Paris'],
        name: 'Eiffel Tower Tour',
        description: 'Skip-the-line access to the summit.',
        type: 'Sightseeing',
        duration: 180, // 3 hours
        estimatedCost: 45.0,
        image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=1000&auto=format&fit=crop'
      },
      {
        cityId: cityMap['Paris'],
        name: 'Louvre Museum Entry',
        description: 'Visit the Mona Lisa and thousands of historic artworks.',
        type: 'Museum',
        duration: 240,
        estimatedCost: 20.0,
        image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1000&auto=format&fit=crop'
      },
      // Tokyo Activities
      {
        cityId: cityMap['Tokyo'],
        name: 'Sushi Making Class',
        description: 'Learn to make authentic sushi with a local chef.',
        type: 'Food',
        duration: 120,
        estimatedCost: 60.0,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1000&auto=format&fit=crop'
      },
      {
        cityId: cityMap['Tokyo'],
        name: 'Mount Fuji Day Trip',
        description: 'Guided tour to the iconic Mount Fuji.',
        type: 'Nature',
        duration: 600, // 10 hours
        estimatedCost: 120.0,
        image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=1000&auto=format&fit=crop'
      },
      // New York Activities
      {
        cityId: cityMap['New York'],
        name: 'Statue of Liberty Cruise',
        description: 'Scenic cruise around Liberty Island.',
        type: 'Sightseeing',
        duration: 90,
        estimatedCost: 35.0,
        image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1000&auto=format&fit=crop'
      },
      // Rome Activities
      {
        cityId: cityMap['Rome'],
        name: 'Colosseum & Roman Forum Tour',
        description: 'Guided historical walking tour.',
        type: 'History',
        duration: 210,
        estimatedCost: 55.0,
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311f5?q=80&w=1000&auto=format&fit=crop'
      },
      // Bali Activities
      {
        cityId: cityMap['Bali'],
        name: 'Ubud Monkey Forest Walk',
        description: 'Explore the sacred sanctuary and temples.',
        type: 'Nature',
        duration: 120,
        estimatedCost: 15.0,
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop'
      }
    ];

    await queryInterface.bulkInsert('Activities', activities, {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Activities', null, {});
    await queryInterface.bulkDelete('Cities', null, {});
  }
};
