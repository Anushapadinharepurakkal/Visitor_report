import React, { useState } from "react";
import { HeaderWithStepper } from "./HeaderWithStepper";
import { ShopInformation } from "./ShopInformation";
import { ProductVisibilityStep } from "./steps/ProductVisibilityStep";
import { TrainingSupportStep } from "./steps/TrainingSupportStep";
import { CommercialOutcomesStep } from "./steps/CommercialOutcomesStep";
import { PhotosNotesStep } from "./steps/PhotosNotesStep";
import { SignatureStep } from "./steps/SignatureStep";

const steps = [
  { id: 1, title: "Shop Information" },
  { id: 2, title: "Product Visibility" },
  { id: 3, title: "Training & Support" },
  { id: 4, title: "Commercial Outcomes" },
  { id: 5, title: "Photos & Notes" },
  { id: 6, title: "Signature" },
];

export interface VisitFormData {
  // Step 1: Shop Information
  shop_id: string;
  visit_date: Date;
  duration_minutes: number;
  visit_purpose: string;
  
  // Step 2: Product Visibility
  liquids_pct_organic?: number;
  purchase_est_k?: number;
  canna_liquids_pct?: number;
  canna_substrates_pct?: number;
  top_liquid_brands: Array<{ brand: string; percentage: number }>;
  top_substrate_brands: Array<{ brand: string; percentage: number }>;
  competitors_present: boolean;
  competitor_details?: string;
  
  // Step 3: Training & Support
  training_topics: string[];
  custom_training_topic?: string;
  support_materials_provided: boolean;
  support_materials: string[];
  
  // Step 4: Commercial Outcomes
  follow_up_required: boolean;
  follow_up_description?: string;
  purchase_commitments?: string;
  special_agreements?: string;
  
  // Step 5: Photos & Notes
  photos: File[];
  notes?: string;
  
  // Step 6: Signature
  signature?: string;
}

export function CreateVisit() {
  const [currentStep, setCurrentStep] = useState(2); // Start on Product Visibility for testing
  const [formData, setFormData] = useState<VisitFormData>({
    shop_id: "",
    visit_date: new Date(),
    duration_minutes: 60,
    visit_purpose: "",
    top_liquid_brands: [{ brand: "", percentage: 0 }],
    top_substrate_brands: [{ brand: "", percentage: 0 }],
    competitors_present: false,
    training_topics: [],
    support_materials_provided: false,
    support_materials: [],
    follow_up_required: false,
    photos: [],
  });

  const handlePdfDownload = () => {
    console.log("Download PDF");
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDataChange = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex + 1);
  };

  const getCompletedSteps = () => {
    const completed: number[] = [];
    
    // Step 0 (Shop Information) - completed if shop is selected
    if (formData.shop_id) {
      completed.push(0);
    }
    
    // Step 1 (Product Visibility) - completed if any visibility data exists
    if (formData.liquids_pct_organic || formData.purchase_est_k || formData.canna_liquids_pct) {
      completed.push(1);
    }
    
    // Add more completion logic as needed
    
    return completed;
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ShopInformation
            onNext={handleNext}
            onDataChange={handleDataChange}
            initialData={formData}
          />
        );
      case 2:
        return (
          <ProductVisibilityStep
            formData={formData}
            updateFormData={handleDataChange}
            visitId={null}
          />
        );
      case 3:
        return (
          <TrainingSupportStep
            formData={formData}
            updateFormData={handleDataChange}
            visitId={null}
          />
        );
      case 4:
        return (
          <CommercialOutcomesStep
            formData={formData}
            updateFormData={handleDataChange}
            visitId={null}
          />
        );
      case 5:
        return (
          <PhotosNotesStep
            formData={formData}
            updateFormData={handleDataChange}
            visitId={null}
          />
        );
      case 6:
        return (
          <SignatureStep
            formData={formData}
            updateFormData={handleDataChange}
            visitId={null}
          />
        );
      default:
        return (
          <div className="text-center py-12 text-gray-500">
            Step {currentStep} - Coming soon
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FB] font-inter">
      {/* Header with Stepper */}
      <HeaderWithStepper
        activeStep={currentStep - 1}
        completed={getCompletedSteps()}
        onStepClick={handleStepClick}
        onDownload={handlePdfDownload}
      />

      {/* Content Block */}
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        {/* Section Title Bar */}
        <div className="mt-8 rounded-lg bg-[#E6F4EA] px-5 py-4 shadow-sm">
          <h2 className="text-[20px] font-semibold text-[#0B7D3E] font-inter">
            {steps[currentStep - 1].title}
          </h2>
        </div>

        {/* Content Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6">
          {renderCurrentStep()}
        </div>

        {/* Navigation Footer */}
        <div className="mt-10 mb-16 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#0B7D3E] focus:ring-offset-1 font-inter"
          >
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentStep === steps.length}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-5 py-2.5 text-white hover:bg-[#15803D] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:ring-offset-1 font-inter font-semibold"
          >
            Next Section
          </button>
        </div>
      </div>
    </div>
  );
}
