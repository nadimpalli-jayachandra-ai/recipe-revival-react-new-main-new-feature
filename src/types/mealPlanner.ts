// Enhanced meal planner types for comprehensive features

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  calories?: number;
  protein?: number;
  fat?: number;
  carbohydrates?: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  calories: number;
  ingredients: Ingredient[];
  cook_time_minutes: number;
  prep_time_minutes: number;
  servings: number;
  difficulty_level: 'EASY' | 'MEDIUM' | 'HARD';
  dietary_info_ids: number[];
  image_url?: string;
}

export type MealType = 'BREAKFAST' | 'LUNCH' | 'DINNER' | 'SNACK';

export interface Meal {
  type: MealType;
  recipe: Recipe;
  calories: number;
}

export interface Day {
  date: string;    // ISO format date (YYYY-MM-DD)
  meals: Meal[];
  totalCalories: number;
  totalIngredients: Record<string, { quantity: number; unit: string }>;
}

export interface InventoryItem {
  quantity: number;
  unit: string;
  lastUpdated: string;
}

export type Inventory = Record<string, InventoryItem>;

export interface MissingItem {
  name: string;
  needed: number;
  have: number;
  unit: string;
  shortBy: number;
}

export interface DailySummary {
  totalCalories: number;
  totalIngredients: Record<string, { quantity: number; unit: string }>;
  mealCount: number;
}

export interface ShoppingList {
  items: MissingItem[];
  totalItems: number;
  estimatedCost?: number;
  generatedAt: string;
}

export interface MealPlan {
  id: string;
  name: string;
  weekStart: string;
  days: Day[];
  totalCalories: number;
  totalIngredients: Record<string, { quantity: number; unit: string }>;
  createdAt: string;
  updatedAt: string;
}

// Unit conversion types
export type VolumeUnit = 'ml' | 'l' | 'cup' | 'tbsp' | 'tsp' | 'fl_oz' | 'pint' | 'quart' | 'gallon';
export type WeightUnit = 'g' | 'kg' | 'oz' | 'lb';
export type CountUnit = 'piece' | 'slice' | 'whole' | 'clove' | 'bunch';

export type Unit = VolumeUnit | WeightUnit | CountUnit;

export interface UnitConversion {
  fromUnit: Unit;
  toUnit: Unit;
  conversionFactor: number;
}

// Export formats
export type ExportFormat = 'CSV' | 'PDF' | 'JSON';

export interface ExportOptions {
  format: ExportFormat;
  includeNutrition: boolean;
  includeIngredients: boolean;
  includeInstructions: boolean;
}
