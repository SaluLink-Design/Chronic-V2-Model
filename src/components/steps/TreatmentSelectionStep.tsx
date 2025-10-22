'use client';

import { useState } from 'react';
import { Treatment, SelectedTreatment } from '@/types';
import { PlusIcon, MinusIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface TreatmentSelectionStepProps {
  condition: string;
  treatments: Treatment[];
  onTreatmentSelect: (treatments: SelectedTreatment[]) => void;
}

export default function TreatmentSelectionStep({ condition, treatments, onTreatmentSelect }: TreatmentSelectionStepProps) {
  const [selectedTreatments, setSelectedTreatments] = useState<SelectedTreatment[]>([]);

  const relevantTreatments = treatments.filter(t => t.condition === condition);

  const handleTreatmentToggle = (treatment: Treatment, type: 'diagnostic' | 'ongoing') => {
    const treatmentId = `${treatment.diagnosticCode}-${type}`;
    const isSelected = selectedTreatments.some(t => t.code === treatmentId);

    if (isSelected) {
      setSelectedTreatments(selectedTreatments.filter(t => t.code !== treatmentId));
    } else {
      const newTreatment: SelectedTreatment = {
        procedure: type === 'diagnostic' ? treatment.diagnosticProcedure : treatment.ongoingProcedure,
        code: treatmentId,
        timesPerformed: 1,
        maxCoverage: type === 'diagnostic' ? treatment.diagnosticCoverage : treatment.ongoingCoverage,
        type
      };
      setSelectedTreatments([...selectedTreatments, newTreatment]);
    }
  };

  const handleTimesPerformedChange = (treatmentId: string, times: number) => {
    setSelectedTreatments(selectedTreatments.map(t => 
      t.code === treatmentId 
        ? { ...t, timesPerformed: Math.max(1, Math.min(times, t.maxCoverage)) }
        : t
    ));
  };

  const handleConfirm = () => {
    onTreatmentSelect(selectedTreatments);
  };

  const isTreatmentSelected = (treatment: Treatment, type: 'diagnostic' | 'ongoing') => {
    const treatmentId = `${treatment.diagnosticCode}-${type}`;
    return selectedTreatments.some(t => t.code === treatmentId);
  };

  const getSelectedTreatment = (treatment: Treatment, type: 'diagnostic' | 'ongoing') => {
    const treatmentId = `${treatment.diagnosticCode}-${type}`;
    return selectedTreatments.find(t => t.code === treatmentId);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Treatment Basket Selection</h3>
        <p className="text-gray-600">
          Select the applicable diagnostic tests and ongoing management procedures for <strong>{condition}</strong>
        </p>
      </div>

      {/* Diagnostic Basket */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-gray-900">Diagnostic Basket</h4>
        <div className="space-y-3">
          {relevantTreatments.map((treatment, index) => (
            <div key={`diagnostic-${index}`} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h5 className="font-medium text-gray-900">{treatment.diagnosticProcedure}</h5>
                  <p className="text-sm text-gray-600">Code: {treatment.diagnosticCode}</p>
                  <p className="text-sm text-gray-500">
                    Coverage: Up to {treatment.diagnosticCoverage} procedures
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  {isTreatmentSelected(treatment, 'diagnostic') ? (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleTimesPerformedChange(`${treatment.diagnosticCode}-diagnostic`, 
                          getSelectedTreatment(treatment, 'diagnostic')!.timesPerformed - 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                        aria-label="Decrease times performed"
                      >
                        <MinusIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="text-sm font-medium text-gray-900">
                        {getSelectedTreatment(treatment, 'diagnostic')!.timesPerformed}
                      </span>
                      <button
                        onClick={() => handleTimesPerformedChange(`${treatment.diagnosticCode}-diagnostic`, 
                          getSelectedTreatment(treatment, 'diagnostic')!.timesPerformed + 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                        aria-label="Increase times performed"
                      >
                        <PlusIcon className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleTreatmentToggle(treatment, 'diagnostic')}
                      className="px-3 py-1 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Select
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ongoing Management Basket */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-gray-900">Ongoing Management Basket</h4>
        <div className="space-y-3">
          {relevantTreatments.map((treatment, index) => (
            <div key={`ongoing-${index}`} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h5 className="font-medium text-gray-900">{treatment.ongoingProcedure}</h5>
                  <p className="text-sm text-gray-600">Code: {treatment.ongoingCode}</p>
                  <p className="text-sm text-gray-500">
                    Coverage: Up to {treatment.ongoingCoverage} procedures per year
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  {isTreatmentSelected(treatment, 'ongoing') ? (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleTimesPerformedChange(`${treatment.diagnosticCode}-ongoing`, 
                          getSelectedTreatment(treatment, 'ongoing')!.timesPerformed - 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                        aria-label="Decrease times performed"
                      >
                        <MinusIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="text-sm font-medium text-gray-900">
                        {getSelectedTreatment(treatment, 'ongoing')!.timesPerformed}
                      </span>
                      <button
                        onClick={() => handleTimesPerformedChange(`${treatment.diagnosticCode}-ongoing`, 
                          getSelectedTreatment(treatment, 'ongoing')!.timesPerformed + 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                        aria-label="Increase times performed"
                      >
                        <PlusIcon className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleTreatmentToggle(treatment, 'ongoing')}
                      className="px-3 py-1 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Select
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Treatments Summary */}
      {selectedTreatments.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-3">Selected Treatments Summary</h4>
          <div className="space-y-2">
            {selectedTreatments.map((treatment, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-blue-800">{treatment.procedure}</span>
                <span className="text-blue-600">
                  {treatment.timesPerformed} time{treatment.timesPerformed > 1 ? 's' : ''} 
                  ({treatment.type})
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
          disabled={selectedTreatments.length === 0}
          className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Confirm Treatments</span>
        </button>
      </div>

      {/* Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-800">
            <p className="font-medium mb-1">Treatment Basket Mapping</p>
            <p>
              Authi 1.0 uses the Cardiovascular and Endocrine Treatments dataset to populate 
              the relevant treatment basket for the selected condition. Each treatment includes 
              diagnostic tests and ongoing management procedures with coverage limits.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
