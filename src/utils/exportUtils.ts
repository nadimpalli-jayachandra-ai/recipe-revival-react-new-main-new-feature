import { MissingItem, Day, MealPlan, ExportFormat, ExportOptions } from '@/types/mealPlanner';
import { ShoppingListGenerator } from './shoppingListGenerator';
import Papa from 'papaparse';
import { jsPDF } from 'jspdf';

export class ExportUtils {
  /**
   * Export shopping list as CSV
   */
  static async exportShoppingListCSV(missingItems: MissingItem[]): Promise<void> {
    if (missingItems.length === 0) {
      alert('No items to export.');
      return;
    }

    try {
      // Prepare data for CSV
      const data = missingItems.map(item => ({
        'Ingredient': item.name,
        'Needed': `${item.needed} ${item.unit}`,
        'Have': `${item.have} ${item.unit}`,
        'Short By': `${item.shortBy} ${item.unit}`,
        'Priority': item.shortBy > item.needed * 0.5 ? 'High' : 'Medium'
      }));

      const csv = Papa.unparse(data);
      this.downloadFile(csv, 'shopping_list.csv', 'text/csv');
    } catch (error) {
      console.error('Failed to export CSV:', error);
      alert('Failed to export CSV. Please try again.');
    }
  }

  /**
   * Export shopping list as PDF
   */
  static async exportShoppingListPDF(missingItems: MissingItem[]): Promise<void> {
    if (missingItems.length === 0) {
      alert('No items to export.');
      return;
    }

    try {
      const doc = new jsPDF();
      
      // Title
      doc.setFontSize(20);
      doc.text('Shopping List', 20, 20);
      
      // Date
      doc.setFontSize(12);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 30);
      
      // Estimated cost
      const estimatedCost = ShoppingListGenerator.estimateShoppingListCost(missingItems);
      doc.text(`Estimated Cost: $${estimatedCost.toFixed(2)}`, 20, 40);
      
      // Items grouped by category
      const groupedItems = ShoppingListGenerator.groupShoppingListByCategory(missingItems);
      let yPosition = 60;
      
      Object.entries(groupedItems).forEach(([category, items]) => {
        // Category header
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(category, 20, yPosition);
        yPosition += 10;
        
        // Items in category
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        items.forEach(item => {
          const line = `• ${item.name}: ${item.shortBy} ${item.unit} (need ${item.needed}, have ${item.have})`;
          if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
          }
          doc.text(line, 25, yPosition);
          yPosition += 6;
        });
        
        yPosition += 5; // Space between categories
      });
      
