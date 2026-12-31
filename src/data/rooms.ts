import type { Amenity, Room } from '@/types/lodge';

export const ROOMS: Room[] = [
  {
    slug: 'single-bed',
    name: 'Single Bed Room',
    tagline: 'Comfortable private stay with AC, TV, and Wi-Fi',
    description:
      'Clean, quiet single-bed room equipped with air conditioning, TV, and complimentary high-speed Wi-Fi—ideal for solo travelers, students, and visiting guests in Sawangi Meghe.',
    capacity: 1,
    tariffPerNight: 1500,
    amenities: ['Single Bed', 'AC', 'TV', 'Free Wi-Fi', 'Daily Housekeeping'],
    imageLabel: 'Single Bed Room — AC, TV & Wi-Fi',
  },
  {
    slug: 'double-bed',
    name: 'Double Bed Room',
    tagline: 'Spacious double-bed room with AC, TV, and Wi-Fi',
    description:
      'Well-appointed double-bed room featuring air conditioning, TV, and complimentary high-speed Wi-Fi—great for couples, families, and longer stays.',
    capacity: 2,
    tariffPerNight: 2000,
    amenities: ['Double Bed', 'AC', 'TV', 'Free Wi-Fi', 'Daily Housekeeping'],
    imageLabel: 'Double Bed Room — AC, TV & Wi-Fi',
  },
];

export const AMENITIES: Amenity[] = [
  {
    id: 'wifi',
    name: 'High-Speed Wi-Fi',
    description: 'Reliable complimentary wireless internet across all rooms and common areas.',
    icon: 'wifi',
  },
  {
    id: 'parking',
    name: 'On-Site Parking',
    description: 'Safe, convenient parking for two-wheelers and four-wheelers.',
    icon: 'car',
  },
  {
    id: 'restaurant',
    name: 'Multicuisine Restaurant',
    description:
      'Freshly prepared, delicious meals served downstairs offering comforting local flavors and family favorites throughout your stay.',
    icon: 'utensils',
  },
  {
    id: 'power',
    name: 'Power Backup',
    description: 'Uninterrupted power supply for lighting, fans, and charging.',
    icon: 'zap',
  },

  {
    id: 'location',
    name: 'Sawangi Meghe Access',
    description: 'Just walking distance to Sawangi&apos;s Medical College and Hospital',
    icon: 'map-pin',
  },
];
