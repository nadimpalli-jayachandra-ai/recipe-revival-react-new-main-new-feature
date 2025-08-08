import React from 'react';
import { Meal, MealType } from '@/types/mealPlanner';
import { Clock, Users, ChefHat, Trash2, Edit } from 'lucide-react';

interface MealItemProps {
  meal: Meal;
  onEdit?: () => void;
  onRemove?: () => void;
  className?: string;
}

const getMealTypeColor = (type: MealType): string => {
  switch (type) {
    case 'BREAKFAST':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'LUNCH':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'DINNER':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'SNACK':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case 'EASY':
      return 'bg-green-100 text-green-800';
    case 'MEDIUM':
      return 'bg-yellow-100 text-yellow-800';
    case 'HARD':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const MealItem: React.FC<MealItemProps> = ({ 
  meal, 
  onEdit, 
  onRemove, 
  className = '' 
}) => {
  const { recipe, type, calories } = meal;

  return (
    <div className={`bg-white rounded-lg border p-3 hover:shadow-md transition-shadow ${className}`}>
      {/* Header with meal type and actions */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getMealTypeColor(type)}`}>
            {type}
          </span>
          <span className="text-xs text-gray-500 font-medium">{calories} cal</span>
        </div>
        
        <div className="flex items-center space-x-1">
          {onEdit && (
            <button
              onClick={onEdit}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Edit meal"
            >
              <Edit className="h-3 w-3" />
            </button>
          )}
          {onRemove && (
            <button
              onClick={onRemove}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors"
              title="Remove meal"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Recipe name and description */}
      <div className="mb-3">
        <h4 className="font-semibold text-sm text-gray-900 mb-1 line-clamp-1">
          {recipe.name}
        </h4>
        {recipe.description && (
          <p className="text-xs text-gray-600 line-clamp-2">
            {recipe.description}
          </p>
        )}
      </div>

      {/* Recipe stats */}
      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{recipe.cook_time_minutes} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-3 w-3" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <ChefHat className="h-3 w-3" />
          <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getDifficultyColor(recipe.difficulty_level)}`}>
            {recipe.difficulty_level}
          </span>
        </div>
      </div>

      {/* Ingredients preview */}
      {recipe.ingredients && recipe.ingredients.length > 0 && (
        <div className="border-t pt-2">
          <div className="text-xs font-medium text-gray-600 mb-1">Ingredients:</div>
          <div className="space-y-1">
            {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <span className="text-gray-700 truncate flex-1">{ingredient.name}</span>
                <span className="text-gray-500 font-medium">
                  {ingredient.quantity} {ingredient.unit}
                </span>
              </div>
            ))}
            {recipe.ingredients.length > 3 && (
              <div className="text-xs text-gray-500 italic">
                +{recipe.ingredients.length - 3} more ingredients
              </div>
            )}
          </div>
        </div>
      )}

      {/* Nutrition info if available */}
      {(recipe.total_protein || recipe.total_fat || recipe.total_carbohydrates) && (
        <div className="border-t pt-2 mt-2">
          <div className="grid grid-cols-3 gap-2 text-xs">
            {recipe.total_protein && (
              <div className="text-center">
                <div className="font-medium text-green-600">{recipe.total_protein}g</div>
                <div className="text-gray-500">protein</div>
              </div>
            )}
            {recipe.total_fat && (
              <div className="text-center">
                <div className="font-medium text-yellow-600">{recipe.total_fat}g</div>
                <div className="text-gray-500">fat</div>
              </div>
            )}
            {recipe.total_carbohydrates && (
              <div className="text-center">
                <div className="font-medium text-orange-600">{recipe.total_carbohydrates}g</div>
                <div className="text-gray-500">carbs</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
