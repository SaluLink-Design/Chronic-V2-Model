import { AnalysisResult } from '@/types';

// Mock ClinicalBERT service - in production, this would connect to a real ClinicalBERT API
export class ClinicalBERTService {
  private static instance: ClinicalBERTService;
  
  public static getInstance(): ClinicalBERTService {
    if (!ClinicalBERTService.instance) {
      ClinicalBERTService.instance = new ClinicalBERTService();
    }
    return ClinicalBERTService.instance;
  }

  async analyzeClinicalNote(note: string): Promise<AnalysisResult[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock analysis based on keywords in the note
    const results: AnalysisResult[] = [];
    const lowerNote = note.toLowerCase();

    // Cardiac Failure keywords
    const cardiacKeywords = [
      'shortness of breath', 'fatigue', 'swelling', 'ankles', 'legs', 'oedema',
      'elevated jugular venous pressure', 'crackles', 'hypertension', 'ischemic heart disease',
      'cardiomegaly', 'cardiac failure', 'heart failure', 'congestive cardiac failure'
    ];
    const cardiacMatches = cardiacKeywords.filter(keyword => lowerNote.includes(keyword));
    if (cardiacMatches.length > 0) {
      results.push({
        condition: 'Cardiac Failure',
        confidence: Math.min(0.9, 0.3 + (cardiacMatches.length * 0.1)),
        keywords: cardiacMatches
      });
    }

    // Hypertension keywords
    const hypertensionKeywords = [
      'headaches', 'dizziness', 'blurred vision', 'blood pressure', 'hypertension',
      'essential hypertension', 'secondary hypertension', 'proteinuria'
    ];
    const hypertensionMatches = hypertensionKeywords.filter(keyword => lowerNote.includes(keyword));
    if (hypertensionMatches.length > 0) {
      results.push({
        condition: 'Hypertension',
        confidence: Math.min(0.9, 0.3 + (hypertensionMatches.length * 0.1)),
        keywords: hypertensionMatches
      });
    }

    // Diabetes Insipidus keywords
    const diabetesInsipidusKeywords = [
      'excessive thirst', 'polyuria', 'polydipsia', 'dilute urine', 'nocturia',
      'dehydration', 'diabetes insipidus', 'nephrogenic diabetes insipidus'
    ];
    const diabetesInsipidusMatches = diabetesInsipidusKeywords.filter(keyword => lowerNote.includes(keyword));
    if (diabetesInsipidusMatches.length > 0) {
      results.push({
        condition: 'Diabetes Insipidus',
        confidence: Math.min(0.9, 0.3 + (diabetesInsipidusMatches.length * 0.1)),
        keywords: diabetesInsipidusMatches
      });
    }

    // Diabetes Mellitus Type 1 keywords
    const diabetesType1Keywords = [
      'increased thirst', 'frequent urination', 'weight loss', 'ketones', 'ketonuria',
      'insulin-dependent', 'type 1 diabetes', 'autoimmune', 'young age'
    ];
    const diabetesType1Matches = diabetesType1Keywords.filter(keyword => lowerNote.includes(keyword));
    if (diabetesType1Matches.length > 0) {
      results.push({
        condition: 'Diabetes Mellitus Type 1',
        confidence: Math.min(0.9, 0.3 + (diabetesType1Matches.length * 0.1)),
        keywords: diabetesType1Matches
      });
    }

    // Diabetes Mellitus Type 2 keywords
    const diabetesType2Keywords = [
      'fatigue', 'blurred vision', 'slow wound healing', 'overweight', 'obesity',
      'type 2 diabetes', 'non-insulin-dependent', 'metabolic', 'family history'
    ];
    const diabetesType2Matches = diabetesType2Keywords.filter(keyword => lowerNote.includes(keyword));
    if (diabetesType2Matches.length > 0) {
      results.push({
        condition: 'Diabetes Mellitus Type 2',
        confidence: Math.min(0.9, 0.3 + (diabetesType2Matches.length * 0.1)),
        keywords: diabetesType2Matches
      });
    }

    // Sort by confidence and return top 3
    return results
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3);
  }

  // Example clinical notes for testing
  getExampleNotes(): { condition: string; note: string }[] {
    return [
      {
        condition: 'Cardiac Failure',
        note: 'The patient presents with shortness of breath, fatigue, and swelling of the ankles and legs for the past two weeks. On examination, there is bilateral pedal oedema, elevated jugular venous pressure, and bibasal crackles. The patient has a history of hypertension and ischemic heart disease. Blood pressure is 145/90 mmHg. Chest X-ray shows cardiomegaly.'
      },
      {
        condition: 'Hypertension',
        note: 'The patient reports persistent headaches, occasional dizziness, and blurred vision. Blood pressure readings over the past month have averaged 165/100 mmHg. No signs of cardiac failure. No proteinuria on urine dipstick. Family history positive for hypertension.'
      },
      {
        condition: 'Diabetes Insipidus',
        note: 'The patient complains of excessive thirst and passing large volumes of dilute urine, approximately 6–8 litres per day. There is no glycosuria on urine dipstick and blood glucose is normal. The patient reports frequent nocturia and mild dehydration.'
      },
      {
        condition: 'Diabetes Mellitus Type 1',
        note: 'The patient, aged 22, reports increased thirst, frequent urination, and unintentional weight loss over the past month. Random blood glucose is 17.6 mmol/L. Urine dipstick is positive for ketones. The patient has a family history of autoimmune disease.'
      },
      {
        condition: 'Diabetes Mellitus Type 2',
        note: 'The patient, aged 54, presents with fatigue, blurred vision, and slow wound healing. Random blood glucose is 13.2 mmol/L, and HbA1c is 8.4%. There is no ketonuria. The patient is overweight (BMI 31) and has a family history of diabetes.'
      }
    ];
  }
}
