'use client';

import { useState } from 'react';
import { SelectedMedicine } from '@/types';
import { PencilIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface PrescriptionStepProps {
  selectedMedicines: SelectedMedicine[];
  onPrescriptionSubmit: (prescriptions: SelectedMedicine[]) => void;
}

export default function PrescriptionStep({ selectedMedicines, onPrescriptionSubmit }: PrescriptionStepProps) {
  const [prescriptions, setPrescriptions] = useState<SelectedMedicine[]>(selectedMedicines);
  const [activeTab, setActiveTab] = useState<'prescription' | 'motivation'>('prescription');

  const handlePrescriptionChange = (medicineName: string, prescription: string) => {
    setPrescriptions(prev => prev.map(med => 
      med.medicine.medicineName === medicineName 
        ? { ...med, prescription }
        : med
    ));
  };

  const handleMotivationChange = (medicineName: string, motivation: string) => {
    setPrescriptions(prev => prev.map(med => 
      med.medicine.medicineName === medicineName 
        ? { ...med, motivation }
        : med
    ));
  };

  const handleSubmit = () => {
    onPrescriptionSubmit(prescriptions);
  };

  const isMedicineExcluded = (medicine: SelectedMedicine) => {
    return medicine.medicine.planExclusions && 
           medicine.medicine.planExclusions.toLowerCase().includes('not available');
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Prescription & Motivation</h3>
        <p className="text-gray-600">
          Write prescriptions for covered medicines or provide motivation for excluded medicines
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('prescription')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'prescription'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Prescription Writing
        </button>
        <button
          onClick={() => setActiveTab('motivation')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'motivation'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Motivation for Excluded
        </button>
      </div>

      {/* Medicine List */}
      <div className="space-y-4">
        {prescriptions.map((selectedMedicine, index) => (
          <div
            key={index}
            className={`border rounded-lg p-6 ${
              isMedicineExcluded(selectedMedicine)
                ? 'border-red-200 bg-red-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="text-lg font-semibold text-gray-900">
                  {selectedMedicine.medicine.medicineName}
                </h4>
                {isMedicineExcluded(selectedMedicine) && (
                  <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                    Excluded Medicine
                  </span>
                )}
              </div>
              
              <div className="text-sm text-gray-600 space-y-1">
                <p><span className="font-medium">Class:</span> {selectedMedicine.medicine.medicineClass}</p>
                <p><span className="font-medium">Active Ingredient:</span> {selectedMedicine.medicine.activeIngredient}</p>
                <p><span className="font-medium">Plan:</span> {selectedMedicine.planType}</p>
                {selectedMedicine.medicine.planExclusions && (
                  <p className="text-red-600">{selectedMedicine.medicine.planExclusions}</p>
                )}
              </div>
            </div>

            {/* Prescription Tab */}
            {activeTab === 'prescription' && !isMedicineExcluded(selectedMedicine) && (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Prescription Details
                </label>
                <textarea
                  value={selectedMedicine.prescription || ''}
                  onChange={(e) => handlePrescriptionChange(selectedMedicine.medicine.medicineName, e.target.value)}
                  placeholder="Enter prescription details including dosage, frequency, and duration..."
                  className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>
            )}

            {/* Motivation Tab */}
            {activeTab === 'motivation' && isMedicineExcluded(selectedMedicine) && (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Clinical Justification
                </label>
                <textarea
                  value={selectedMedicine.motivation || ''}
                  onChange={(e) => handleMotivationChange(selectedMedicine.medicine.medicineName, e.target.value)}
                  placeholder="Provide medical justification for prescribing this excluded medicine..."
                  className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
                <p className="text-xs text-gray-500">
                  Explain the medical necessity and PMB relevance for this excluded medicine.
                </p>
              </div>
            )}

            {/* Info for excluded medicines */}
            {isMedicineExcluded(selectedMedicine) && activeTab === 'prescription' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  This medicine is excluded from your plan. Switch to the "Motivation for Excluded" 
                  tab to provide clinical justification.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-3">Prescription Summary</h4>
        <div className="space-y-2">
          {prescriptions.map((selectedMedicine, index) => (
            <div key={index} className="flex justify-between items-center text-sm">
              <span className="text-blue-800">{selectedMedicine.medicine.medicineName}</span>
              <span className="text-blue-600">
                {isMedicineExcluded(selectedMedicine) 
                  ? (selectedMedicine.motivation ? 'Motivation provided' : 'Motivation needed')
                  : (selectedMedicine.prescription ? 'Prescription written' : 'Prescription needed')
                }
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Complete Prescriptions</span>
        </button>
      </div>

      {/* Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <PencilIcon className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-800">
            <p className="font-medium mb-1">Prescription and Motivation Steps</p>
            <p>
              For covered medicines, write detailed prescriptions including dosage, frequency, and duration. 
              For excluded medicines, provide clinical justification explaining medical necessity and PMB relevance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
