'use client';

import { useState } from 'react';
import { PlayIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import ClinicalBERTService from '@/services/clinicalBERT';

interface NoteInputStepProps {
  onSubmit: (note: string) => void;
}

export default function NoteInputStep({ onSubmit }: NoteInputStepProps) {
  const [note, setNote] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedExample, setSelectedExample] = useState<string>('');

  const clinicalBERT = ClinicalBERTService.getInstance();
  const exampleNotes = clinicalBERT.getExampleNotes();

  const handleSubmit = async () => {
    if (!note.trim()) return;
    
    setIsAnalyzing(true);
    await onSubmit(note);
    setIsAnalyzing(false);
  };

  const handleExampleSelect = (exampleNote: string) => {
    setNote(exampleNote);
    setSelectedExample(exampleNote);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Patient Note Analysis</h3>
        <p className="text-gray-600">
          Enter the patient's clinical note or assessment for ClinicalBERT analysis
        </p>
      </div>

      {/* Example Notes */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-gray-900">Example Clinical Notes</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleNotes.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleSelect(example.note)}
              className={`p-4 text-left border rounded-lg transition-colors ${
                selectedExample === example.note
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-900 mb-2">{example.condition}</div>
              <div className="text-sm text-gray-600 line-clamp-3">{example.note}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Note Input */}
      <div className="space-y-4">
        <label htmlFor="patient-note" className="block text-sm font-medium text-gray-700">
          Patient Notes:
        </label>
        <div className="relative">
          <textarea
            id="patient-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Enter the patient's clinical note or assessment here..."
            className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={!note.trim() || isAnalyzing}
          className="flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <PlayIcon className="w-5 h-5" />
              <span>Analyse</span>
            </>
          )}
        </button>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <DocumentTextIcon className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">ClinicalBERT Analysis</p>
            <p>
              ClinicalBERT will analyze the note for keywords and medical terminology to identify 
              the most likely chronic condition among Cardiac Failure, Hypertension, Diabetes Insipidus, 
              Diabetes Mellitus Type 1, and Diabetes Mellitus Type 2.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