      doc.save('shopping_list.pdf');
    } catch (error) {
      console.error('Failed to export PDF:', error);
      alert('Failed to export PDF. Please try again.');
    }
  }

  /**
   * Export meal plan as JSON
   */
  static exportMealPlanJSON(mealPlan: Day[], options: ExportOptions): void {
    const exportData = {
      mealPlan: mealPlan,
      exportOptions: options,
      exportedAt: new Date().toISOString(),
      totalCalories: ShoppingListGenerator.calculateTotalCalories(mealPlan),
      totalDays: mealPlan.length
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    this.downloadFile(jsonString, 'meal_plan.json', 'application/json');
  }

  /**
   * Export meal plan as CSV
   */
  static async exportMealPlanCSV(mealPlan: Day[], options: ExportOptions): Promise<void> {
    try {
      const data: any[] = [];
      
      mealPlan.forEach(day => {
        day.meals.forEach(meal => {
          const row: any = {
            'Date': day.date,
            'Meal Type': meal.type,
            'Recipe Name': meal.recipe.name,
            'Calories': meal.calories,
            'Cook Time (min)': meal.recipe.cook_time_minutes,
            'Prep Time (min)': meal.recipe.prep_time_minutes,
            'Servings': meal.recipe.servings,
            'Difficulty': meal.recipe.difficulty_level
          };

          if (options.includeIngredients) {
            row['Ingredients'] = meal.recipe.ingredients
              .map(ing => `${ing.quantity} ${ing.unit} ${ing.name}`)
              .join('; ');
          }

          if (options.includeInstructions) {
            row['Instructions'] = meal.recipe.description;
          }

          data.push(row);
        });
      });

      const csv = Papa.unparse(data);
      this.downloadFile(csv, 'meal_plan.csv', 'text/csv');
    } catch (error) {
      console.error('Failed to export meal plan CSV:', error);
      alert('Failed to export CSV. Please try again.');
    }
  }

  /**
   * Export meal plan as PDF
   */
  static async exportMealPlanPDF(mealPlan: Day[], options: ExportOptions): Promise<void> {
    try {
      const doc = new jsPDF();
      
      // Title
      doc.setFontSize(20);
      doc.text('Weekly Meal Plan', 20, 20);
      
      // Summary
      doc.setFontSize(12);
      const totalCalories = ShoppingListGenerator.calculateTotalCalories(mealPlan);
      doc.text(`Total Calories: ${totalCalories}`, 20, 30);
      doc.text(`Week: ${mealPlan[0]?.date} to ${mealPlan[mealPlan.length - 1]?.date}`, 20, 40);
      
      let yPosition = 50;
      let pageNumber = 1;
      
      mealPlan.forEach((day, dayIndex) => {
        // Day header
        if (yPosition > 250) {
          doc.addPage();
          pageNumber++;
          yPosition = 20;
        }
        
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        const dayName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        doc.text(dayName, 20, yPosition);
        yPosition += 8;
        
        // Meals for the day
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        day.meals.forEach(meal => {
          if (yPosition > 250) {
            doc.addPage();
            pageNumber++;
            yPosition = 20;
          }
          
          // Meal type and recipe name
          doc.setFont(undefined, 'bold');
          doc.text(`${meal.type}: ${meal.recipe.name}`, 25, yPosition);
          yPosition += 5;
          
          // Calories and cooking info
          doc.setFont(undefined, 'normal');
          doc.text(`Calories: ${meal.calories} | Cook: ${meal.recipe.cook_time_minutes}min | Prep: ${meal.recipe.prep_time_minutes}min`, 25, yPosition);
          yPosition += 5;
          
          // Ingredients (if included)
          if (options.includeIngredients && meal.recipe.ingredients.length > 0) {
            doc.text('Ingredients:', 25, yPosition);
            yPosition += 4;
            meal.recipe.ingredients.forEach(ingredient => {
              const ingredientText = `• ${ingredient.quantity} ${ingredient.unit} ${ingredient.name}`;
              if (yPosition > 250) {
                doc.addPage();
                pageNumber++;
                yPosition = 20;
              }
              doc.text(ingredientText, 30, yPosition);
              yPosition += 4;
            });
          }
          
          yPosition += 3; // Space between meals
        });
        
        yPosition += 5; // Space between days
      });
      
      // Add page numbers
      for (let i = 1; i <= pageNumber; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.text(`Page ${i} of ${pageNumber}`, 180, 290);
      }
      
      doc.save('meal_plan.pdf');
    } catch (error) {
      console.error('Failed to export meal plan PDF:', error);
      alert('Failed to export PDF. Please try again.');
    }
  }

  /**
   * Export data based on format
   */
  static async exportData(
    data: MissingItem[] | Day[],
    format: ExportFormat,
    options: ExportOptions = {
      format: 'CSV',
      includeNutrition: true,
      includeIngredients: true,
      includeInstructions: true
    }
  ): Promise<void> {
    switch (format) {
      case 'CSV':
        if (this.isShoppingList(data)) {
          await this.exportShoppingListCSV(data as MissingItem[]);
        } else {
          await this.exportMealPlanCSV(data as Day[], options);
        }
        break;
      case 'PDF':
        if (this.isShoppingList(data)) {
          await this.exportShoppingListPDF(data as MissingItem[]);
        } else {
          await this.exportMealPlanPDF(data as Day[], options);
        }
        break;
      case 'JSON':
        this.exportMealPlanJSON(data as Day[], options);
        break;
      default:
        throw new Error(`Unsupported export format: ${format}`);
    }
  }

  /**
   * Type guard to check if data is shopping list
   */
  private static isShoppingList(data: MissingItem[] | Day[]): data is MissingItem[] {
    return data.length > 0 && 'shortBy' in data[0];
  }

  /**
   * Download file helper
   */
  private static downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Get export format options
   */
  static getExportFormats(): { value: ExportFormat; label: string; description: string }[] {
    return [
      { value: 'CSV', label: 'CSV', description: 'Comma-separated values file' },
      { value: 'PDF', label: 'PDF', description: 'Portable document format' },
      { value: 'JSON', label: 'JSON', description: 'JavaScript object notation' }
    ];
  }
}
