import React from 'react';
import { Day, MealType } from '@/types/mealPlanner';
import { MealItem } from './MealItem';
import { DailySummary } from './DailySummary';
import { Plus, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface MealPlannerGridProps {
  days: Day[];
  onAddMeal?: (date: string, mealType: MealType) => void;
  onEditMeal?: (date: string, mealType: MealType, meal: any) => void;
  onRemoveMeal?: (date: string, mealType: MealType) => void;
  onWeekChange?: (direction: 'prev' | 'next') => void;
  currentWeekStart?: Date;
  className?: string;
}

const MEAL_TYPES: { value: MealType; label: string; color: string }[] = [
  { value: 'BREAKFAST', label: 'Breakfast', color: 'bg-orange-100 text-orange-800' },
  { value: 'LUNCH', label: 'Lunch', color: 'bg-blue-100 text-blue-800' },
  { value: 'DINNER', label: 'Dinner', color: 'bg-purple-100 text-purple-800' },
  { value: 'SNACK', label: 'Snack', color: 'bg-green-100 text-green-800' },
];

const DAYS_OF_WEEK = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

export const MealPlannerGrid: React.FC<MealPlannerGridProps> = ({
  days,
  onAddMeal,
  onEditMeal,
  onRemoveMeal,
  onWeekChange,
  currentWeekStart,
  className = ''
}) => {
  const getDayName = (date: string) => {
    const dayDate = new Date(date);
    return DAYS_OF_WEEK[dayDate.getDay()];
  };

  const getFormattedDate = (date: string) => {
    const dayDate = new Date(date);
    return dayDate.getDate();
  };

  const isToday = (date: string) => {
    const today = new Date();
    const dayDate = new Date(date);
    return today.toDateString() === dayDate.toDateString();
  };

  const getMealsForDayAndType = (day: Day, mealType: MealType) => {
    return day.meals.filter(meal => meal.type === mealType);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Week Navigation */}
      {onWeekChange && currentWeekStart && (
        <div className="flex items-center justify-between bg-white rounded-lg border p-4">
          <button
            onClick={() => onWeekChange('prev')}
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous Week</span>
          </button>
          
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            <span className="font-semibold text-gray-900">
              Week of {currentWeekStart.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric',
                year: 'numeric' 
              })}
            </span>
          </div>
          
          <button
            onClick={() => onWeekChange('next')}
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          >
            <span>Next Week</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Meal Planner Grid */}
      <div className="grid grid-cols-8 gap-4">
        {/* Time column */}
        <div className="space-y-2">
          <div className="h-12"></div> {/* Header spacer */}
          {MEAL_TYPES.map((mealType) => (
            <div key={mealType.value} className="h-32 flex items-center justify-center">
              <div className={`px-3 py-2 rounded-lg text-sm font-medium ${mealType.color}`}>
                {mealType.label}
              </div>
            </div>
          ))}
        </div>

        {/* Days of the week */}
        {days.map((day) => {
          const isTodayDate = isToday(day.date);
          
          return (
            <div key={day.date} className="space-y-2">
              {/* Day header */}
              <div className={`h-12 flex flex-col items-center justify-center p-2 rounded-lg ${
                isTodayDate ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}>
                <div className="text-sm font-medium">{getDayName(day.date)}</div>
                <div className="text-xs">{getFormattedDate(day.date)}</div>
              </div>

              {/* Meal slots */}
              {MEAL_TYPES.map((mealType) => {
                const meals = getMealsForDayAndType(day, mealType.value);
                
                return (
                  <div key={mealType.value} className="h-32 border rounded-lg p-2 relative">
                    {meals.length > 0 ? (
                      <div className="h-full overflow-y-auto">
                        {meals.map((meal, index) => (
                          <MealItem
                            key={index}
                            meal={meal}
                            onEdit={onEditMeal ? () => onEditMeal(day.date, mealType.value, meal) : undefined}
                            onRemove={onRemoveMeal ? () => onRemoveMeal(day.date, mealType.value) : undefined}
                            className="mb-2 last:mb-0"
                          />
                        ))}
                      </div>
                    ) : (
                      <button
                        className="w-full h-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
                        onClick={onAddMeal ? () => onAddMeal(day.date, mealType.value) : undefined}
                      >
                        <Plus className="h-6 w-6" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Daily Summaries */}
      <div className="grid grid-cols-7 gap-4">
        {days.map((day) => (
          <div key={day.date} className="space-y-2">
            <DailySummary day={day} />
          </div>
        ))}
      </div>

      {/* Weekly Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {days.reduce((total, day) => total + day.totalCalories, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Calories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {days.reduce((total, day) => total + day.meals.length, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Meals</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(days.reduce((total, day) => total + day.totalCalories, 0) / 7)}
            </div>
            <div className="text-sm text-gray-600">Avg Calories/Day</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {days.reduce((total, day) => {
                const allRecipes = day.meals.map(meal => meal.recipe);
                const uniqueIngredients = new Set();
                allRecipes.forEach(recipe => {
                  recipe.ingredients.forEach(ingredient => {
                    uniqueIngredients.add(ingredient.name);
                  });
                });
                return total + uniqueIngredients.size;
              }, 0)}
            </div>
            <div className="text-sm text-gray-600">Unique Ingredients</div>
          </div>
        </div>
      </div>
    </div>
  );
};
