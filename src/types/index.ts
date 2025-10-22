export interface ChronicCondition {
  name: string;
  icdCode: string;
  description: string;
}

export interface Medicine {
  condition: string;
  cdaCore: string;
  cdaExecutive: string;
  medicineClass: string;
  activeIngredient: string;
  medicineName: string;
  planExclusions?: string;
}

export interface Treatment {
  condition: string;
  diagnosticProcedure: string;
  diagnosticCode: string;
  diagnosticCoverage: number;
  ongoingProcedure: string;
  ongoingCode: string;
  ongoingCoverage: number;
  specialistsPerYear: number;
}

export interface ClinicalNote {
  text: string;
  timestamp: Date;
}

export interface AnalysisResult {
  condition: string;
  confidence: number;
  keywords: string[];
}

export interface SelectedTreatment {
  procedure: string;
  code: string;
  timesPerformed: number;
  maxCoverage: number;
  type: 'diagnostic' | 'ongoing';
}

export interface TestResult {
  treatmentId: string;
  uploadedFile?: File;
  typedResult?: string;
}

export interface SelectedMedicine {
  medicine: Medicine;
  planType: 'core' | 'executive';
  prescription?: string;
  motivation?: string;
}

export interface CaseSummary {
  id: string;
  patientNote: string;
  selectedCondition: string;
  icdCode: string;
  selectedTreatments: SelectedTreatment[];
  testResults: TestResult[];
  selectedMedicines: SelectedMedicine[];
  createdAt: Date;
}

export type WorkflowStep = 
  | 'note-input'
  | 'condition-analysis'
  | 'icd-mapping'
  | 'treatment-selection'
  | 'test-results'
  | 'medicine-selection'
  | 'prescription'
  | 'summary';
