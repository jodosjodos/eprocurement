import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';
import { ArrowLeft, Upload, Plus, X } from 'lucide-react';
import { Link } from 'react-router';

interface CreateRequisitionProps {
  user: any;
}

export function CreateRequisition({ user }: CreateRequisitionProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    justification: '',
    costCentre: '',
    estimatedValue: '',
    quantity: '',
    unit: '',
    requiredDate: '',
    category: '',
  });

  const [attachments, setAttachments] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title || !formData.description || !formData.costCentre || !formData.estimatedValue) {
      toast.error('Please fill in all required fields');
      return;
    }

    const prNumber = `PR-2026-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;
    
    toast.success(`Purchase Requisition ${prNumber} created successfully`, {
      description: 'Your requisition has been submitted for approval',
    });
    
    setTimeout(() => {
      navigate('/requisitions');
    }, 1500);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addAttachment = () => {
    setAttachments([...attachments, `Document_${attachments.length + 1}.pdf`]);
    toast.success('Document attached');
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const estimatedMethod = () => {
    const value = parseFloat(formData.estimatedValue);
    if (!value) return null;
    if (value < 1000) return 'Direct Purchase';
    if (value < 10000) return 'Request for Quotation (RFQ)';
    return 'Open Tender';
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <Link to="/requisitions">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Requisitions
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create Purchase Requisition</h1>
        <p className="text-gray-600 mt-1">Submit a new request for goods, services, or works</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Provide details about what you need to procure</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., Office Furniture for Training Centre"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Provide a detailed description of the goods, services, or works required"
                rows={4}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="justification">
                Justification <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="justification"
                placeholder="Explain why this procurement is necessary and how it supports program objectives"
                rows={3}
                value={formData.justification}
                onChange={(e) => handleChange('justification', e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">
                  Category <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="goods">Goods</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                    <SelectItem value="works">Works</SelectItem>
                    <SelectItem value="consultancy">Consultancy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requiredDate">
                  Required Delivery Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="requiredDate"
                  type="date"
                  value={formData.requiredDate}
                  onChange={(e) => handleChange('requiredDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quantities and Budget */}
        <Card>
          <CardHeader>
            <CardTitle>Quantities and Budget</CardTitle>
            <CardDescription>Specify quantities and estimated costs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="e.g., 10"
                  value={formData.quantity}
                  onChange={(e) => handleChange('quantity', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="unit">Unit</Label>
                <Input
                  id="unit"
                  placeholder="e.g., pieces, hours"
                  value={formData.unit}
                  onChange={(e) => handleChange('unit', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedValue">
                  Estimated Value (USD) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="estimatedValue"
                  type="number"
                  placeholder="0.00"
                  value={formData.estimatedValue}
                  onChange={(e) => handleChange('estimatedValue', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="costCentre">
                Cost Centre / Project Code <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.costCentre} onValueChange={(value) => handleChange('costCentre', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select cost centre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ADM-001">ADM-001 - Administration</SelectItem>
                  <SelectItem value="PROG-023">PROG-023 - Education Program</SelectItem>
                  <SelectItem value="PROG-045">PROG-045 - Health & Nutrition</SelectItem>
                  <SelectItem value="PROG-067">PROG-067 - Livelihoods</SelectItem>
                  <SelectItem value="PROG-089">PROG-089 - Child Protection</SelectItem>
                  <SelectItem value="LOG-012">LOG-012 - Logistics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.estimatedValue && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-900 mb-1">Procurement Method</p>
                <p className="text-sm text-blue-700">
                  Based on the estimated value, this requisition will follow the{' '}
                  <span className="font-semibold">{estimatedMethod()}</span> procedure.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Attachments */}
        <Card>
          <CardHeader>
            <CardTitle>Supporting Documents</CardTitle>
            <CardDescription>Upload relevant documents (specifications, quotes, etc.)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">{file}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAttachment(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            <Button type="button" variant="outline" onClick={addAttachment}>
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Link to="/requisitions">
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Link>
          <div className="flex gap-3">
            <Button type="button" variant="outline">
              Save as Draft
            </Button>
            <Button type="submit">
              Submit Requisition
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
