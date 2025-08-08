import { Day, Inventory, MissingItem, Recipe, Ingredient } from '@/types/mealPlanner';
import { UnitConverter } from './unitConverter';

export class ShoppingListGenerator {
  /**
   * Generate shopping list by comparing meal plan ingredients with inventory
   */
  static generateShoppingList(mealPlan: Day[], inventory: Inventory): MissingItem[] {
    const requiredIngredients = this.calculateRequiredIngredients(mealPlan);
    const missingItems: MissingItem[] = [];

    // Compare required ingredients with inventory
    Object.entries(requiredIngredients).forEach(([ingredientName, { quantity, unit }]) => {
      const inventoryItem = inventory[ingredientName];
      
      if (!inventoryItem) {
        // Item not in inventory - need full quantity
        missingItems.push({
          name: ingredientName,
          needed: quantity,
          have: 0,
          unit,
          shortBy: quantity
        });
      } else {
        // Item exists in inventory - check if we have enough
        const shortfall = this.calculateShortfall(quantity, unit, inventoryItem.quantity, inventoryItem.unit);
        
        if (shortfall > 0) {
          missingItems.push({
            name: ingredientName,
            needed: quantity,
            have: inventoryItem.quantity,
            unit,
            shortBy: shortfall
          });
        }
      }
    });

    return missingItems.sort((a, b) => a.name.localeCompare(b.name));
  }

  /**
   * Calculate total ingredients needed for the entire meal plan
   */
  private static calculateRequiredIngredients(mealPlan: Day[]): Record<string, { quantity: number; unit: string }> {
    const required: Record<string, { quantity: number; unit: string }> = {};

    mealPlan.forEach(day => {
      day.meals.forEach(meal => {
        meal.recipe.ingredients.forEach(ingredient => {
          const existing = required[ingredient.name];
          
          if (!existing) {
            required[ingredient.name] = {
              quantity: ingredient.quantity,
              unit: ingredient.unit
            };
          } else {
            // Convert to existing unit and add quantities
            const convertedQuantity = UnitConverter.convert(
              ingredient.quantity,
              ingredient.unit as any,
              existing.unit as any
            );
            existing.quantity += convertedQuantity;
          }
        });
      });
    });

    return required;
  }

  /**
   * Calculate shortfall between needed and available quantities
   */
  private static calculateShortfall(
    neededQuantity: number,
    neededUnit: string,
    availableQuantity: number,
    availableUnit: string
  ): number {
    // Convert available quantity to needed unit for comparison
    const convertedAvailable = UnitConverter.convert(
      availableQuantity,
      availableUnit as any,
      neededUnit as any
    );
    
    return Math.max(0, neededQuantity - convertedAvailable);
  }

  /**
   * Calculate total calories for the meal plan
   */
  static calculateTotalCalories(mealPlan: Day[]): number {
    return mealPlan.reduce((total, day) => {
      return total + day.meals.reduce((dayTotal, meal) => {
        return dayTotal + meal.calories;
      }, 0);
    }, 0);
  }

  /**
   * Calculate daily calorie summaries
   */
  static calculateDailyCalories(meals: Recipe[]): number {
    return meals.reduce((total, meal) => total + (meal.calories || 0), 0);
  }

  /**
   * Calculate ingredient summaries for a day
   */
  static calculateDailyIngredients(meals: Recipe[]): Record<string, { quantity: number; unit: string }> {
    const ingredients: Record<string, { quantity: number; unit: string }> = {};

    meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const existing = ingredients[ingredient.name];
        
        if (!existing) {
          ingredients[ingredient.name] = {
            quantity: ingredient.quantity,
            unit: ingredient.unit
          };
        } else {
          // Convert to existing unit and add
          const convertedQuantity = UnitConverter.convert(
            ingredient.quantity,
            ingredient.unit as any,
            existing.unit as any
          );
          existing.quantity += convertedQuantity;
        }
      });
    });

    return ingredients;
  }

  /**
   * Estimate cost for shopping list items
   */
  static estimateShoppingListCost(missingItems: MissingItem[]): number {
    // This is a simplified cost estimation
    // In a real app, you'd have a price database
    const averagePrices: Record<string, number> = {
      'milk': 3.50,
      'bread': 2.50,
      'eggs': 4.00,
      'chicken': 8.00,
      'beef': 12.00,
      'rice': 2.00,
      'pasta': 1.50,
      'tomatoes': 3.00,
      'onions': 1.50,
      'garlic': 1.00,
      'olive oil': 8.00,
      'butter': 4.00,
      'cheese': 6.00,
      'bananas': 2.00,
      'apples': 4.00,
      'carrots': 2.00,
      'potatoes': 3.00,
      'spinach': 3.00,
      'lettuce': 2.00,
      'cucumber': 1.50
    };

    return missingItems.reduce((total, item) => {
      const basePrice = averagePrices[item.name.toLowerCase()] || 3.00; // Default $3
      const quantityFactor = item.shortBy / 100; // Assume 100g/100ml is one "unit"
      return total + (basePrice * Math.max(1, quantityFactor));
    }, 0);
  }

  /**
   * Group shopping list items by category
   */
  static groupShoppingListByCategory(missingItems: MissingItem[]): Record<string, MissingItem[]> {
    const categories: Record<string, MissingItem[]> = {
      'Dairy & Eggs': [],
      'Meat & Fish': [],
      'Produce': [],
      'Pantry': [],
      'Beverages': [],
      'Other': []
    };

    const categoryMapping: Record<string, string> = {
      'milk': 'Dairy & Eggs',
      'cheese': 'Dairy & Eggs',
      'yogurt': 'Dairy & Eggs',
      'eggs': 'Dairy & Eggs',
      'butter': 'Dairy & Eggs',
      'cream': 'Dairy & Eggs',
      
      'chicken': 'Meat & Fish',
      'beef': 'Meat & Fish',
      'pork': 'Meat & Fish',
      'fish': 'Meat & Fish',
      'shrimp': 'Meat & Fish',
      'salmon': 'Meat & Fish',
      
      'tomatoes': 'Produce',
      'onions': 'Produce',
      'garlic': 'Produce',
      'carrots': 'Produce',
      'potatoes': 'Produce',
      'spinach': 'Produce',
      'lettuce': 'Produce',
      'cucumber': 'Produce',
      'bananas': 'Produce',
      'apples': 'Produce',
      'oranges': 'Produce',
      'lemons': 'Produce',
      'limes': 'Produce',
      
      'bread': 'Pantry',
      'rice': 'Pantry',
      'pasta': 'Pantry',
      'flour': 'Pantry',
      'sugar': 'Pantry',
      'salt': 'Pantry',
      'pepper': 'Pantry',
      'olive oil': 'Pantry',
      'vegetable oil': 'Pantry',
      'vinegar': 'Pantry',
      'soy sauce': 'Pantry',
      
      'water': 'Beverages',
      'juice': 'Beverages',
      'soda': 'Beverages',
      'beer': 'Beverages',
      'wine': 'Beverages'
    };

    missingItems.forEach(item => {
      const category = categoryMapping[item.name.toLowerCase()] || 'Other';
      categories[category].push(item);
    });

    // Remove empty categories
    Object.keys(categories).forEach(category => {
      if (categories[category].length === 0) {
        delete categories[category];
      }
    });

    return categories;
  }
}
