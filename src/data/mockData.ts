export interface Vehicle {
  year: number;
  make: string;
  model: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subCategory: string;
  images: string[];
  compatibility: {
    makes: string[];
    years: [number, number]; // [min, max]
    models: string[];
  };
  installationDifficulty: 'Easy' | 'Medium' | 'Hard';
  installationTime: string;
  whatsInTheBox: string[];
  rating: number;
  reviewsCount: number;
  stock: number;
  lifestyle: string[];
}

export const VEHICLE_DATA = {
  makes: ['Ford', 'Toyota', 'Honda', 'Jeep', 'Tesla', 'Chevrolet'],
  models: {
    Ford: ['F-150', 'Mustang', 'Explorer', 'Bronco'],
    Toyota: ['Camry', 'RAV4', 'Tacoma', '4Runner'],
    Honda: ['Civic', 'CR-V', 'Accord', 'Pilot'],
    Jeep: ['Wrangler', 'Grand Cherokee', 'Gladiator'],
    Tesla: ['Model 3', 'Model Y', 'Model S', 'Model X'],
    Chevrolet: ['Silverado', 'Corvette', 'Tahoe', 'Equinox'],
  },
  years: Array.from({ length: 26 }, (_, i) => 2026 - i),
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'All-Weather Floor Mats',
    description: 'Custom-fit heavy-duty rubber floor mats designed to protect your vehicle interior from mud, snow, and spills.',
    price: 129.99,
    category: 'Interior',
    subCategory: 'Floor Mats',
    images: ['https://picsum.photos/seed/floormats/800/600'],
    compatibility: {
      makes: ['Ford', 'Toyota', 'Jeep'],
      years: [2015, 2026],
      models: ['F-150', 'RAV4', 'Wrangler'],
    },
    installationDifficulty: 'Easy',
    installationTime: '10 mins',
    whatsInTheBox: ['Front Driver Mat', 'Front Passenger Mat', 'Rear Bench Mat'],
    rating: 4.8,
    reviewsCount: 1240,
    stock: 15,
    lifestyle: ['Commuter Comforts', 'Off-Roading Essentials'],
  },
  {
    id: '2',
    name: 'LED Headlight Conversion Kit',
    description: 'Ultra-bright 6000K cool white LED bulbs with advanced cooling system for superior visibility.',
    price: 89.50,
    category: 'Lighting',
    subCategory: 'LED Headlights',
    images: ['https://picsum.photos/seed/ledlights/800/600'],
    compatibility: {
      makes: ['Honda', 'Toyota', 'Chevrolet'],
      years: [2010, 2024],
      models: ['Civic', 'Camry', 'Silverado'],
    },
    installationDifficulty: 'Medium',
    installationTime: '30 mins',
    whatsInTheBox: ['2x LED Bulbs', '2x Drivers', 'Installation Guide'],
    rating: 4.6,
    reviewsCount: 850,
    stock: 42,
    lifestyle: ['Night Driving'],
  },
  {
    id: '3',
    name: 'Roof Rack Cargo Carrier',
    description: 'Aerodynamic roof rack system for extra storage. Perfect for road trips and outdoor adventures.',
    price: 349.00,
    category: 'Exterior',
    subCategory: 'Roof Racks',
    images: ['https://picsum.photos/seed/roofrack/800/600'],
    compatibility: {
      makes: ['Jeep', 'Toyota', 'Ford'],
      years: [2018, 2026],
      models: ['Grand Cherokee', '4Runner', 'Explorer'],
    },
    installationDifficulty: 'Hard',
    installationTime: '1.5 hours',
    whatsInTheBox: ['2x Crossbars', 'Mounting Hardware', 'Lock Keys', 'Tool Kit'],
    rating: 4.9,
    reviewsCount: 320,
    stock: 8,
    lifestyle: ['Off-Roading Essentials', 'Family Travel'],
  },
  {
    id: '4',
    name: 'Wireless CarPlay Adapter',
    description: 'Convert your wired CarPlay to wireless instantly. No more cables, just seamless connectivity.',
    price: 75.00,
    category: 'Electronics',
    subCategory: 'Adapters',
    images: ['https://picsum.photos/seed/carplay/800/600'],
    compatibility: {
      makes: ['Ford', 'Honda', 'Toyota', 'Chevrolet', 'Jeep'],
      years: [2017, 2025],
      models: ['F-150', 'Civic', 'RAV4', 'Silverado', 'Wrangler'],
    },
    installationDifficulty: 'Easy',
    installationTime: '2 mins',
    whatsInTheBox: ['Wireless Adapter', 'USB-C Cable', 'USB-A Adapter'],
    rating: 4.5,
    reviewsCount: 2100,
    stock: 120,
    lifestyle: ['Commuter Comforts'],
  },
];
