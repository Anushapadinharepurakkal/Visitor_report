import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pen, RotateCcw, Check, Download } from "lucide-react";
import type { VisitFormData } from "../CreateVisit";

interface SignatureStepProps {
  formData: VisitFormData;
  updateFormData: (data: Partial<VisitFormData>) => void;
  visitId: string | null;
}

export function SignatureStep({ formData, updateFormData }: SignatureStepProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(!!formData.signature);
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match container
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Set drawing styles
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.imageSmoothingEnabled = true;

    // Load existing signature if available
    if (formData.signature) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = formData.signature;
    }
  }, [formData.signature]);

  const getEventPos = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in event) {
      if (event.touches.length === 0) return { x: 0, y: 0 };
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const pos = getEventPos(event);
    setLastPoint(pos);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    if (!isDrawing || !lastPoint) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getEventPos(event);
    
    // Draw smooth line from last point to current point
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    setLastPoint(pos);
  };

  const stopDrawing = (event?: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (event) {
      event.preventDefault();
    }
    if (!isDrawing) return;
    
    setIsDrawing(false);
    setLastPoint(null);
    saveSignature();
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check if canvas has any content
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const hasContent = imageData.data.some((channel, index) => {
      // Check alpha channel (every 4th value)
      return index % 4 === 3 && channel !== 0;
    });

    if (hasContent) {
      const dataURL = canvas.toDataURL('image/png');
      updateFormData({ signature: dataURL });
      setHasSignature(true);
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    updateFormData({ signature: undefined });
    setHasSignature(false);
  };

  const downloadSignature = () => {
    if (!formData.signature) return;

    const link = document.createElement('a');
    link.download = 'signature.png';
    link.href = formData.signature;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Signature Capture */}
      <Card className="rounded-lg bg-[#E6F4EA] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Digital Signature *</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-4">
            <div className="relative border-2 border-gray-300 rounded-lg bg-white">
              <canvas
                ref={canvasRef}
                className="w-full h-48 cursor-crosshair touch-none block"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                style={{ touchAction: 'none' }}
              />
              {!hasSignature && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-gray-400 text-center">
                    <Pen className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm font-inter">Sign here with your finger or stylus</p>
                    <p className="text-xs mt-1 font-inter">Draw your signature in the box above</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center">
              <div className="flex space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearSignature}
                  disabled={!hasSignature}
                  className="border-gray-300 text-gray-600 hover:bg-gray-50 font-inter"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Clear Signature
                </Button>
                
                {hasSignature && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={downloadSignature}
                    className="border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                )}
              </div>
              
              {hasSignature && (
                <div className="flex items-center text-green-600">
                  <Check className="h-4 w-4 mr-2" />
                  <span className="font-inter">Signature captured</span>
                </div>
              )}
            </div>

            {!hasSignature && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="text-sm text-red-800 font-inter">
                  <strong>Required:</strong> A digital signature is required to complete the visit report.
                </div>
              </div>
            )}

            <div className="text-xs text-gray-500 space-y-1 font-inter">
              <p>• Your signature will be saved as part of the visit report and included in the PDF export</p>
              <p>• Use your finger on touch devices or mouse on desktop</p>
              <p>• The signature will be stored securely and cannot be modified after submission</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Final Summary */}
      <Card className="rounded-lg bg-[#F0F8FF] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Visit Report Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3 text-sm font-inter">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-medium text-gray-700">Shop:</span>
                <p className="text-gray-900">{formData.shop_id ? "Selected" : "Not selected"}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Visit Date:</span>
                <p className="text-gray-900">{formData.visit_date.toLocaleDateString()}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Purpose:</span>
                <p className="text-gray-900">{formData.visit_purpose || "Not specified"}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Duration:</span>
                <p className="text-gray-900">{formData.duration_minutes} minutes</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Training Topics:</span>
                <p className="text-gray-900">{formData.training_topics.length} selected</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Photos:</span>
                <p className="text-gray-900">{formData.photos.length} uploaded</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Follow-up Required:</span>
                <p className="text-gray-900">{formData.follow_up_required ? "Yes" : "No"}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Signature:</span>
                <p className="text-gray-900">{hasSignature ? "Captured" : "Missing"}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-3 mt-4">
              <p className="text-gray-700 font-medium font-inter">
                Once submitted, this visit report will be locked and cannot be edited. 
                A PDF report will be generated and available for download.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
