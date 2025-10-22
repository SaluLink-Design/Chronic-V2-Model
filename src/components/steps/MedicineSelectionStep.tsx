'use client';

import { useState } from 'react';
import { Medicine, SelectedMedicine } from '@/types';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface MedicineSelectionStepProps {
  condition: string;
  medicines: Medicine[];
  onMedicineSelect: (medicines: SelectedMedicine[]) => void;
}

export default function MedicineSelectionStep({ condition, medicines, onMedicineSelect }: MedicineSelectionStepProps) {
  const [selectedMedicines, setSelectedMedicines] = useState<SelectedMedicine[]>([]);
  const [planType, setPlanType] = useState<'core' | 'executive'>('core');

  const relevantMedicines = medicines.filter(m => m.condition === condition);

  const handleMedicineToggle = (medicine: Medicine) => {
    const isSelected = selectedMedicines.some(m => m.medicine.medicineName === medicine.medicineName);

    if (isSelected) {
      setSelectedMedicines(selectedMedicines.filter(m => m.medicine.medicineName !== medicine.medicineName));
    } else {
      const selectedMedicine: SelectedMedicine = {
        medicine,
        planType,
        prescription: '',
        motivation: ''
      };
      setSelectedMedicines([...selectedMedicines, selectedMedicine]);
    }
  };

  const handleConfirm = () => {
    onMedicineSelect(selectedMedicines);
  };

  const isMedicineSelected = (medicine: Medicine) => {
    return selectedMedicines.some(m => m.medicine.medicineName === medicine.medicineName);
  };

  const isMedicineExcluded = (medicine: Medicine) => {
    return medicine.planExclusions && medicine.planExclusions.toLowerCase().includes('not available');
  };

  const getMedicinePrice = (medicine: Medicine) => {
    return planType === 'core' ? medicine.cdaCore : medicine.cdaExecutive;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Medicine Selection</h3>
        <p className="text-gray-600">
          Select approved medicines for <strong>{condition}</strong> based on your plan type
        </p>
      </div>

      {/* Plan Type Selection */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">Select Plan Type:</label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="core"
              checked={planType === 'core'}
              onChange={(e) => setPlanType(e.target.value as 'core' | 'executive')}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Core, Priority & Saver Plans</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="executive"
              checked={planType === 'executive'}
              onChange={(e) => setPlanType(e.target.value as 'core' | 'executive')}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Executive & Comprehensive Plans</span>
          </label>
        </div>
      </div>

      {/* Medicine List */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-gray-900">Available Medicines</h4>
        
        {relevantMedicines.length === 0 ? (
          <div className="text-center py-8">
            <ExclamationTriangleIcon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-2">No Medicines Available</h4>
            <p className="text-gray-600">
              No medicines found for the selected condition in the database.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {relevantMedicines.map((medicine, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${
                  isMedicineExcluded(medicine)
                    ? 'border-red-200 bg-red-50'
                    : isMedicineSelected(medicine)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h5 className="font-medium text-gray-900">{medicine.medicineName}</h5>
                      {isMedicineExcluded(medicine) && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                          Excluded
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><span className="font-medium">Class:</span> {medicine.medicineClass}</p>
                      <p><span className="font-medium">Active Ingredient:</span> {medicine.activeIngredient}</p>
                      <p><span className="font-medium">Price ({planType}):</span> {getMedicinePrice(medicine)}</p>
                      {medicine.planExclusions && (
                        <p className="text-red-600 text-xs">{medicine.planExclusions}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    {isMedicineSelected(medicine) ? (
                      <button
                        onClick={() => handleMedicineToggle(medicine)}
                        className="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    ) : (
                      <button
                        onClick={() => handleMedicineToggle(medicine)}
                        disabled={isMedicineExcluded(medicine)}
                        className="px-3 py-1 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                      >
                        Select
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selected Medicines Summary */}
      {selectedMedicines.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-3">Selected Medicines Summary</h4>
          <div className="space-y-2">
            {selectedMedicines.map((selectedMedicine, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-blue-800">{selectedMedicine.medicine.medicineName}</span>
                <span className="text-blue-600">
                  {getMedicinePrice(selectedMedicine.medicine)} ({selectedMedicine.planType})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="flex justify-end">
        <button
          onClick={handleConfirm}
          disabled={selectedMedicines.length === 0}
          className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Confirm Medicine Selection</span>
        </button>
      </div>

      {/* Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-800">
            <p className="font-medium mb-1">Medicine List and Selection</p>
            <p>
              Authi 1.0 references the Cardiovascular and Endocrine Medicines dataset to list 
              approved medicines for the condition. Medicines are categorized by plan coverage 
              and flagged for exclusions. Selected medicines will proceed to prescription writing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
