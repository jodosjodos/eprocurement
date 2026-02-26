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
import { ArrowLeft, Upload, Plus, X, Calendar } from 'lucide-react';
import { Link } from 'react-router';

interface CreateTenderProps {
  user: any;
}

export function CreateTender({ user }: CreateTenderProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    prNumber: '',
    title: '',
    description: '',
    method: '',
    category: '',
    publicationDate: new Date().toISOString().split('T')[0],
    clarificationDeadline: '',
    submissionDeadline: '',
    openingDate: '',
    evaluationMethod: '',
    bidBondRequired: 'no',
    bidBondAmount: '',
  });

  const [documents, setDocuments] = useState<string[]>([]);
  const [criteria, setCriteria] = useState([
    { name: 'Technical Capability', weight: 40 },
    { name: 'Financial Proposal', weight: 40 },
    { name: 'Experience', weight: 20 },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.method || !formData.submissionDeadline) {
      toast.error('Please fill in all required fields');
      return;
    }

    const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
    if (totalWeight !== 100) {
      toast.error('Evaluation criteria weights must total 100%');
      return;
    }

    const tenderNumber = `TNT-2026-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;
    
    toast.success(`Tender ${tenderNumber} created and published successfully`, {
      description: 'Vendors have been notified and can now submit bids',
    });
    
    setTimeout(() => {
      navigate('/tenders');
    }, 1500);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addDocument = () => {
    setDocuments([...documents, `Document_${documents.length + 1}.pdf`]);
    toast.success('Document attached');
  };

  const removeDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const updateCriteria = (index: number, field: 'name' | 'weight', value: string | number) => {
    const updated = [...criteria];
    updated[index] = { ...updated[index], [field]: value };
    setCriteria(updated);
  };

  const addCriterion = () => {
    setCriteria([...criteria, { name: '', weight: 0 }]);
  };

  const removeCriterion = (index: number) => {
    setCriteria(criteria.filter((_, i) => i !== index));
  };

  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <Link to="/tenders">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tenders
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create Tender Notice</h1>
        <p className="text-gray-600 mt-1">Publish a new tender for vendor bidding</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Tender Information</CardTitle>
            <CardDescription>Basic details about this tender</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prNumber">
                Purchase Requisition <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.prNumber} onValueChange={(value) => handleChange('prNumber', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select approved PR" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PR-2026-0021">PR-2026-0021 - Program Supplies ($12,500)</SelectItem>
                  <SelectItem value="PR-2026-0019">PR-2026-0019 - Solar Installation ($18,000)</SelectItem>
                  <SelectItem value="PR-2026-0017">PR-2026-0017 - Medical Supplies ($15,000)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">
                Tender Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., Supply and Delivery of Community Training Materials"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                Scope of Work / Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Provide detailed description of the tender scope, requirements, and deliverables"
                rows={5}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="method">
                  Procurement Method <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.method} onValueChange={(value) => handleChange('method', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rfq">Request for Quotation (RFQ)</SelectItem>
                    <SelectItem value="open_tender">Open Tender</SelectItem>
                    <SelectItem value="single_source">Single Source</SelectItem>
                    <SelectItem value="framework">Framework Contract</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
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
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Tender Timeline</CardTitle>
            <CardDescription>Set important dates for this tender</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="publicationDate">Publication Date</Label>
                <Input
                  id="publicationDate"
                  type="date"
                  value={formData.publicationDate}
                  onChange={(e) => handleChange('publicationDate', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="clarificationDeadline">Clarification Deadline</Label>
                <Input
                  id="clarificationDeadline"
                  type="date"
                  value={formData.clarificationDeadline}
                  onChange={(e) => handleChange('clarificationDeadline', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="submissionDeadline">
                  Bid Submission Deadline <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="submissionDeadline"
                  type="datetime-local"
                  value={formData.submissionDeadline}
                  onChange={(e) => handleChange('submissionDeadline', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="openingDate">
                  Bid Opening Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="openingDate"
                  type="datetime-local"
                  value={formData.openingDate}
                  onChange={(e) => handleChange('openingDate', e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Evaluation Criteria */}
        <Card>
          <CardHeader>
            <CardTitle>Evaluation Criteria</CardTitle>
            <CardDescription>Define how bids will be evaluated (weights must total 100%)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="evaluationMethod">Evaluation Method</Label>
              <Select value={formData.evaluationMethod} onValueChange={(value) => handleChange('evaluationMethod', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lowest_price">Lowest Price</SelectItem>
                  <SelectItem value="weighted_criteria">Weighted Criteria</SelectItem>
                  <SelectItem value="pass_fail_then_price">Pass/Fail then Price</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.evaluationMethod === 'weighted_criteria' && (
              <div className="space-y-3">
                {criteria.map((criterion, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Input
                      placeholder="Criterion name"
                      value={criterion.name}
                      onChange={(e) => updateCriteria(index, 'name', e.target.value)}
                      className="flex-1"
                    />
                    <div className="flex items-center gap-2 w-32">
                      <Input
                        type="number"
                        placeholder="0"
                        value={criterion.weight}
                        onChange={(e) => updateCriteria(index, 'weight', parseInt(e.target.value) || 0)}
                        className="w-20"
                      />
                      <span className="text-sm text-gray-500">%</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCriterion(index)}
                      disabled={criteria.length === 1}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t">
                  <Button type="button" variant="outline" size="sm" onClick={addCriterion}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Criterion
                  </Button>
                  <span className={`text-sm font-medium ${totalWeight === 100 ? 'text-green-600' : 'text-red-600'}`}>
                    Total: {totalWeight}%
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tender Documents */}
        <Card>
          <CardHeader>
            <CardTitle>Tender Documents</CardTitle>
            <CardDescription>Upload Terms of Reference, Bill of Quantities, or other documents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {documents.length > 0 && (
              <div className="space-y-2">
                {documents.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">{file}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDocument(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            <Button type="button" variant="outline" onClick={addDocument}>
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
          </CardContent>
        </Card>

        {/* Bid Bond */}
        <Card>
          <CardHeader>
            <CardTitle>Bid Bond Requirements</CardTitle>
            <CardDescription>Specify if a bid security is required</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bidBondRequired">Bid Bond Required?</Label>
              <Select value={formData.bidBondRequired} onValueChange={(value) => handleChange('bidBondRequired', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">No</SelectItem>
                  <SelectItem value="yes">Yes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.bidBondRequired === 'yes' && (
              <div className="space-y-2">
                <Label htmlFor="bidBondAmount">Bid Bond Amount (USD)</Label>
                <Input
                  id="bidBondAmount"
                  type="number"
                  placeholder="e.g., 500"
                  value={formData.bidBondAmount}
                  onChange={(e) => handleChange('bidBondAmount', e.target.value)}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Link to="/tenders">
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Link>
          <div className="flex gap-3">
            <Button type="button" variant="outline">
              Save as Draft
            </Button>
            <Button type="submit">
              Publish Tender
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
