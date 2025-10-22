'use client';

import { AnalysisResult } from '@/types';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface ConditionAnalysisStepProps {
  analysisResults: AnalysisResult[];
  onConditionSelect: (condition: string) => void;
}

export default function ConditionAnalysisStep({ analysisResults, onConditionSelect }: ConditionAnalysisStepProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 0.8) return 'High';
    if (confidence >= 0.6) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Condition Analysis Results</h3>
        <p className="text-gray-600">
          ClinicalBERT has analyzed the patient note. Please select the most appropriate condition.
        </p>
      </div>

      {analysisResults.length === 0 ? (
        <div className="text-center py-8">
          <ExclamationTriangleIcon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-gray-900 mb-2">No Conditions Detected</h4>
          <p className="text-gray-600">
            ClinicalBERT could not identify any of the supported chronic conditions in the note.
            Please review the note or try a different example.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {analysisResults.map((result, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors cursor-pointer"
              onClick={() => onConditionSelect(result.condition)}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-semibold text-gray-900">{result.condition}</h4>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${getConfidenceColor(result.confidence)}`}>
                    {getConfidenceLabel(result.confidence)} Confidence
                  </span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        result.confidence >= 0.8 ? 'bg-green-500' :
                        result.confidence >= 0.6 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.round(result.confidence * 100)}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500">
                    {Math.round(result.confidence * 100)}%
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Detected Keywords:</p>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.map((keyword, keywordIndex) => (
                    <span
                      key={keywordIndex}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-end">
                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>Select This Condition</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-800">
            <p className="font-medium mb-1">Analysis Complete</p>
            <p>
              ClinicalBERT has successfully analyzed the patient note and identified potential conditions 
              based on medical terminology and symptom patterns. Select the most appropriate condition to proceed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
