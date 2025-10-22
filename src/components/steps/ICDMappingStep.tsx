'use client';

import { useState } from 'react';
import { ChronicCondition } from '@/types';
import { ChevronDownIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface ICDMappingStepProps {
  condition: string;
  conditions: ChronicCondition[];
  onICDCodeSelect: (icdCode: string) => void;
}

export default function ICDMappingStep({ condition, conditions, onICDCodeSelect }: ICDMappingStepProps) {
  const [selectedICDCode, setSelectedICDCode] = useState<string>('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const relevantConditions = conditions.filter(c => c.name === condition);

  const handleICDCodeSelect = (icdCode: string) => {
    setSelectedICDCode(icdCode);
    setIsDropdownOpen(false);
  };

  const handleConfirm = () => {
    if (selectedICDCode) {
      onICDCodeSelect(selectedICDCode);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">ICD-Code Mapping</h3>
        <p className="text-gray-600">
          Select the most accurate ICD-10 code for the confirmed condition: <strong>{condition}</strong>
        </p>
      </div>

      {/* ICD Code Dropdown */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Available ICD-10 Codes:
        </label>
        
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full px-4 py-3 text-left border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <div className="flex items-center justify-between">
              <span className={selectedICDCode ? 'text-gray-900' : 'text-gray-500'}>
                {selectedICDCode 
                  ? relevantConditions.find(c => c.icdCode === selectedICDCode)?.icdCode + ' - ' + 
                    relevantConditions.find(c => c.icdCode === selectedICDCode)?.description
                  : 'Select an ICD-10 code...'
                }
              </span>
              <ChevronDownIcon className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          {isDropdownOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
              {relevantConditions.map((condition, index) => (
                <button
                  key={index}
                  onClick={() => handleICDCodeSelect(condition.icdCode)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                >
                  <div className="font-medium text-gray-900">{condition.icdCode}</div>
                  <div className="text-sm text-gray-600 mt-1">{condition.description}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Selected ICD Code Details */}
      {selectedICDCode && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2">Selected ICD Code Details:</h4>
          <div className="space-y-2">
            <div>
              <span className="font-medium text-blue-800">Code: </span>
              <span className="text-blue-700">{selectedICDCode}</span>
            </div>
            <div>
              <span className="font-medium text-blue-800">Description: </span>
              <span className="text-blue-700">
                {relevantConditions.find(c => c.icdCode === selectedICDCode)?.description}
              </span>
            </div>
            <div>
              <span className="font-medium text-blue-800">Condition: </span>
              <span className="text-blue-700">{condition}</span>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => {/* Skip this step */}}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          Skip for now
        </button>
        
        <button
          onClick={handleConfirm}
          disabled={!selectedICDCode}
          className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Confirm ICD Code</span>
        </button>
      </div>

      {/* Info */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-medium mb-1">ICD-10 Code Mapping</p>
            <p>
              Authi 1.0 uses the Cardiovascular and Endocrine Conditions dataset to map the selected 
              condition to its corresponding ICD-10 codes. Each code includes the diagnostic description 
              and PMB classification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
