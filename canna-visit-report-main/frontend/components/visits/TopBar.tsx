import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

interface TopBarProps {
  title: string;
  subtitle: string;
  showPdfButton?: boolean;
  onPdfDownload?: () => void;
}

export function TopBar({ title, subtitle, showPdfButton = true, onPdfDownload }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <button 
          onClick={() => navigate("/visits")}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0B7D3E] focus:ring-offset-1 shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="ml-3">
          <h1 className="text-[28px] font-semibold text-gray-900 leading-tight font-inter">
            {title}
          </h1>
          <p className="text-sm text-gray-600 font-inter">
            {subtitle}
          </p>
        </div>
      </div>
      {showPdfButton && (
        <button 
          onClick={onPdfDownload}
          className="inline-flex items-center gap-2 rounded-lg border border-[#0B7D3E] bg-white px-3.5 py-2 text-[#0B7D3E] hover:bg-[#E6F4EA] focus:outline-none focus:ring-2 focus:ring-[#0B7D3E] focus:ring-offset-1 shadow-sm font-inter"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </button>
      )}
    </div>
  );
}
