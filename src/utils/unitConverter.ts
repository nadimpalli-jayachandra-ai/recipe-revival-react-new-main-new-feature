import { Unit, VolumeUnit, WeightUnit, CountUnit } from '@/types/mealPlanner';

// Comprehensive unit conversion utility
export class UnitConverter {
  // Volume conversions (ml as base unit)
  private static volumeConversions: Record<VolumeUnit, number> = {
    ml: 1,
    l: 1000,
    cup: 240,
    tbsp: 15,
    tsp: 5,
    fl_oz: 29.5735,
    pint: 473.176,
    quart: 946.353,
    gallon: 3785.41
  };

  // Weight conversions (g as base unit)
  private static weightConversions: Record<WeightUnit, number> = {
    g: 1,
    kg: 1000,
    oz: 28.3495,
    lb: 453.592
  };

  // Count conversions (piece as base unit)
  private static countConversions: Record<CountUnit, number> = {
    piece: 1,
    slice: 1,
    whole: 1,
    clove: 1,
    bunch: 1
  };

  /**
   * Convert quantity from one unit to another
   */
  static convert(quantity: number, fromUnit: Unit, toUnit: Unit): number {
    // If same unit, return original quantity
    if (fromUnit === toUnit) return quantity;

    // Handle volume conversions
    if (this.isVolumeUnit(fromUnit) && this.isVolumeUnit(toUnit)) {
      return this.convertVolume(quantity, fromUnit as VolumeUnit, toUnit as VolumeUnit);
    }

    // Handle weight conversions
    if (this.isWeightUnit(fromUnit) && this.isWeightUnit(toUnit)) {
      return this.convertWeight(quantity, fromUnit as WeightUnit, toUnit as WeightUnit);
    }

    // Handle count conversions (usually 1:1)
    if (this.isCountUnit(fromUnit) && this.isCountUnit(toUnit)) {
      return this.convertCount(quantity, fromUnit as CountUnit, toUnit as CountUnit);
    }

    // If units are incompatible, return original quantity
    console.warn(`Cannot convert from ${fromUnit} to ${toUnit} - incompatible units`);
    return quantity;
  }

  /**
   * Convert volume units
   */
  private static convertVolume(quantity: number, fromUnit: VolumeUnit, toUnit: VolumeUnit): number {
    const fromMl = quantity * this.volumeConversions[fromUnit];
    return fromMl / this.volumeConversions[toUnit];
  }

  /**
   * Convert weight units
   */
  private static convertWeight(quantity: number, fromUnit: WeightUnit, toUnit: WeightUnit): number {
    const fromG = quantity * this.weightConversions[fromUnit];
    return fromG / this.weightConversions[toUnit];
  }

  /**
   * Convert count units
   */
  private static convertCount(quantity: number, fromUnit: CountUnit, toUnit: CountUnit): number {
    // Most count units are 1:1, but you could add specific conversions here
    return quantity;
  }

  /**
   * Check if unit is a volume unit
   */
  private static isVolumeUnit(unit: Unit): unit is VolumeUnit {
    return Object.keys(this.volumeConversions).includes(unit);
  }

  /**
   * Check if unit is a weight unit
   */
  private static isWeightUnit(unit: Unit): unit is WeightUnit {
    return Object.keys(this.weightConversions).includes(unit);
  }

  /**
   * Check if unit is a count unit
   */
  private static isCountUnit(unit: Unit): unit is CountUnit {
    return Object.keys(this.countConversions).includes(unit);
  }

  /**
   * Get all available units
   */
  static getAvailableUnits(): Unit[] {
    return [
      ...Object.keys(this.volumeConversions) as VolumeUnit[],
      ...Object.keys(this.weightConversions) as WeightUnit[],
      ...Object.keys(this.countConversions) as CountUnit[]
    ];
  }

  /**
   * Get units by category
   */
  static getUnitsByCategory() {
    return {
      volume: Object.keys(this.volumeConversions) as VolumeUnit[],
      weight: Object.keys(this.weightConversions) as WeightUnit[],
      count: Object.keys(this.countConversions) as CountUnit[]
    };
  }

  /**
   * Format quantity with unit
   */
  static formatQuantity(quantity: number, unit: Unit): string {
    const rounded = Math.round(quantity * 100) / 100;
    return `${rounded} ${unit}`;
  }

  /**
   * Normalize ingredients to a common unit for comparison
   */
  static normalizeIngredients(ingredients: Array<{ name: string; quantity: number; unit: Unit }>): Record<string, { quantity: number; unit: Unit }> {
    const normalized: Record<string, { quantity: number; unit: Unit }> = {};

    ingredients.forEach(ingredient => {
      const existing = normalized[ingredient.name];
      
      if (!existing) {
        normalized[ingredient.name] = { quantity: ingredient.quantity, unit: ingredient.unit };
      } else {
        // Convert to existing unit and add
        const convertedQuantity = this.convert(ingredient.quantity, ingredient.unit, existing.unit);
        existing.quantity += convertedQuantity;
      }
    });

    return normalized;
  }
}

// Export convenience functions
export const convertUnit = (quantity: number, fromUnit: Unit, toUnit: Unit): number => {
  return UnitConverter.convert(quantity, fromUnit, toUnit);
};

export const formatQuantity = (quantity: number, unit: Unit): string => {
  return UnitConverter.formatQuantity(quantity, unit);
};

export const normalizeIngredients = (ingredients: Array<{ name: string; quantity: number; unit: Unit }>) => {
  return UnitConverter.normalizeIngredients(ingredients);
};
