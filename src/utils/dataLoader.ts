import Papa from 'papaparse';
import { ChronicCondition, Medicine, Treatment } from '@/types';

export const loadConditions = async (): Promise<ChronicCondition[]> => {
  try {
    const response = await fetch('/data/Cardiovascular and Endocrine Conditions.csv');
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        complete: (results) => {
          const conditions: ChronicCondition[] = results.data.map((row: any) => ({
            name: row['CHRONIC CONDITIONS'],
            icdCode: row['ICD-CODE'],
            description: row['ICD-CODE DESCRIPTION']
          })).filter((condition: ChronicCondition) => 
            condition.name && condition.icdCode && condition.description
          );
          resolve(conditions);
        },
        error: reject
      });
    });
  } catch (error) {
    console.error('Error loading conditions:', error);
    return [];
  }
};

export const loadMedicines = async (): Promise<Medicine[]> => {
  try {
    const response = await fetch('/data/Cardiovascular and Endocrine Medicine.csv');
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        complete: (results) => {
          const medicines: Medicine[] = results.data.map((row: any) => ({
            condition: row['CHRONIC DISEASE LIST CONDITION'],
            cdaCore: row['CDA FOR CORE, PRIORITY AND SAVER PLANS'],
            cdaExecutive: row['CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS'],
            medicineClass: row['MEDICINE CLASS'],
            activeIngredient: row['ACTIVE INGREDIENT'],
            medicineName: row['MEDICINE NAME AND STRENGTH'],
            planExclusions: row['PLAN EXCLUSIONS']
          })).filter((medicine: Medicine) => 
            medicine.condition && medicine.medicineClass && medicine.activeIngredient
          );
          resolve(medicines);
        },
        error: reject
      });
    });
  } catch (error) {
    console.error('Error loading medicines:', error);
    return [];
  }
};

export const loadTreatments = async (): Promise<Treatment[]> => {
  try {
    const response = await fetch('/data/Cardiovascular and Endocrine Treatments.csv');
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        complete: (results) => {
          const treatments: Treatment[] = results.data.map((row: any) => ({
            condition: row['CONDITION'],
            diagnosticProcedure: row['PROCEDURE OR TEST DESCRIPTION'],
            diagnosticCode: row['PROCEDURE OR TEST CODE'],
            diagnosticCoverage: parseInt(row['NUMBER OF PROCEDURES OR TESTS WE COVER']) || 0,
            ongoingProcedure: row['PROCEDURE OR TEST DESCRIPTION'] || '',
            ongoingCode: row['PROCEDURE OR TEST CODE'] || '',
            ongoingCoverage: parseInt(row['NUMBER OF PROCEDURES OR TESTS WE COVER']) || 0,
            specialistsPerYear: parseInt(row['NUMBER OF SPECIALISTS WE COVER EACH YEAR']) || 0
          })).filter((treatment: Treatment) => 
            treatment.condition && treatment.diagnosticProcedure
          );
          resolve(treatments);
        },
        error: reject
      });
    });
  } catch (error) {
    console.error('Error loading treatments:', error);
    return [];
  }
};
