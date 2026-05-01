export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  featured: boolean;
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Millennium 5-Bedroom Duplex',
    price: 65000000,
    location: 'Life Camp, Abuja',
    beds: 5,
    baths: 6,
    sqft: 600,
    image: 'IMG-20260421-WA0000.jpg',
    type: 'Villa',
    featured: true,
  },
  {
    id: '2',
    title: 'Millennium 4-Bedroom Duplex',
    price: 55000000,
    location: 'Life Camp, Abuja',
    beds: 4,
    baths: 5,
    sqft: 500,
    image: 'IMG-20260421-WA0013.jpg',
    type: 'House',
    featured: true,
  },
  {
    id: '3',
    title: 'Millennium 4-Bedroom Semi-Detached',
    price: 40000000,
    location: 'Life Camp, Abuja',
    beds: 4,
    baths: 4,
    sqft: 305,
    image: 'IMG-20260421-WA0008.jpg',
    type: 'House',
    featured: true,
  },
  {
    id: '4',
    title: 'Millennium 4-Bedroom Townhouse',
    price: 30000000,
    location: 'Life Camp, Abuja',
    beds: 4,
    baths: 4,
    sqft: 260,
    image: 'IMG-20260421-WA0021.jpg',
    type: 'House',
    featured: false,
  },
  {
    id: '5',
    title: 'Dantata Executive Unit 1',
    price: 60000000,
    location: 'Life Camp, Abuja',
    beds: 5,
    baths: 5,
    sqft: 550,
    image: 'IMG-20260421-WA0025.jpg',
    type: 'Villa',
    featured: false,
  },
{
    id: '6',
    title: 'Dantata Executive Unit 1',
    price: 60000000,
    location: 'Life Camp, Abuja',
    beds: 5,
    baths: 5,
    sqft: 550,
    image: 'IMG-20260421-WA0034.jpg',
    type: 'Villa',
    featured: false,
  },
  {
    id: '7',
    title: 'Dantata Modern Estate',
    price: 45000000,
    location: 'Life Camp, Abuja',
    beds: 4,
    baths: 4,
    sqft: 350,
    image: 'IMG-20260421-WA0026.jpg',
    type: 'House',
    featured: false,
  },
];
