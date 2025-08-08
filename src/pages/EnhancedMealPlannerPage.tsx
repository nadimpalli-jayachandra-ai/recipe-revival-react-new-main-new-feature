import React, { useState, useEffect } from 'react';
import { Day, MealType, Recipe, Inventory, MissingItem } from '@/types/mealPlanner';
import { MealPlannerGrid } from '@/components/mealPlanner/MealPlannerGrid';
import { ShoppingListModal } from '@/components/mealPlanner/ShoppingListModal';
import { ShoppingListGenerator } from '@/utils/shoppingListGenerator';
import { ExportUtils } from '@/utils/exportUtils';
import { UnitConverter } from '@/utils/unitConverter';
import { 
  ShoppingCart, 
  Download, 
  Calendar, 
  Plus, 
  Settings, 
  FileText,
  Calculator,
  ChefHat,
  Users
} from 'lucide-react';

// Mock data for demonstration
const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Scrambled Eggs',
    description: 'Fluffy and creamy scrambled eggs with a touch of butter',
    calories: 280,
    ingredients: [
      { name: 'Eggs', quantity: 4, unit: 'piece' },
      { name: 'Butter', quantity: 2, unit: 'tbsp' },
      { name: 'Salt', quantity: 1, unit: 'tsp' },
      { name: 'Pepper', quantity: 1, unit: 'tsp' }
    ],
    cook_time_minutes: 10,
    prep_time_minutes: 5,
    servings: 2,
    difficulty_level: 'EASY',
    dietary_info_ids: [1, 2],
    total_protein: 24,
    total_fat: 20,
    total_carbohydrates: 2
  },
  {
    id: '2',
    name: 'Grilled Chicken Salad',
    description: 'Fresh mixed greens with grilled chicken breast',
    calories: 350,
    ingredients: [
      { name: 'Chicken Breast', quantity: 1, unit: 'lb' },
      { name: 'Mixed Greens', quantity: 4, unit: 'cup' },
      { name: 'Cherry Tomatoes', quantity: 1, unit: 'cup' },
      { name: 'Cucumber', quantity: 1, unit: 'piece' },
      { name: 'Olive Oil', quantity: 2, unit: 'tbsp' }
    ],
    cook_time_minutes: 20,
    prep_time_minutes: 10,
    servings: 2,
    difficulty_level: 'EASY',
    dietary_info_ids: [1, 3],
    total_protein: 35,
    total_fat: 15,
    total_carbohydrates: 8
  },
  {
    id: '3',
    name: 'Pasta Carbonara',
    description: 'Classic Italian pasta with eggs, cheese, and pancetta',
    calories: 650,
    ingredients: [
      { name: 'Spaghetti', quantity: 1, unit: 'lb' },
      { name: 'Eggs', quantity: 4, unit: 'piece' },
      { name: 'Parmesan Cheese', quantity: 1, unit: 'cup' },
      { name: 'Pancetta', quantity: 8, unit: 'oz' },
      { name: 'Black Pepper', quantity: 2, unit: 'tsp' }
    ],
    cook_time_minutes: 25,
    prep_time_minutes: 15,
    servings: 4,
    difficulty_level: 'MEDIUM',
    dietary_info_ids: [1, 4],
    total_protein: 28,
    total_fat: 32,
    total_carbohydrates: 45
  }
];

const mockInventory: Inventory = {
  'Eggs': { quantity: 6, unit: 'piece', lastUpdated: new Date().toISOString() },
  'Butter': { quantity: 1, unit: 'cup', lastUpdated: new Date().toISOString() },
  'Salt': { quantity: 1, unit: 'cup', lastUpdated: new Date().toISOString() },
  'Pepper': { quantity: 1, unit: 'cup', lastUpdated: new Date().toISOString() },
  'Mixed Greens': { quantity: 2, unit: 'cup', lastUpdated: new Date().toISOString() },
  'Olive Oil': { quantity: 1, unit: 'cup', lastUpdated: new Date().toISOString() }
};

