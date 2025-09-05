
import { Vehicle, VehicleStatus } from '@/types';

// Utility function to add hours to current date
const addHours = (hours: number): Date => {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  return date;
};

// Utility function to subtract hours from current date
const subtractHours = (hours: number): Date => {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  return date;
};

export const vehicles: Vehicle[] = [
  {
    id: '1',
    title: '2019 Mercedes-Benz AMG GT R',
    brand: 'Mercedes-Benz',
    model: 'AMG GT R',
    year: 2019,
    mileage: 15000,
    condition: 9,
    initialPrice: 120000,
    reservePrice: 150000,
    currentBid: 132500,
    bidCount: 14,
    description: 'This Mercedes-AMG GT R is powered by a hand-built twin-turbocharged 4.0L V8 paired with a seven-speed dual-clutch automatic transaxle and is finished in designo Selenite Grey Magno over black AMG Nappa leather. The car is equipped with the AMG Dynamic Plus package, carbon-ceramic brakes, adjustable AMG suspension, and more.',
    specifications: {
      engine: '4.0L Twin-Turbo V8',
      transmission: '7-Speed Dual-Clutch',
      drivetrain: 'Rear-Wheel Drive',
      exteriorColor: 'Selenite Grey Magno',
      interiorColor: 'Black',
      fuelType: 'Gasoline',
    },
    images: [
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1000',
      'https://images.unsplash.com/photo-1622200925017-3f3920a2c215?q=80&w=1000',
      'https://images.unsplash.com/photo-1563720223523-491ff04651de?q=80&w=1000',
    ],
    mainImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1000',
    status: 'active',
    startDate: subtractHours(10),
    endDate: addHours(12),
    sellerId: 'user1',
    highestBidderId: 'user2',
    createdAt: subtractHours(48),
    updatedAt: subtractHours(2),
    featured: true,
  },
  {
    id: '2',
    title: '2022 Porsche 911 GT3',
    brand: 'Porsche',
    model: '911 GT3',
    year: 2022,
    mileage: 2800,
    condition: 10,
    initialPrice: 180000,
    reservePrice: 200000,
    currentBid: 192500,
    bidCount: 22,
    description: 'This 2022 Porsche 911 GT3 is finished in Guards Red over Black leather/Race-Tex and is powered by a naturally aspirated 4.0L flat-six paired with a seven-speed PDK dual-clutch transaxle. Equipment includes the Chrono Package, front-axle lift system, LED headlights, and more.',
    specifications: {
      engine: '4.0L Flat-Six',
      transmission: '7-Speed PDK',
      drivetrain: 'Rear-Wheel Drive',
      exteriorColor: 'Guards Red',
      interiorColor: 'Black',
      fuelType: 'Gasoline',
    },
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1000',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=1000',
    ],
    mainImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1000',
    status: 'active',
    startDate: subtractHours(24),
    endDate: addHours(48),
    sellerId: 'user3',
    highestBidderId: 'user4',
    createdAt: subtractHours(72),
    updatedAt: subtractHours(1),
    featured: true,
  },
  {
    id: '3',
    title: '1967 Ford Mustang Fastback',
    brand: 'Ford',
    model: 'Mustang Fastback',
    year: 1967,
    mileage: 84000,
    condition: 7,
    initialPrice: 75000,
    reservePrice: 85000,
    currentBid: 82000,
    bidCount: 18,
    description: 'This 1967 Ford Mustang Fastback was refurbished and modified under previous ownership and is powered by a 289ci V8 paired with a four-speed manual transmission. The car is finished in Highland Green over a black vinyl interior.',
    specifications: {
      engine: '289ci V8',
      transmission: '4-Speed Manual',
      drivetrain: 'Rear-Wheel Drive',
      exteriorColor: 'Highland Green',
      interiorColor: 'Black',
      fuelType: 'Gasoline',
    },
    images: [
      'https://images.unsplash.com/photo-1566008885218-86d1d921b976?q=80&w=1000',
      'https://images.unsplash.com/photo-1567835275594-8d84bbb69af3?q=80&w=1000',
      'https://images.unsplash.com/photo-1588127333419-b9d7de439462?q=80&w=1000',
    ],
    mainImage: 'https://images.unsplash.com/photo-1566008885218-86d1d921b976?q=80&w=1000',
    status: 'upcoming',
    startDate: addHours(24),
    endDate: addHours(168),
    sellerId: 'user5',
    highestBidderId: null,
    createdAt: subtractHours(36),
    updatedAt: subtractHours(36),
  },
  {
    id: '4',
    title: '2021 Tesla Model S Plaid',
    brand: 'Tesla',
    model: 'Model S Plaid',
    year: 2021,
    mileage: 8500,
    condition: 9,
    initialPrice: 110000,
    reservePrice: 125000,
    currentBid: 115000,
    bidCount: 9,
    description: 'This 2021 Tesla Model S Plaid has a tri-motor powertrain producing 1,020 horsepower and is finished in Pearl White Multi-Coat over a black interior. Features include Autopilot, the Premium Connectivity package, and 21" Arachnid wheels.',
    specifications: {
      engine: 'Tri-Motor Electric',
      transmission: 'Single-Speed',
      drivetrain: 'All-Wheel Drive',
      exteriorColor: 'Pearl White',
      interiorColor: 'Black',
      fuelType: 'Electric',
    },
    images: [
      'https://images.unsplash.com/photo-1619053953870-9aaa53b4fd0a?q=80&w=1000',
      'https://images.unsplash.com/photo-1617704548623-340376564e68?q=80&w=1000',
      'https://images.unsplash.com/photo-1616787671692-4103ee858251?q=80&w=1000',
    ],
    mainImage: 'https://images.unsplash.com/photo-1619053953870-9aaa53b4fd0a?q=80&w=1000',
    status: 'active',
    startDate: subtractHours(36),
    endDate: addHours(24),
    sellerId: 'user6',
    highestBidderId: 'user7',
    createdAt: subtractHours(48),
    updatedAt: subtractHours(12),
  },
  {
    id: '5',
    title: '2020 BMW M2 Competition',
    brand: 'BMW',
    model: 'M2 Competition',
    year: 2020,
    mileage: 12000,
    condition: 8,
    initialPrice: 55000,
    reservePrice: 65000,
    currentBid: 58500,
    bidCount: 7,
    description: 'This 2020 BMW M2 Competition is powered by a twin-turbocharged 3.0L inline-six paired with a six-speed manual transmission and is finished in Long Beach Blue Metallic over black leather. The car features the Executive Package and has carbon fiber interior trim.',
    specifications: {
      engine: '3.0L Twin-Turbo Inline-Six',
      transmission: '6-Speed Manual',
      drivetrain: 'Rear-Wheel Drive',
      exteriorColor: 'Long Beach Blue Metallic',
      interiorColor: 'Black',
      fuelType: 'Gasoline',
    },
    images: [
      'https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?q=80&w=1000',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000',
      'https://images.unsplash.com/photo-1543465077-db45d34b88a5?q=80&w=1000',
    ],
    mainImage: 'https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?q=80&w=1000',
    status: 'ended',
    startDate: subtractHours(168),
    endDate: subtractHours(24),
    sellerId: 'user8',
    highestBidderId: 'user9',
    createdAt: subtractHours(170),
    updatedAt: subtractHours(24),
  },
  {
    id: '6',
    title: '2018 Audi R8 V10 Plus',
    brand: 'Audi',
    model: 'R8 V10 Plus',
    year: 2018,
    mileage: 18500,
    condition: 8,
    initialPrice: 140000,
    reservePrice: 160000,
    currentBid: 145000,
    bidCount: 5,
    description: 'This 2018 Audi R8 V10 Plus is powered by a 5.2L V10 paired with a seven-speed dual-clutch automatic transmission and is finished in Daytona Gray Pearl over black leather and Alcantara. Features include carbon-ceramic brakes, 20" wheels, and the carbon fiber exterior package.',
    specifications: {
      engine: '5.2L V10',
      transmission: '7-Speed S tronic',
      drivetrain: 'All-Wheel Drive',
      exteriorColor: 'Daytona Gray Pearl',
      interiorColor: 'Black',
      fuelType: 'Gasoline',
    },
    images: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1000',
      'https://images.unsplash.com/photo-1542282811-943ef1a977c3?q=80&w=1000',
    ],
    mainImage: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000',
    status: 'sold',
    startDate: subtractHours(240),
    endDate: subtractHours(72),
    sellerId: 'user10',
    highestBidderId: 'user11',
    createdAt: subtractHours(245),
    updatedAt: subtractHours(72),
  },
];

