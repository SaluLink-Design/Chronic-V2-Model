'use client';

import { useState, useEffect } from 'react';
import { WorkflowStep, ClinicalNote, AnalysisResult, ChronicCondition, Treatment, Medicine } from '@/types';
import ClinicalBERTService from '@/services/clinicalBERT';
import { loadConditions, loadMedicines, loadTreatments } from '@/utils/dataLoader';
import NoteInputStep from '@/components/steps/NoteInputStep';
import ConditionAnalysisStep from '@/components/steps/ConditionAnalysisStep';
import ICDMappingStep from '@/components/steps/ICDMappingStep';
import TreatmentSelectionStep from '@/components/steps/TreatmentSelectionStep';
import TestResultsStep from '@/components/steps/TestResultsStep';
import MedicineSelectionStep from '@/components/steps/MedicineSelectionStep';
import PrescriptionStep from '@/components/steps/PrescriptionStep';
import SummaryStep from '@/components/steps/SummaryStep';

interface WorkflowStepperProps {
  currentStep: WorkflowStep;
  onStepChange: (step: WorkflowStep) => void;
  onComplete: () => void;
}

const stepOrder: WorkflowStep[] = [
  'note-input',
  'condition-analysis',
  'icd-mapping',
  'treatment-selection',
  'test-results',
  'medicine-selection',
  'prescription',
  'summary'
];

export default function WorkflowStepper({ currentStep, onStepChange, onComplete }: WorkflowStepperProps) {
  const [patientNote, setPatientNote] = useState<ClinicalNote | null>(null);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [selectedCondition, setSelectedCondition] = useState<string>('');
  const [selectedICDCode, setSelectedICDCode] = useState<string>('');
  const [selectedTreatments, setSelectedTreatments] = useState<any[]>([]);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [selectedMedicines, setSelectedMedicines] = useState<any[]>([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  
  const [conditions, setConditions] = useState<ChronicCondition[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [conditionsData, medicinesData, treatmentsData] = await Promise.all([
          loadConditions(),
          loadMedicines(),
          loadTreatments()
        ]);
        
        setConditions(conditionsData);
        setMedicines(medicinesData);
        setTreatments(treatmentsData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleNoteSubmit = async (note: string) => {
    const clinicalNote: ClinicalNote = {
      text: note,
      timestamp: new Date()
    };
    setPatientNote(clinicalNote);

    // Analyze the note with ClinicalBERT
    const clinicalBERT = ClinicalBERTService.getInstance();
    const results = await clinicalBERT.analyzeClinicalNote(note);
    setAnalysisResults(results);
    
    onStepChange('condition-analysis');
  };

  const handleConditionSelect = (condition: string) => {
    setSelectedCondition(condition);
    onStepChange('icd-mapping');
  };

  const handleICDCodeSelect = (icdCode: string) => {
    setSelectedICDCode(icdCode);
    onStepChange('treatment-selection');
  };

  const handleTreatmentSelect = (treatments: any[]) => {
    setSelectedTreatments(treatments);
    onStepChange('test-results');
  };

  const handleTestResultsSubmit = (results: any[]) => {
    setTestResults(results);
    onStepChange('medicine-selection');
  };

  const handleMedicineSelect = (medicines: any[]) => {
    setSelectedMedicines(medicines);
    onStepChange('prescription');
  };

  const handlePrescriptionSubmit = (prescriptions: any[]) => {
    setPrescriptions(prescriptions);
    onStepChange('summary');
  };

  const handleComplete = () => {
    // Save case summary
    const caseSummary = {
      id: Date.now().toString(),
      patientNote: patientNote?.text || '',
      selectedCondition,
      icdCode: selectedICDCode,
      selectedTreatments,
      testResults,
      selectedMedicines,
      prescriptions,
      createdAt: new Date()
    };
    
    console.log('Case completed:', caseSummary);
    onComplete();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const currentStepIndex = stepOrder.indexOf(currentStep);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {stepOrder.map((step, index) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index <= currentStepIndex
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index + 1}
              </div>
              {index < stepOrder.length - 1 && (
                <div
                  className={`w-16 h-1 mx-2 ${
                    index < currentStepIndex ? 'bg-gray-900' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 capitalize">
            {currentStep.replace('-', ' ')}
          </h2>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {currentStep === 'note-input' && (
          <NoteInputStep onSubmit={handleNoteSubmit} />
        )}
        
        {currentStep === 'condition-analysis' && (
          <ConditionAnalysisStep
            analysisResults={analysisResults}
            onConditionSelect={handleConditionSelect}
          />
        )}
        
        {currentStep === 'icd-mapping' && (
          <ICDMappingStep
            condition={selectedCondition}
            conditions={conditions}
            onICDCodeSelect={handleICDCodeSelect}
          />
        )}
        
        {currentStep === 'treatment-selection' && (
          <TreatmentSelectionStep
            condition={selectedCondition}
            treatments={treatments}
            onTreatmentSelect={handleTreatmentSelect}
          />
        )}
        
        {currentStep === 'test-results' && (
          <TestResultsStep
            selectedTreatments={selectedTreatments}
            onTestResultsSubmit={handleTestResultsSubmit}
          />
        )}
        
        {currentStep === 'medicine-selection' && (
          <MedicineSelectionStep
            condition={selectedCondition}
            medicines={medicines}
            onMedicineSelect={handleMedicineSelect}
          />
        )}
        
        {currentStep === 'prescription' && (
          <PrescriptionStep
            selectedMedicines={selectedMedicines}
            onPrescriptionSubmit={handlePrescriptionSubmit}
          />
        )}
        
        {currentStep === 'summary' && (
          <SummaryStep
            patientNote={patientNote}
            selectedCondition={selectedCondition}
            selectedICDCode={selectedICDCode}
            selectedTreatments={selectedTreatments}
            testResults={testResults}
            selectedMedicines={selectedMedicines}
            prescriptions={prescriptions}
            onComplete={handleComplete}
          />
        )}
      </div>
    </div>
  );
}
