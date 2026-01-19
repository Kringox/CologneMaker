
export enum NoteType {
  TOP = 'TOP',
  HEART = 'HEART',
  BASE = 'BASE'
}

export enum Concentration {
  EDC = 'Eau de Cologne',
  EDT = 'Eau de Toilette',
  EDP = 'Eau de Parfum',
  EXTRAIT = 'Extrait de Parfum'
}

export interface Oil {
  id: string;
  name: string;
  type: NoteType;
  profile: string[];
  strength: number; // 1-10
  quantity: number; // in ml
  ifraLimit?: number;
}

export interface RecipeIngredient {
  oilId: string;
  percentage: number;
}

export interface Recipe {
  id: string;
  name: string;
  type: 'Dupe' | 'Original';
  ingredients: RecipeIngredient[];
  concentration: Concentration;
  alcoholPercentage: number;
  season: 'Summer' | 'Winter' | 'All';
  timeOfDay: 'Day' | 'Night' | 'All';
  tags: string[];
  description: string;
  scores: {
    balance: number;
    longevity: number;
    projection: number;
  };
  maturityDays: number;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  style: string;
  goal: 'Dupes' | 'Creativity' | 'Both';
  budgetLevel: 'Budget' | 'Standard' | 'Premium';
  complexityLevel: 'Simple' | 'Medium' | 'Complex';
}

export type ViewType = 'Dashboard' | 'Inventory' | 'Creator' | 'Recipes' | 'Analysis' | 'Settings';
