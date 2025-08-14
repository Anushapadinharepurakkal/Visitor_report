import React from "react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Plus, Trash2, AlertTriangle, Eye, Globe, TrendingUp, DollarSign, Users, Store } from "lucide-react";
import type { VisitFormData } from "../CreateVisit";

interface ProductVisibilityStepProps {
  formData: VisitFormData;
  updateFormData: (data: Partial<VisitFormData>) => void;
  visitId: string | null;
}

export function ProductVisibilityStep({ formData, updateFormData }: ProductVisibilityStepProps) {
  const [visibilityScore, setVisibilityScore] = React.useState(50);
  const [competitorPresence, setCompetitorPresence] = React.useState("");
  const [cannaProducts, setCannaProducts] = React.useState<string[]>([]);
  const [organicPct, setOrganicPct] = React.useState(0);
  const [estimatedTotal, setEstimatedTotal] = React.useState(0);
  const [cannaLiquidsPct, setCannaLiquidsPct] = React.useState(0);
  const [liquidsTraend, setLiquidsTraend] = React.useState("");
  const [substratesTraend, setSubstratesTraend] = React.useState("");
  const [liquidsTrendPct, setLiquidsTrendPct] = React.useState(0);
  const [substratesTrendPct, setSubstratesTrendPct] = React.useState(0);
  const [liquidBrands, setLiquidBrands] = React.useState([{ brand: "", percentage: 0 }]);
  const [substrateBrands, setSubstrateBrands] = React.useState([{ brand: "", percentage: 0 }]);
  const [germanDistributorPct, setGermanDistributorPct] = React.useState(0);
  const [germanDistributors, setGermanDistributors] = React.useState([{ name: "", percentage: 0 }]);
  const [totalEmployees, setTotalEmployees] = React.useState(0);
  const [employeeSizes, setEmployeeSizes] = React.useState({
    s: 0,
    m: 0,
    l: 0,
    xl: 0,
    xxl: 0,
    other: 0
  });
  const [presentationRatings, setPresentationRatings] = React.useState({
    overall: 0,
    instore: 0,
    branding: 0,
    canna: 0
  });

  const mineralPct = 100 - organicPct;
  const cannaSubstratesPct = 100 - cannaLiquidsPct;
  const europeanDistributorPct = 100 - germanDistributorPct;
  const liquidBrandsTotal = liquidBrands.reduce((sum, brand) => sum + (brand.percentage || 0), 0);
  const substrateBrandsTotal = substrateBrands.reduce((sum, brand) => sum + (brand.percentage || 0), 0);
  const liquidOthers = Math.max(0, 100 - liquidBrandsTotal);
  const substrateOthers = Math.max(0, 100 - substrateBrandsTotal);
  const germanDistributorsTotal = germanDistributors.reduce((sum, dist) => sum + (dist.percentage || 0), 0);
  const germanOthers = Math.max(0, 100 - germanDistributorsTotal);
  const employeesAssigned = Object.values(employeeSizes).reduce((sum, val) => sum + val, 0);
  const remainingEmployees = Math.max(0, totalEmployees - employeesAssigned);

  const addLiquidBrand = () => {
    setLiquidBrands([...liquidBrands, { brand: "", percentage: 0 }]);
  };

  const removeLiquidBrand = (index: number) => {
    if (liquidBrands.length > 1) {
      setLiquidBrands(liquidBrands.filter((_, i) => i !== index));
    }
  };

  const updateLiquidBrand = (index: number, field: "brand" | "percentage", value: string | number) => {
    const newBrands = [...liquidBrands];
    newBrands[index] = { ...newBrands[index], [field]: value };
    setLiquidBrands(newBrands);
  };

  const addSubstrateBrand = () => {
    setSubstrateBrands([...substrateBrands, { brand: "", percentage: 0 }]);
  };

  const removeSubstrateBrand = (index: number) => {
    if (substrateBrands.length > 1) {
      setSubstrateBrands(substrateBrands.filter((_, i) => i !== index));
    }
  };

  const updateSubstrateBrand = (index: number, field: "brand" | "percentage", value: string | number) => {
    const newBrands = [...substrateBrands];
    newBrands[index] = { ...newBrands[index], [field]: value };
    setSubstrateBrands(newBrands);
  };

  const addGermanDistributor = () => {
    setGermanDistributors([...germanDistributors, { name: "", percentage: 0 }]);
  };

  const removeGermanDistributor = (index: number) => {
    if (germanDistributors.length > 1) {
      setGermanDistributors(germanDistributors.filter((_, i) => i !== index));
    }
  };

  const updateGermanDistributor = (index: number, field: "name" | "percentage", value: string | number) => {
    const newDistributors = [...germanDistributors];
    newDistributors[index] = { ...newDistributors[index], [field]: value };
    setGermanDistributors(newDistributors);
  };

  const updateEmployeeSize = (size: string, value: number) => {
    setEmployeeSizes(prev => ({ ...prev, [size]: value }));
  };

  const renderStarRating = (rating: number, onRatingChange: (rating: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            className={`w-5 h-5 text-lg ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Product Visibility Assessment */}
      <Card className="rounded-lg bg-[#E6F4EA] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
            <Eye className="h-4 w-4" />
            <span>Product Visibility Assessment</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium text-gray-700 font-inter">
                  Overall Product Visibility Score (0-100) <span className="text-red-500">*</span>
                </Label>
                <span className="text-xl font-bold text-[#0B7D3E]">{visibilityScore}</span>
              </div>
              <div className="relative">
                <Slider
                  value={[visibilityScore]}
                  onValueChange={(value) => setVisibilityScore(value[0])}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Poor visibility</span>
                  <span>Excellent visibility</span>
                </div>
              </div>
            </div>
            
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter">
                Competitor Presence <span className="text-red-500">*</span>
              </Label>
              <Select value={competitorPresence} onValueChange={setCompetitorPresence}>
                <SelectTrigger className="mt-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter bg-red-50 text-sm">
                  <SelectValue placeholder="Select competitor presence level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Competitors</SelectItem>
                  <SelectItem value="low">Low Presence</SelectItem>
                  <SelectItem value="medium">Medium Presence</SelectItem>
                  <SelectItem value="high">High Presence</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CANNA Products Discussed */}
      <Card className="rounded-lg bg-white border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
            <Globe className="h-4 w-4" />
            <span>CANNA Products Discussed</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Select>
                <SelectTrigger className="flex-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm">
                  <SelectValue placeholder="Select CANNA product" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="terra">CANNA Terra</SelectItem>
                  <SelectItem value="coco">CANNA Coco</SelectItem>
                  <SelectItem value="hydro">CANNA Hydro</SelectItem>
                  <SelectItem value="bio">CANNA Bio</SelectItem>
                </SelectContent>
              </Select>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter text-sm"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="text-sm text-gray-500 font-inter">
              No products selected yet. Choose products from the dropdown above.
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sales Liquids and Purchase Value */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Liquids */}
        <Card className="rounded-lg bg-[#F0F8FF] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
              <TrendingUp className="h-4 w-4" />
              <span>Sales Liquids</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">
                  Organic <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={organicPct || ""}
                    onChange={(e) => setOrganicPct(parseFloat(e.target.value) || 0)}
                    className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">
                  Mineral (Auto-calculated)
                </Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Input
                    value={mineralPct.toFixed(0)}
                    disabled
                    className="bg-gray-100 text-gray-600 rounded-lg font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Purchase Value */}
        <Card className="rounded-lg bg-[#E6F4EA] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
              <DollarSign className="h-4 w-4" />
              <span>Purchase Value</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">
                  Estimated Total (K€) <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm text-gray-600">€</span>
                  <Input
                    type="number"
                    min="0"
                    step="0.1"
                    value={estimatedTotal || ""}
                    onChange={(e) => setEstimatedTotal(parseFloat(e.target.value) || 0)}
                    className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">K€</span>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">
                  CANNA Liquids <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={cannaLiquidsPct || ""}
                    onChange={(e) => setCannaLiquidsPct(parseFloat(e.target.value) || 0)}
                    className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">
                  CANNA Substrates
                </Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Input
                    value={cannaSubstratesPct.toFixed(0)}
                    disabled
                    className="bg-gray-100 text-gray-600 rounded-lg font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales Trends */}
      <Card className="rounded-lg bg-[#F3E8FF] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
            <TrendingUp className="h-4 w-4" />
            <span>Sales Trends</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter">Liquids Trend</Label>
              <div className="flex items-center space-x-2 mt-1">
                <Select value={liquidsTraend} onValueChange={setLiquidsTraend}>
                  <SelectTrigger className="flex-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm">
                    <SelectValue placeholder="Select trend" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="up">Up</SelectItem>
                    <SelectItem value="stable">Stable</SelectItem>
                    <SelectItem value="down">Down</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={liquidsTrendPct || ""}
                  onChange={(e) => setLiquidsTrendPct(parseFloat(e.target.value) || 0)}
                  className="w-16 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                />
                <span className="text-sm text-gray-600">%</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter">Substrates Trend</Label>
              <div className="flex items-center space-x-2 mt-1">
                <Select value={substratesTraend} onValueChange={setSubstratesTraend}>
                  <SelectTrigger className="flex-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm">
                    <SelectValue placeholder="Select trend" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="up">Up</SelectItem>
                    <SelectItem value="stable">Stable</SelectItem>
                    <SelectItem value="down">Down</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={substratesTrendPct || ""}
                  onChange={(e) => setSubstratesTrendPct(parseFloat(e.target.value) || 0)}
                  className="w-16 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                />
                <span className="text-sm text-gray-600">%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Brands */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Liquid Brands */}
        <Card className="rounded-lg bg-[#FFF8DC] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] text-base font-semibold font-inter">Top Liquid Brands % Sales</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              {liquidBrands.map((brand, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder="Brand name"
                    value={brand.brand}
                    onChange={(e) => updateLiquidBrand(index, "brand", e.target.value)}
                    className="flex-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    placeholder="%"
                    value={brand.percentage || ""}
                    onChange={(e) => updateLiquidBrand(index, "percentage", parseFloat(e.target.value) || 0)}
                    className="w-16 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                  {liquidBrands.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeLiquidBrand(index)}
                      className="border-gray-300 text-gray-600 hover:bg-gray-50 text-sm"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
              
              <div className="bg-yellow-100 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Others</span>
                  <div className="flex items-center space-x-2">
                    <Input
                      value={liquidOthers.toFixed(0)}
                      disabled
                      className="w-16 bg-gray-100 text-gray-600 rounded-lg font-inter text-sm"
                    />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                </div>
              </div>
              
              <Button
                type="button"
                variant="outline"
                onClick={addLiquidBrand}
                className="w-full border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter text-sm"
              >
                <Plus className="h-3 w-3 mr-2" />
                Add Liquid Brand
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Top Substrate Brands */}
        <Card className="rounded-lg bg-[#FFE4E6] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] text-base font-semibold font-inter">Top Substrate Brands by % Sales</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              {substrateBrands.map((brand, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder="Brand name"
                    value={brand.brand}
                    onChange={(e) => updateSubstrateBrand(index, "brand", e.target.value)}
                    className="flex-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    placeholder="%"
                    value={brand.percentage || ""}
                    onChange={(e) => updateSubstrateBrand(index, "percentage", parseFloat(e.target.value) || 0)}
                    className="w-16 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                  {substrateBrands.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeSubstrateBrand(index)}
                      className="border-gray-300 text-gray-600 hover:bg-gray-50 text-sm"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
              
              <div className="bg-orange-100 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Others</span>
                  <div className="flex items-center space-x-2">
                    <Input
                      value={substrateOthers.toFixed(0)}
                      disabled
                      className="w-16 bg-gray-100 text-gray-600 rounded-lg font-inter text-sm"
                    />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                </div>
              </div>
              
              <Button
                type="button"
                variant="outline"
                onClick={addSubstrateBrand}
                className="w-full border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter text-sm"
              >
                <Plus className="h-3 w-3 mr-2" />
                Add Substrate Brand
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Purchase by Distributor */}
      <Card className="rounded-lg bg-[#E0F7F7] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
            <Globe className="h-4 w-4" />
            <span>Purchase by Distributor</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">Purchases from German Distributors</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={germanDistributorPct || ""}
                    onChange={(e) => setGermanDistributorPct(parseFloat(e.target.value) || 0)}
                    className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 font-inter">Purchases from European Distributors</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Input
                    value={europeanDistributorPct.toFixed(0)}
                    disabled
                    className="bg-gray-100 text-gray-600 rounded-lg font-inter text-sm"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter mb-3 block">German Distributors:</Label>
              <div className="bg-blue-50 p-4 rounded-lg space-y-4">
                {germanDistributors.map((distributor, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Input
                      placeholder="Distributor name"
                      value={distributor.name}
                      onChange={(e) => updateGermanDistributor(index, "name", e.target.value)}
                      className="flex-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                    />
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      placeholder="%"
                      value={distributor.percentage || ""}
                      onChange={(e) => updateGermanDistributor(index, "percentage", parseFloat(e.target.value) || 0)}
                      className="w-16 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                    />
                    <span className="text-sm text-gray-600">%</span>
                    {germanDistributors.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeGermanDistributor(index)}
                        className="border-gray-300 text-gray-600 hover:bg-gray-50 text-sm"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                ))}
                
                <div className="flex items-center justify-between bg-blue-100 p-3 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Others</span>
                  <div className="flex items-center space-x-2">
                    <Input
                      value={germanOthers.toFixed(0)}
                      disabled
                      className="w-16 bg-gray-100 text-gray-600 rounded-lg font-inter text-sm"
                    />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                </div>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={addGermanDistributor}
                  className="border-[#0B7D3E] text-[#0B7D3E] hover:bg-[#E6F4EA] font-inter text-sm"
                >
                  <Plus className="h-3 w-3 mr-2" />
                  Add German Distributor
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Sizing Breakdown */}
      <Card className="rounded-lg bg-[#E0F7F7] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
            <Users className="h-4 w-4" />
            <span>Employee Sizing Breakdown</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter">Total Employees</Label>
              <Input
                type="number"
                min="0"
                value={totalEmployees || ""}
                onChange={(e) => setTotalEmployees(parseInt(e.target.value) || 0)}
                className="mt-1 w-32 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
              />
            </div>
            
            <div className="grid grid-cols-6 gap-4">
              {Object.entries({
                S: 's',
                M: 'm',
                L: 'l',
                XL: 'xl',
                XXL: 'xxl',
                OTHER: 'other'
              }).map(([label, key]) => (
                <div key={key}>
                  <Label className="text-sm font-medium text-gray-700 font-inter">{label}</Label>
                  <Input
                    type="number"
                    min="0"
                    value={employeeSizes[key as keyof typeof employeeSizes] || ""}
                    onChange={(e) => updateEmployeeSize(key, parseInt(e.target.value) || 0)}
                    className="mt-1 rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter text-sm"
                  />
                </div>
              ))}
            </div>
            
            <div className="bg-teal-100 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Remaining (Unassigned)</span>
                <span className="text-xl font-bold text-[#0B7D3E]">{remainingEmployees}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shop Presentation Matrix */}
      <Card className="rounded-lg bg-[#FFE4E6] border border-gray-200 shadow-sm">
        <CardHeader className="p-4">
          <CardTitle className="flex items-center space-x-2 text-[#0B7D3E] text-base font-semibold font-inter">
            <Store className="h-4 w-4" />
            <span>Shop Presentation Matrix</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter mb-2 block">Overall Presentation</Label>
              {renderStarRating(presentationRatings.overall, (rating) => 
                setPresentationRatings(prev => ({ ...prev, overall: rating }))
              )}
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter mb-2 block">Instore</Label>
              {renderStarRating(presentationRatings.instore, (rating) => 
                setPresentationRatings(prev => ({ ...prev, instore: rating }))
              )}
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter mb-2 block">Branding</Label>
              {renderStarRating(presentationRatings.branding, (rating) => 
                setPresentationRatings(prev => ({ ...prev, branding: rating }))
              )}
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700 font-inter mb-2 block">CANNA</Label>
              {renderStarRating(presentationRatings.canna, (rating) => 
                setPresentationRatings(prev => ({ ...prev, canna: rating }))
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