export const getVehicleById = (id: string): Vehicle | undefined => {
  return vehicles.find(vehicle => vehicle.id === id);
};

export const getVehiclesByStatus = (status: VehicleStatus): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.status === status);
};

export const getFeaturedVehicles = (): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.featured);
};

export const getActiveVehicles = (): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.status === 'active');
};

export const getUpcomingVehicles = (): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.status === 'upcoming');
};

export const getEndingSoonVehicles = (): Vehicle[] => {
  const now = new Date();
  const in24Hours = new Date(now);
  in24Hours.setHours(now.getHours() + 24);
  
  return vehicles.filter(vehicle => 
    vehicle.status === 'active' && 
    vehicle.endDate <= in24Hours
  );
};

export const searchVehicles = (query: string): Vehicle[] => {
  const lowercaseQuery = query.toLowerCase();
  return vehicles.filter(vehicle => 
    vehicle.title.toLowerCase().includes(lowercaseQuery) ||
    vehicle.brand.toLowerCase().includes(lowercaseQuery) ||
    vehicle.model.toLowerCase().includes(lowercaseQuery) ||
    vehicle.description.toLowerCase().includes(lowercaseQuery)
  );
};

export const filterVehicles = (filters: {
  brand?: string;
  model?: string;
  year?: number;
  minPrice?: number;
  maxPrice?: number;
  status?: VehicleStatus;
}): Vehicle[] => {
  return vehicles.filter(vehicle => {
    if (filters.brand && vehicle.brand !== filters.brand) return false;
    if (filters.model && vehicle.model !== filters.model) return false;
    if (filters.year && vehicle.year !== filters.year) return false;
    if (filters.minPrice && vehicle.currentBid && vehicle.currentBid < filters.minPrice) return false;
    if (filters.maxPrice && vehicle.currentBid && vehicle.currentBid > filters.maxPrice) return false;
    if (filters.status && vehicle.status !== filters.status) return false;
    return true;
  });
};
