
import { Oil, NoteType, Recipe, Concentration } from './types';

export const INITIAL_OILS: Oil[] = [
  { id: '1', name: 'Bergamot', type: NoteType.TOP, profile: ['Citrus', 'Fresh'], strength: 4, quantity: 50 },
  { id: '2', name: 'Lemon', type: NoteType.TOP, profile: ['Citrus', 'Sharp'], strength: 3, quantity: 30 },
  { id: '3', name: 'Lavender', type: NoteType.HEART, profile: ['Herbal', 'Floral'], strength: 6, quantity: 100 },
  { id: '4', name: 'Rose Absolute', type: NoteType.HEART, profile: ['Floral', 'Deep'], strength: 8, quantity: 15 },
  { id: '5', name: 'Sandalwood', type: NoteType.BASE, profile: ['Woody', 'Creamy'], strength: 7, quantity: 20 },
  { id: '6', name: 'Vanilla Bean', type: NoteType.BASE, profile: ['Sweet', 'Gourmand'], strength: 9, quantity: 25 },
  { id: '7', name: 'Cedarwood', type: NoteType.BASE, profile: ['Woody', 'Dry'], strength: 6, quantity: 45 },
  { id: '8', name: 'Pink Pepper', type: NoteType.TOP, profile: ['Spicy', 'Fruity'], strength: 5, quantity: 10 },
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'r1',
    name: 'Morning Dew',
    type: 'Original',
    ingredients: [
      { oilId: '1', percentage: 20 },
      { oilId: '3', percentage: 40 },
      { oilId: '5', percentage: 40 },
    ],
    concentration: Concentration.EDP,
    alcoholPercentage: 80,
    season: 'Summer',
    timeOfDay: 'Day',
    tags: ['Fresh', 'Clean', 'Office'],
    description: 'A bright, clean start to the day with lingering woody undertones.',
    scores: { balance: 85, longevity: 70, projection: 65 },
    maturityDays: 30,
    createdAt: new Date().toISOString()
  }
];
