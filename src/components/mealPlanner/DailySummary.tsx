import React from 'react';
import { Day, Recipe } from '@/types/mealPlanner';
import { ShoppingListGenerator } from '@/utils/shoppingListGenerator';
import { UnitConverter } from '@/utils/unitConverter';
import { Calculator, ChefHat, Clock } from 'lucide-react';

interface DailySummaryProps {
  day: Day;
  className?: string;
}

export const DailySummary: React.FC<DailySummaryProps> = ({ day, className = '' }) => {
  const totalCalories = day.totalCalories;
  const mealCount = day.meals.length;
  
  // Calculate total ingredients for the day
  const allRecipes = day.meals.map(meal => meal.recipe);
  const totalIngredients = ShoppingListGenerator.calculateDailyIngredients(allRecipes);
  
  // Get top 3 ingredients by quantity
  const topIngredients = Object.entries(totalIngredients)
    .sort(([, a], [, b]) => b.quantity - a.quantity)
    .slice(0, 3);

  return (
    <div className={`bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Daily Summary</h3>
        <div className="flex items-center space-x-2">
          <Calculator className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-bold text-blue-600">{totalCalories} cal</span>
        </div>
      </div>

      {/* Meal count and cooking time */}
      <div className="flex items-center justify-between mb-3 text-xs text-gray-600">
        <div className="flex items-center space-x-1">
          <ChefHat className="h-3 w-3" />
          <span>{mealCount} meals</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="h-3 w-3" />
          <span>
            {day.meals.reduce((total, meal) => total + meal.recipe.cook_time_minutes, 0)} min
          </span>
        </div>
      </div>

      {/* Top ingredients */}
      {topIngredients.length > 0 && (
        <div className="space-y-1">
          <div className="text-xs font-medium text-gray-600 mb-1">Key Ingredients:</div>
          {topIngredients.map(([name, { quantity, unit }]) => (
            <div key={name} className="flex items-center justify-between text-xs">
              <span className="text-gray-700 truncate flex-1">{name}</span>
              <span className="text-gray-600 font-medium">
                {UnitConverter.formatQuantity(quantity, unit as any)}
              </span>
            </div>
          ))}
          {Object.keys(totalIngredients).length > 3 && (
            <div className="text-xs text-gray-500 italic">
              +{Object.keys(totalIngredients).length - 3} more ingredients
            </div>
          )}
        </div>
      )}

      {/* Nutrition summary */}
      {day.meals.some(meal => meal.recipe.calories) && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-bold text-blue-600">{totalCalories}</div>
              <div className="text-gray-500">calories</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-green-600">
                {day.meals.reduce((total, meal) => total + (meal.recipe.total_protein || 0), 0)}g
              </div>
              <div className="text-gray-500">protein</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-orange-600">
                {day.meals.reduce((total, meal) => total + (meal.recipe.total_carbohydrates || 0), 0)}g
              </div>
              <div className="text-gray-500">carbs</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
