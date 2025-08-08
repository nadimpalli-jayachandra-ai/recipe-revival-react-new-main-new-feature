import React, { useState } from 'react';
import { MissingItem, ExportFormat, ExportOptions } from '@/types/mealPlanner';
import { ExportUtils } from '@/utils/exportUtils';
import { ShoppingListGenerator } from '@/utils/shoppingListGenerator';
import { X, Download, FileText, FileSpreadsheet, FileJson, DollarSign, ShoppingCart } from 'lucide-react';

interface ShoppingListModalProps {
  items: MissingItem[];
  onClose: () => void;
  onUpdateInventory?: (itemName: string, quantity: number, unit: string) => void;
}

export const ShoppingListModal: React.FC<ShoppingListModalProps> = ({ 
  items, 
  onClose, 
  onUpdateInventory 
}) => {
  const [exportFormat, setExportFormat] = useState<ExportFormat>('CSV');
  const [isExporting, setIsExporting] = useState(false);

  const estimatedCost = ShoppingListGenerator.estimateShoppingListCost(items);
  const groupedItems = ShoppingListGenerator.groupShoppingListByCategory(items);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await ExportUtils.exportData(items, exportFormat);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export shopping list. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const getExportIcon = (format: ExportFormat) => {
    switch (format) {
      case 'CSV':
        return <FileSpreadsheet className="h-4 w-4" />;
      case 'PDF':
        return <FileText className="h-4 w-4" />;
      case 'JSON':
        return <FileJson className="h-4 w-4" />;
      default:
        return <Download className="h-4 w-4" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-bold">Shopping List</h2>
              <p className="text-sm text-gray-600">
                {items.length} items needed • Generated {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cost Summary */}
        {estimatedCost > 0 && (
          <div className="bg-blue-50 p-4 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-900">Estimated Cost</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">${estimatedCost.toFixed(2)}</span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">All Set!</h3>
              <p className="text-gray-600">You have all the ingredients you need in your inventory.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Export Controls */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-700">Export as:</span>
                  <div className="flex space-x-2">
                    {ExportUtils.getExportFormats().map((format) => (
                      <button
                        key={format.value}
                        onClick={() => setExportFormat(format.value)}
                        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                          exportFormat === format.value
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100 border'
                        }`}
                      >
                        <div className="flex items-center space-x-1">
                          {getExportIcon(format.value)}
                          <span>{format.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleExport}
                  disabled={isExporting}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="h-4 w-4" />
                  <span>{isExporting ? 'Exporting...' : 'Export'}</span>
                </button>
              </div>

              {/* Shopping List by Category */}
              <div className="space-y-6">
                {Object.entries(groupedItems).map(([category, categoryItems]) => (
                  <div key={category} className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b">
                      <h3 className="font-semibold text-gray-900">{category}</h3>
                      <p className="text-sm text-gray-600">{categoryItems.length} items</p>
                    </div>
                    <div className="divide-y">
                      {categoryItems.map((item, index) => (
                        <div key={index} className="p-4 hover:bg-gray-50">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium text-gray-900">{item.name}</span>
                                <span className="text-sm text-gray-500">
                                  {item.shortBy} {item.unit}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-sm text-gray-600">
                                <span>Need: {item.needed} {item.unit}</span>
                                <span>Have: {item.have} {item.unit}</span>
                              </div>
                            </div>
                            {onUpdateInventory && (
                              <button
                                onClick={() => onUpdateInventory(item.name, item.shortBy, item.unit)}
                                className="ml-4 px-3 py-1 text-xs bg-green-100 text-green-800 rounded-md hover:bg-green-200 transition-colors"
                              >
                                Add to Inventory
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Total items: {items.length} • Estimated cost: ${estimatedCost.toFixed(2)}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