export default function EnhancedMealPlannerPage() {
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diff = today.getDate() - dayOfWeek;
    return new Date(today.setDate(diff));
  });

  const [mealPlan, setMealPlan] = useState<Day[]>([]);
  const [inventory, setInventory] = useState<Inventory>(mockInventory);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [showAddMealDialog, setShowAddMealDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedMealType, setSelectedMealType] = useState<MealType>('BREAKFAST');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Initialize meal plan for the current week
  useEffect(() => {
    const days: Day[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart);
      date.setDate(date.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        meals: [],
        totalCalories: 0,
        totalIngredients: {}
      });
    }
    setMealPlan(days);
  }, [currentWeekStart]);

  // Calculate shopping list
  const shoppingList = ShoppingListGenerator.generateShoppingList(mealPlan, inventory);
  const totalCalories = ShoppingListGenerator.calculateTotalCalories(mealPlan);
  const estimatedCost = ShoppingListGenerator.estimateShoppingListCost(shoppingList);

  const handleWeekChange = (direction: 'prev' | 'next') => {
    const newWeekStart = new Date(currentWeekStart);
    if (direction === 'prev') {
      newWeekStart.setDate(newWeekStart.getDate() - 7);
    } else {
      newWeekStart.setDate(newWeekStart.getDate() + 7);
    }
    setCurrentWeekStart(newWeekStart);
  };

  const handleAddMeal = (date: string, mealType: MealType) => {
    setSelectedDate(date);
    setSelectedMealType(mealType);
    setShowAddMealDialog(true);
  };

  const handleConfirmAddMeal = () => {
    if (selectedRecipe && selectedDate) {
      setMealPlan(prev => prev.map(day => {
        if (day.date === selectedDate) {
          const newMeal = {
            type: selectedMealType,
            recipe: selectedRecipe,
            calories: selectedRecipe.calories
          };
          return {
            ...day,
            meals: [...day.meals, newMeal],
            totalCalories: day.totalCalories + selectedRecipe.calories
          };
        }
        return day;
      }));
      setShowAddMealDialog(false);
      setSelectedRecipe(null);
    }
  };

  const handleRemoveMeal = (date: string, mealType: MealType) => {
    setMealPlan(prev => prev.map(day => {
      if (day.date === date) {
        const removedMeal = day.meals.find(meal => meal.type === mealType);
        return {
          ...day,
          meals: day.meals.filter(meal => meal.type !== mealType),
          totalCalories: day.totalCalories - (removedMeal?.calories || 0)
        };
      }
      return day;
    }));
  };

  const handleUpdateInventory = (itemName: string, quantity: number, unit: string) => {
    setInventory(prev => ({
      ...prev,
      [itemName]: {
        quantity: (prev[itemName]?.quantity || 0) + quantity,
        unit,
        lastUpdated: new Date().toISOString()
      }
    }));
  };

  const handleExportMealPlan = async (format: 'CSV' | 'PDF' | 'JSON') => {
    try {
      await ExportUtils.exportData(mealPlan, format, {
        format,
        includeNutrition: true,
        includeIngredients: true,
        includeInstructions: true
      });
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export meal plan. Please try again.');
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Enhanced Meal Planner</h1>
          <p className="text-muted-foreground">
            Plan your weekly meals with calorie tracking, ingredient summaries, and shopping lists
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowShoppingList(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Shopping List ({shoppingList.length})</span>
          </button>
          <button
            onClick={() => handleExportMealPlan('PDF')}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export Plan</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Calories</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">{totalCalories}</div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-2">
            <ChefHat className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-600">Total Meals</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            {mealPlan.reduce((total, day) => total + day.meals.length, 0)}
          </div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Shopping Items</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">{shoppingList.length}</div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Est. Cost</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">${estimatedCost.toFixed(2)}</div>
        </div>
      </div>

      {/* Meal Planner Grid */}
      <MealPlannerGrid
        days={mealPlan}
        onAddMeal={handleAddMeal}
        onRemoveMeal={handleRemoveMeal}
        onWeekChange={handleWeekChange}
        currentWeekStart={currentWeekStart}
      />

      {/* Add Meal Dialog */}
      {showAddMealDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-xl font-bold">Add Meal</h2>
                <p className="text-sm text-gray-600">
                  {selectedDate} - {selectedMealType}
                </p>
              </div>
              <button
                onClick={() => setShowAddMealDialog(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-96">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockRecipes.map((recipe) => (
                  <div
                    key={recipe.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedRecipe?.id === recipe.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedRecipe(recipe)}
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">{recipe.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{recipe.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{recipe.calories} cal</span>
                      <span>{recipe.cook_time_minutes} min</span>
                      <span>{recipe.servings} servings</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t p-6">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowAddMealDialog(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmAddMeal}
                  disabled={!selectedRecipe}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add Meal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping List Modal */}
      {showShoppingList && (
        <ShoppingListModal
          items={shoppingList}
          onClose={() => setShowShoppingList(false)}
          onUpdateInventory={handleUpdateInventory}
        />
      )}
    </div>
  );
}
