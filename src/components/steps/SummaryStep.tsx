'use client';

import { ClinicalNote, SelectedTreatment, TestResult, SelectedMedicine } from '@/types';
import { DocumentArrowDownIcon, PrinterIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface SummaryStepProps {
  patientNote: ClinicalNote | null;
  selectedCondition: string;
  selectedICDCode: string;
  selectedTreatments: SelectedTreatment[];
  testResults: TestResult[];
  selectedMedicines: SelectedMedicine[];
  prescriptions: SelectedMedicine[];
  onComplete: () => void;
}

export default function SummaryStep({
  patientNote,
  selectedCondition,
  selectedICDCode,
  selectedTreatments,
  testResults,
  selectedMedicines,
  prescriptions,
  onComplete
}: SummaryStepProps) {
  const handleExportPDF = () => {
    // In a real application, this would generate and download a PDF
    console.log('Exporting PDF...');
    alert('PDF export functionality would be implemented here');
  };

  const handlePrint = () => {
    window.print();
  };

  const isMedicineExcluded = (medicine: SelectedMedicine) => {
    return medicine.medicine.planExclusions && 
           medicine.medicine.planExclusions.toLowerCase().includes('not available');
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Case Summary</h3>
        <p className="text-gray-600">
          Review the complete workflow summary and export for submission or audit
        </p>
      </div>

      {/* Summary Content */}
      <div className="space-y-6">
        {/* Patient Note */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Original Patient Note</h4>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700 whitespace-pre-wrap">
              {patientNote?.text || 'No patient note provided'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Timestamp: {patientNote?.timestamp.toLocaleString() || 'N/A'}
            </p>
          </div>
        </div>

        {/* Condition and ICD Code */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Confirmed Chronic Condition</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700">Condition:</p>
              <p className="text-gray-900">{selectedCondition}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">ICD-10 Code:</p>
              <p className="text-gray-900">{selectedICDCode}</p>
            </div>
          </div>
        </div>

        {/* Selected Treatments */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Diagnostic and Management Procedures</h4>
          {selectedTreatments.length === 0 ? (
            <p className="text-gray-500">No treatments selected</p>
          ) : (
            <div className="space-y-3">
              {selectedTreatments.map((treatment, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{treatment.procedure}</p>
                      <p className="text-sm text-gray-600">Code: {treatment.code}</p>
                      <p className="text-sm text-gray-600">Type: {treatment.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        Performed: {treatment.timesPerformed} time{treatment.timesPerformed > 1 ? 's' : ''}
                      </p>
                      <p className="text-sm text-gray-600">
                        Max Coverage: {treatment.maxCoverage}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Test Results */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Test Results</h4>
          {testResults.length === 0 ? (
            <p className="text-gray-500">No test results provided</p>
          ) : (
            <div className="space-y-3">
              {testResults.map((result, index) => {
                const treatment = selectedTreatments.find(t => t.code === result.treatmentId);
                return (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <p className="font-medium text-gray-900 mb-2">{treatment?.procedure}</p>
                    {result.uploadedFile ? (
                      <p className="text-sm text-gray-600">
                        ✓ File uploaded: {result.uploadedFile.name}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-600">
                        ✓ Result typed: {result.typedResult}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Medicines */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">5. Medication Choices</h4>
          {selectedMedicines.length === 0 ? (
            <p className="text-gray-500">No medicines selected</p>
          ) : (
            <div className="space-y-3">
              {selectedMedicines.map((selectedMedicine, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-gray-900">{selectedMedicine.medicine.medicineName}</p>
                      <p className="text-sm text-gray-600">{selectedMedicine.medicine.activeIngredient}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Plan: {selectedMedicine.planType}</p>
                      {isMedicineExcluded(selectedMedicine) && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                          Excluded
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {selectedMedicine.prescription && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-700">Prescription:</p>
                      <p className="text-sm text-gray-600">{selectedMedicine.prescription}</p>
                    </div>
                  )}
                  
                  {selectedMedicine.motivation && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-700">Clinical Justification:</p>
                      <p className="text-sm text-gray-600">{selectedMedicine.motivation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        <div className="flex space-x-3">
          <button
            onClick={handleExportPDF}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <DocumentArrowDownIcon className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
          
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <PrinterIcon className="w-4 h-4" />
            <span>Print</span>
          </button>
        </div>
        
        <button
          onClick={onComplete}
          className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Complete Case</span>
        </button>
      </div>

      {/* Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-800">
            <p className="font-medium mb-1">Summary and Claim Generation</p>
            <p>
              This comprehensive summary includes the original patient note, confirmed condition, 
              ICD-code, all diagnostic and management procedures, test results, medication choices, 
              and prescriptions or motivations. Export this summary as a structured claim document 
              for submission or audit purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
