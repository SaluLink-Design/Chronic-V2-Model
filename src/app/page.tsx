'use client';

import { useState } from 'react';
import { PlusIcon, EyeIcon } from '@heroicons/react/24/outline';
import WorkflowStepper from '@/components/WorkflowStepper';
import { WorkflowStep } from '@/types';

export default function Dashboard() {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>('note-input');
  const [showNewCase, setShowNewCase] = useState(false);

  const handleNewCase = () => {
    setShowNewCase(true);
    setCurrentStep('note-input');
  };

  const handleViewCases = () => {
    setShowNewCase(false);
    // Navigate to cases view
  };

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Authi 1.0</h1>
              <p className="text-sm text-gray-500">ClinicalBERT Integration</p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={handleViewCases}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <EyeIcon className="w-5 h-5" />
              <span>View Cases</span>
            </button>
            
            <button
              onClick={handleNewCase}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <PlusIcon className="w-5 h-5" />
              <span>New Case</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {showNewCase ? (
          <WorkflowStepper 
            currentStep={currentStep} 
            onStepChange={setCurrentStep}
            onComplete={() => setShowNewCase(false)}
          />
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-3xl">S</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to SaluLink Chronic Treatment
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Streamline your chronic condition documentation workflow with ClinicalBERT analysis, 
                ICD-code mapping, treatment basket selection, and automated claim generation.
              </p>
              <button
                onClick={handleNewCase}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-lg"
              >
                <PlusIcon className="w-6 h-6" />
                <span>Start New Case</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}