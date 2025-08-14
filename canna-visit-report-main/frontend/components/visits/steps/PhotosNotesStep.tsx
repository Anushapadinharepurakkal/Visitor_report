import React, { useRef } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { Camera, Upload, X, Image, FileImage } from "lucide-react";
import type { VisitFormData } from "../CreateVisit";

interface PhotosNotesStepProps {
  formData: VisitFormData;
  updateFormData: (data: Partial<VisitFormData>) => void;
  visitId: string | null;
}

export function PhotosNotesStep({ formData, updateFormData }: PhotosNotesStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const form = useForm({
    defaultValues: {
      notes: formData.notes || "",
    },
  });

  const handleFieldChange = (field: string, value: any) => {
    form.setValue(field as any, value);
    updateFormData({ [field]: value });
  };

  const validateFile = (file: File): string | null => {
    // Check file type
    if (!file.type.startsWith('image/')) {
      return "Only image files are allowed";
    }

    // Check file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      return "File size must be less than 10MB";
    }

    return null;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const validFiles: File[] = [];
    const errors: string[] = [];

    files.forEach(file => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    });

    if (errors.length > 0) {
      alert(`Some files were not added:\n${errors.join('\n')}`);
    }

    if (validFiles.length > 0) {
      const newPhotos = [...formData.photos, ...validFiles];
      updateFormData({ photos: newPhotos });
    }

    // Reset input
    if (event.target) {
      event.target.value = '';
    }
  };

  const handleCameraCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const validFiles: File[] = [];

    files.forEach(file => {
      const error = validateFile(file);
      if (!error) {
        validFiles.push(file);
      }
    });

    if (validFiles.length > 0) {
      const newPhotos = [...formData.photos, ...validFiles];
      updateFormData({ photos: newPhotos });
    }

    // Reset input
    if (event.target) {
      event.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = formData.photos.filter((_, i) => i !== index);
    updateFormData({ photos: newPhotos });
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    const validFiles: File[] = [];
    const errors: string[] = [];

    imageFiles.forEach(file => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    });

    if (errors.length > 0) {
      alert(`Some files were not added:\n${errors.join('\n')}`);
    }
    
    if (validFiles.length > 0) {
      const newPhotos = [...formData.photos, ...validFiles];
      updateFormData({ photos: newPhotos });
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Form {...form}>
        {/* Photo Upload */}
        <Card className="rounded-lg bg-[#FFE4E6] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] font-semibold font-inter">
              <FileImage className="h-5 w-5" />
              <span>Photos *</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              {/* Upload Area */}
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Image className="h-12 w-12 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900 font-inter">Upload Photos</p>
                    <p className="text-sm text-gray-600 font-inter">
                      Drag and drop photos here, or click to select files
                    </p>
                  </div>
                  <div className="flex justify-center space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current?.click();
                      }}
                      className="border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Files
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        cameraInputRef.current?.click();
                      }}
                      className="border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter"
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Take Photo
                    </Button>
                  </div>
                </div>
              </div>

              {/* Hidden File Inputs */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileUpload}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleCameraCapture}
              />

              {/* Validation Message */}
              {formData.photos.length === 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="text-sm text-red-800 font-inter">
                    <strong>Required:</strong> At least one photo is required before final submission.
                  </div>
                </div>
              )}

              <div className="text-xs text-gray-500 font-inter">
                <p>• Supported formats: JPG, PNG, GIF, WebP</p>
                <p>• Maximum file size: 10MB per photo</p>
                <p>• You can upload multiple photos at once</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notes Section */}
        <Card className="rounded-lg bg-[#F0F8FF] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Visit Notes</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-inter">Additional Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Enter any additional observations, comments, or important details about this visit..."
                      rows={6}
                      onChange={(e) => handleFieldChange("notes", e.target.value)}
                      className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter"
                    />
                  </FormControl>
                  <div className="text-xs text-gray-500 font-inter">
                    Include any observations about store layout, customer interactions, staff feedback, or other relevant details.
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Photo Preview Grid */}
        {formData.photos.length > 0 && (
          <Card className="lg:col-span-2 rounded-lg bg-white border border-gray-200 shadow-sm">
            <CardHeader className="p-4">
              <CardTitle className="text-[#0B7D3E] font-semibold font-inter">
                Uploaded Photos ({formData.photos.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {formData.photos.map((photo, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                      onClick={() => removePhoto(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white text-xs p-2 rounded-b-lg">
                      <div className="truncate font-inter">{photo.name}</div>
                      <div className="text-gray-300 font-inter">{formatFileSize(photo.size)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        <Card className="lg:col-span-2 bg-[#E6F4EA] border border-gray-200 rounded-lg shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Media Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-2 text-sm font-inter">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Photos Uploaded:</span>
                <span className="text-gray-900">{formData.photos.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Total Size:</span>
                <span className="text-gray-900">
                  {formatFileSize(formData.photos.reduce((sum, photo) => sum + photo.size, 0))}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Notes Added:</span>
                <span className="text-gray-900">
                  {formData.notes && formData.notes.trim() ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Form>
    </div>
  );
}
