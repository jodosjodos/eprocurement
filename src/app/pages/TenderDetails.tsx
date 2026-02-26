import { useParams, Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ArrowLeft, Download, FileText, Users, Calendar, MessageSquare, Eye } from 'lucide-react';

interface TenderDetailsProps {
  user: any;
}

export function TenderDetails({ user }: TenderDetailsProps) {
  const { id } = useParams();

  const tender = {
    id: 'TNT-2026-0008',
    prNumber: 'PR-2026-0021',
    title: 'Community Training Materials',
    description: 'Supply and delivery of training materials including notebooks, pens, flipcharts, and educational posters for community workshops across 5 districts.',
    method: 'Open Tender',
    category: 'Goods',
    estimatedValue: 12500,
    publicationDate: '2026-02-10',
    clarificationDeadline: '2026-02-20',
    submissionDeadline: '2026-02-28 17:00',
    openingDate: '2026-02-28 17:30',
    status: 'open',
    evaluationMethod: 'Weighted Criteria',
    bidBondRequired: false,
  };

  const bids = [
    { id: 'BID-001', vendor: 'Rwanda Education Supplies Ltd', submittedDate: '2026-02-25 14:30', amount: 11800, status: 'submitted' },
    { id: 'BID-002', vendor: 'East Africa Stationary Co', submittedDate: '2026-02-24 10:15', amount: 12200, status: 'submitted' },
    { id: 'BID-003', vendor: 'Kigali Print & Supply', submittedDate: '2026-02-23 16:45', amount: 11500, status: 'submitted' },
    { id: 'BID-004', vendor: 'Unity Trading Ltd', submittedDate: '2026-02-26 09:20', amount: 13000, status: 'submitted' },
    { id: 'BID-005', vendor: 'Bright Future Supplies', submittedDate: '2026-02-27 11:00', amount: 11900, status: 'submitted' },
    { id: 'BID-006', vendor: 'Premier Office Solutions', submittedDate: '2026-02-27 15:30', amount: 12400, status: 'submitted' },
  ];

  const clarifications = [
    {
      date: '2026-02-15',
      vendor: 'Rwanda Education Supplies Ltd',
      question: 'Can we propose alternative brands for the notebooks if they meet the same quality specifications?',
      answer: 'Yes, alternative brands are acceptable provided they meet all technical specifications listed in the ToR.',
      answeredBy: 'Jean-Claude Mugabo',
    },
    {
      date: '2026-02-18',
      vendor: 'Anonymous Vendor',
      question: 'What is the delivery timeline for each district?',
      answer: 'Delivery must be completed within 30 days of contract signing. District-wise delivery schedule will be provided in the award letter.',
      answeredBy: 'Jean-Claude Mugabo',
    },
  ];

  const documents = [
    { name: 'Terms of Reference (ToR)', size: '245 KB', type: 'PDF' },
    { name: 'Bill of Quantities', size: '128 KB', type: 'Excel' },
    { name: 'Technical Specifications', size: '512 KB', type: 'PDF' },
  ];

  const criteria = [
    { name: 'Technical Capability', weight: 40 },
    { name: 'Financial Proposal', weight: 40 },
    { name: 'Experience & Past Performance', weight: 20 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Link to="/tenders">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tenders
          </Button>
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{tender.id}</h1>
              <Badge variant="default">Open for Bids</Badge>
            </div>
            <p className="text-xl text-gray-700 mb-2">{tender.title}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>PR: {tender.prNumber}</span>
              <span>•</span>
              <span>{tender.method}</span>
              <span>•</span>
              <span>Est. Value: ${tender.estimatedValue.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="bids">Bids ({bids.length})</TabsTrigger>
          <TabsTrigger value="clarifications">Clarifications ({clarifications.length})</TabsTrigger>
          <TabsTrigger value="documents">Documents ({documents.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Tender Description</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">{tender.description}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Category</p>
                    <p className="font-medium">{tender.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Evaluation Method</p>
                    <p className="font-medium">{tender.evaluationMethod}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Bid Bond Required</p>
                    <p className="font-medium">{tender.bidBondRequired ? 'Yes' : 'No'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Publication Date</p>
                    <p className="font-medium">{new Date(tender.publicationDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Important Dates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Clarification Deadline</p>
                    <p className="text-sm text-gray-600">{new Date(tender.clarificationDeadline).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Submission Deadline</p>
                    <p className="text-sm text-gray-600">{new Date(tender.submissionDeadline).toLocaleString()}</p>
                    <p className="text-xs text-orange-600 mt-1">3 days remaining</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Bid Opening</p>
                    <p className="text-sm text-gray-600">{new Date(tender.openingDate).toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Evaluation Criteria</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {criteria.map((criterion, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{criterion.name}</span>
                    <Badge variant="outline">{criterion.weight}%</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bids">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Submitted Bids</CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{bids.length} bids received</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {bids.map((bid) => (
                  <div key={bid.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">{bid.vendor}</div>
                      <div className="text-sm text-gray-600">
                        Submitted: {new Date(bid.submittedDate).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">${bid.amount.toLocaleString()}</div>
                        <Badge variant="secondary">{bid.status}</Badge>
                      </div>
                      <Button variant="ghost" size="sm" disabled>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              {tender.status === 'open' && (
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                  Bid details will be available after the opening date: {new Date(tender.openingDate).toLocaleString()}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clarifications">
          <Card>
            <CardHeader>
              <CardTitle>Questions & Clarifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {clarifications.map((item, index) => (
                  <div key={index} className="border-b pb-4 last:border-0">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{item.vendor}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-900 mb-1">Question:</p>
                      <p className="text-sm text-gray-700">{item.question}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-900 mb-1">Answer:</p>
                      <p className="text-sm text-gray-700 mb-2">{item.answer}</p>
                      <p className="text-xs text-gray-600">Answered by: {item.answeredBy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Tender Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">{doc.name}</p>
                        <p className="text-sm text-gray-600">{doc.type} • {doc.size}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
