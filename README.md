# SaluLink Chronic Treatment App

A comprehensive React-based application designed to assist medical specialists in documenting, coding, and managing chronic cardiovascular and endocrine system conditions in compliance with Prescribed Minimum Benefits (PMBs).

## Features

### 🔬 ClinicalBERT Integration
- **Clinical Note Analysis**: AI-powered analysis of patient notes using ClinicalBERT
- **Condition Detection**: Automatically identifies chronic conditions from clinical text
- **Confidence Scoring**: Provides confidence levels for condition predictions
- **Keyword Extraction**: Highlights relevant medical terminology and symptoms

### 📋 Complete Workflow
1. **Patient Note Input**: Enter or paste clinical notes with example templates
2. **Condition Analysis**: ClinicalBERT analyzes and suggests conditions
3. **ICD-Code Mapping**: Maps conditions to appropriate ICD-10 codes
4. **Treatment Selection**: Choose diagnostic and ongoing management procedures
5. **Test Results**: Upload files or enter test results manually
6. **Medicine Selection**: Select approved medicines based on plan type
7. **Prescription Writing**: Write prescriptions or provide clinical justification
8. **Summary Generation**: Export comprehensive case summaries

### 🏥 Supported Conditions
- **Cardiac Failure**: Heart failure and related cardiovascular conditions
- **Hypertension**: High blood pressure management
- **Diabetes Insipidus**: Water balance disorders
- **Diabetes Mellitus Type 1**: Insulin-dependent diabetes
- **Diabetes Mellitus Type 2**: Non-insulin-dependent diabetes

### 💊 Medicine Management
- **Plan-Based Pricing**: Different pricing for Core/Priority vs Executive/Comprehensive plans
- **Coverage Validation**: Automatic checking of plan exclusions
- **Prescription Writing**: Integrated prescription management
- **Clinical Justification**: Support for excluded medicine motivations

### 📊 Treatment Baskets
- **Diagnostic Basket**: Initial diagnostic tests and procedures
- **Ongoing Management**: Follow-up procedures and specialist consultations
- **Coverage Limits**: Automatic enforcement of PMB coverage limits
- **Procedure Codes**: Full integration with medical procedure coding

## Technology Stack

- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety
- **Icons**: Heroicons and Lucide React
- **Data Processing**: Papa Parse for CSV handling
- **State Management**: React hooks and context

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd salulink-chronic-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Data Files

The application uses three CSV files for data management:
- `Cardiovascular and Endocrine Conditions.csv`: ICD-10 code mappings
- `Cardiovascular and Endocrine Medicine.csv`: Medicine database with pricing
- `Cardiovascular and Endocrine Treatments.csv`: Treatment basket definitions

## Usage

### Starting a New Case

1. Click "New Case" on the dashboard
2. Enter patient clinical notes or select from example templates
3. Click "Analyse" to run ClinicalBERT analysis
4. Select the most appropriate condition from the analysis results
5. Choose the correct ICD-10 code
6. Select applicable diagnostic and ongoing treatments
7. Upload test results or enter them manually
8. Select medicines based on your plan type
9. Write prescriptions or provide clinical justifications
10. Review and export the complete case summary

### Example Clinical Notes

The application includes example clinical notes for each supported condition:

- **Cardiac Failure**: Notes about shortness of breath, edema, and heart failure symptoms
- **Hypertension**: Notes about elevated blood pressure and related symptoms
- **Diabetes Insipidus**: Notes about polyuria, polydipsia, and water balance issues
- **Diabetes Type 1**: Notes about insulin-dependent diabetes in young patients
- **Diabetes Type 2**: Notes about non-insulin-dependent diabetes in adults

## Architecture

### Components Structure
```
src/
├── app/                    # Next.js app router
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── WorkflowStepper.tsx # Main workflow controller
│   └── steps/              # Individual workflow steps
├── services/
│   └── clinicalBERT.ts     # ClinicalBERT integration
├── types/
│   └── index.ts           # TypeScript type definitions
└── utils/
    └── dataLoader.ts      # CSV data loading utilities
```

### Data Flow
1. CSV files are loaded and parsed using Papa Parse
2. ClinicalBERT service analyzes clinical notes
3. Workflow stepper manages the multi-step process
4. Each step component handles specific functionality
5. Final summary compiles all data for export

## Customization

### Adding New Conditions
1. Update the CSV files with new condition data
2. Add condition keywords to `clinicalBERT.ts`
3. Update TypeScript types if needed

### Modifying ClinicalBERT
The current implementation uses a mock ClinicalBERT service. To integrate with a real ClinicalBERT API:
1. Update the `ClinicalBERTService` class
2. Replace mock analysis with actual API calls
3. Handle authentication and error cases

### Styling
The application uses Tailwind CSS for styling. Custom styles can be added to `globals.css` or by extending the Tailwind configuration.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the development team or create an issue in the repository.