import React, { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { GraduationCap, Boxes, Plus } from "lucide-react";
import type { VisitFormData } from "../CreateVisit";

const trainingTopics = [
  "Product Knowledge",
  "Nutrient Schedules", 
  "Growing Techniques",
  "Problem Diagnosis",
  "Customer Service",
  "Sales Techniques",
  "New Products",
  "Seasonal Advice",
];

const supportMaterials = [
  "CANNA Promo Products",
  "CANNA Brochures",
  "CANNA Merchandise",
  "Growth Charts",
  "Product Samples",
];

interface TrainingSupportStepProps {
  formData: VisitFormData;
  updateFormData: (data: Partial<VisitFormData>) => void;
  visitId: string | null;
}

export function TrainingSupportStep({ formData, updateFormData }: TrainingSupportStepProps) {
  const [trainingEnabled, setTrainingEnabled] = useState(formData.training_topics.length > 0);
  const [materialsEnabled, setMaterialsEnabled] = useState(formData.support_materials_provided);
  const [selectedTopics, setSelectedTopics] = useState<string[]>(formData.training_topics);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>(formData.support_materials);
  const [customTopic, setCustomTopic] = useState("");
  const [customMaterial, setCustomMaterial] = useState("");

  const form = useForm({
    defaultValues: {
      training_topics: formData.training_topics,
      custom_training_topic: formData.custom_training_topic || "",
      support_materials_provided: formData.support_materials_provided,
      support_materials: formData.support_materials,
    },
  });

  const handleTrainingToggle = (enabled: boolean) => {
    setTrainingEnabled(enabled);
    if (!enabled) {
      setSelectedTopics([]);
      updateFormData({ training_topics: [], custom_training_topic: "" });
    }
  };

  const handleMaterialsToggle = (enabled: boolean) => {
    setMaterialsEnabled(enabled);
    updateFormData({ support_materials_provided: enabled });
    if (!enabled) {
      setSelectedMaterials([]);
      updateFormData({ support_materials: [] });
    }
  };

  const handleTopicToggle = (topic: string) => {
    const newTopics = selectedTopics.includes(topic)
      ? selectedTopics.filter(t => t !== topic)
      : [...selectedTopics, topic];
    
    setSelectedTopics(newTopics);
    updateFormData({ training_topics: newTopics });
  };

  const handleMaterialToggle = (material: string) => {
    const newMaterials = selectedMaterials.includes(material)
      ? selectedMaterials.filter(m => m !== material)
      : [...selectedMaterials, material];
    
    setSelectedMaterials(newMaterials);
    updateFormData({ support_materials: newMaterials });
  };

  const addCustomTopic = () => {
    const trimmed = customTopic.trim();
    if (trimmed && !selectedTopics.includes(trimmed)) {
      const newTopics = [...selectedTopics, trimmed];
      setSelectedTopics(newTopics);
      updateFormData({ training_topics: newTopics, custom_training_topic: trimmed });
      setCustomTopic("");
    }
  };

  const addCustomMaterial = () => {
    const trimmed = customMaterial.trim();
    if (trimmed && !selectedMaterials.includes(trimmed)) {
      const newMaterials = [...selectedMaterials, trimmed];
      setSelectedMaterials(newMaterials);
      updateFormData({ support_materials: newMaterials });
      setCustomMaterial("");
    }
  };

  const handleCustomTopicKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomTopic();
    }
  };

  const handleCustomMaterialKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomMaterial();
    }
  };

  return (
    <div className="space-y-5">
      {/* Training & Education Card */}
      <Card className={`rounded-2xl border shadow-sm p-5 md:p-6 ${
        trainingEnabled 
          ? 'bg-[#E8F0FE] border-[#C7DBFF]' 
          : 'bg-white border-gray-200'
      }`}>
        <CardHeader className="p-0 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-3 text-xl font-semibold text-[#334155] font-inter">
              <GraduationCap className="h-5 w-5 text-[#3B82F6]" />
              <span>Training & Education</span>
            </CardTitle>
            <Switch
              checked={trainingEnabled}
              onCheckedChange={handleTrainingToggle}
              aria-label="Enable Training & Education"
              className="data-[state=checked]:bg-[#10B981]"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-4">
            <div>
              <div className="text-sm font-semibold text-gray-800 font-inter">Training Provided During Visit</div>
              <div className="text-sm text-gray-500 font-inter">Did you provide any training or education during this visit?</div>
            </div>

            {trainingEnabled && (
              <div className="rounded-xl border border-[#C7DBFF] bg-white p-4 md:p-5 space-y-3">
                <div className="text-sm font-semibold text-gray-800 font-inter">Training Topics Covered</div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {trainingTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => handleTopicToggle(topic)}
                      aria-pressed={selectedTopics.includes(topic)}
                      className={`inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm font-inter transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 ${
                        selectedTopics.includes(topic)
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Add custom training topic..."
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    onKeyPress={handleCustomTopicKeyPress}
                    className="flex-1 h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:border-emerald-500 focus:ring-emerald-500 font-inter"
                  />
                  <Button
                    type="button"
                    onClick={addCustomTopic}
                    disabled={!customTopic.trim()}
                    className="h-10 w-10 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 p-0"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Support Materials Card */}
      <Card className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-6">
        <CardHeader className="p-0 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-3 text-xl font-semibold text-[#1F2937] font-inter">
              <Boxes className="h-5 w-5 text-[#7C3AED]" />
              <span>Support Materials</span>
            </CardTitle>
            <Switch
              checked={materialsEnabled}
              onCheckedChange={handleMaterialsToggle}
              aria-label="Enable Support Materials"
              className="data-[state=checked]:bg-[#10B981]"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-4">
            <div>
              <div className="text-sm font-semibold text-gray-800 font-inter">Support Materials Provided?</div>
              <div className="text-sm text-gray-500 font-inter">Did you leave any brochures, charts, or other materials?</div>
            </div>

            {materialsEnabled && (
              <div className="rounded-xl border border-gray-200 bg-white p-4 md:p-5 space-y-3">
                <div className="text-sm font-semibold text-gray-800 font-inter">Materials Provided</div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {supportMaterials.map((material) => (
                    <button
                      key={material}
                      type="button"
                      onClick={() => handleMaterialToggle(material)}
                      aria-pressed={selectedMaterials.includes(material)}
                      className={`inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm font-inter transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 ${
                        selectedMaterials.includes(material)
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {material}
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Add custom material..."
                    value={customMaterial}
                    onChange={(e) => setCustomMaterial(e.target.value)}
                    onKeyPress={handleCustomMaterialKeyPress}
                    className="flex-1 h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:border-emerald-500 focus:ring-emerald-500 font-inter"
                  />
                  <Button
                    type="button"
                    onClick={addCustomMaterial}
                    disabled={!customMaterial.trim()}
                    className="h-10 w-10 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 p-0"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
