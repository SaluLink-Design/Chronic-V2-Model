'use client';

import { useState } from 'react';
import { SelectedTreatment, TestResult } from '@/types';
import { DocumentArrowUpIcon, PencilIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface TestResultsStepProps {
  selectedTreatments: SelectedTreatment[];
  onTestResultsSubmit: (results: TestResult[]) => void;
}

export default function TestResultsStep({ selectedTreatments, onTestResultsSubmit }: TestResultsStepProps) {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [typedResults, setTypedResults] = useState<{ [key: string]: string }>({});

  const handleFileUpload = (treatmentId: string, file: File) => {
    const updatedResults = testResults.filter(r => r.treatmentId !== treatmentId);
    updatedResults.push({
      treatmentId,
      uploadedFile: file,
      typedResult: undefined
    });
    setTestResults(updatedResults);
  };

  const handleTypedResultChange = (treatmentId: string, result: string) => {
    setTypedResults(prev => ({ ...prev, [treatmentId]: result }));
    
    const updatedResults = testResults.filter(r => r.treatmentId !== treatmentId);
    updatedResults.push({
      treatmentId,
      uploadedFile: undefined,
      typedResult: result
    });
    setTestResults(updatedResults);
  };

  const handleSubmit = () => {
    onTestResultsSubmit(testResults);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Test Results Input</h3>
        <p className="text-gray-600">
          Upload or enter results for each selected diagnostic and management procedure
        </p>
      </div>

      <div className="space-y-6">
        {selectedTreatments.map((treatment, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-6">
            <div className="mb-4">
              <h4 className="text-lg font-semibold text-gray-900">{treatment.procedure}</h4>
              <p className="text-sm text-gray-600">
                Code: {treatment.code} | Type: {treatment.type} | Performed: {treatment.timesPerformed} time{treatment.timesPerformed > 1 ? 's' : ''}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* File Upload Option */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Upload Result
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                  <input
                    type="file"
                    id={`file-${index}`}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        handleFileUpload(treatment.code, file);
                      }
                    }}
                    className="hidden"
                  />
                  <label htmlFor={`file-${index}`} className="cursor-pointer">
                    <DocumentArrowUpIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      Click to upload image or PDF
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Supports: PDF, JPG, PNG, DOC, DOCX
                    </p>
                  </label>
                </div>
                {testResults.find(r => r.treatmentId === treatment.code)?.uploadedFile && (
                  <div className="text-sm text-green-600">
                    ✓ File uploaded: {testResults.find(r => r.treatmentId === treatment.code)?.uploadedFile?.name}
                  </div>
                )}
              </div>

              {/* Type Result Option */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Type Result
                </label>
                <textarea
                  value={typedResults[treatment.code] || ''}
                  onChange={(e) => handleTypedResultChange(treatment.code, e.target.value)}
                  placeholder="Enter a summary or description of results..."
                  className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
                {typedResults[treatment.code] && (
                  <div className="text-sm text-green-600">
                    ✓ Result entered
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      {testResults.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-3">Test Results Summary</h4>
          <div className="space-y-2">
            {testResults.map((result, index) => {
              const treatment = selectedTreatments.find(t => t.code === result.treatmentId);
              return (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span className="text-blue-800">{treatment?.procedure}</span>
                  <span className="text-blue-600">
                    {result.uploadedFile ? 'File uploaded' : 'Result typed'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={testResults.length === 0}
          className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Confirm Test Results</span>
        </button>
      </div>

      {/* Info */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <PencilIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-medium mb-1">Test Results Documentation</p>
            <p>
              Link documented outcomes directly to each selected diagnostic or management procedure. 
              You can either upload files (ECG, blood test reports, echocardiograms) or manually 
              enter result summaries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
