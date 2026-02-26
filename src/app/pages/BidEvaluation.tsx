import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { CheckCircle2, Star, Award } from 'lucide-react';
import { toast } from 'sonner';

interface BidEvaluationProps {
  user: any;
}

export function BidEvaluation({ user }: BidEvaluationProps) {
  const [selectedTender, setSelectedTender] = useState('TNT-2026-0006');

  const tender = {
    id: 'TNT-2026-0006',
    title: 'Consulting Services - M&E',
    method: 'RFQ',
    status: 'evaluation',
    bidsCount: 3,
    openingDate: '2026-02-24',
  };

  const criteria = [
    { name: 'Technical Capability', weight: 40, maxScore: 100 },
    { name: 'Financial Proposal', weight: 40, maxScore: 100 },
    { name: 'Experience & Past Performance', weight: 20, maxScore: 100 },
  ];

  const bids = [
    {
      id: 'BID-001',
      vendor: 'Premier Consultancy Services',
      financialProposal: 8200,
      scores: { technical: 85, financial: 90, experience: 78 },
      totalScore: 85.4,
      rank: 2,
    },
    {
      id: 'BID-002',
      vendor: 'Excellence M&E Partners',
      financialProposal: 8500,
      scores: { technical: 92, financial: 85, experience: 88 },
      totalScore: 88.2,
      rank: 1,
    },
    {
      id: 'BID-003',
      vendor: 'Impact Evaluation Ltd',
      financialProposal: 7800,
      scores: { technical: 78, financial: 95, experience: 75 },
      totalScore: 83.6,
      rank: 3,
    },
  ];

  const [myScores, setMyScores] = useState<Record<string, Record<string, number>>>({});
  const [comments, setComments] = useState('');

  const handleScoreChange = (bidId: string, criterion: string, score: number) => {
    setMyScores(prev => ({
      ...prev,
      [bidId]: {
        ...(prev[bidId] || {}),
        [criterion]: score,
      },
    }));
  };

  const handleSubmitEvaluation = () => {
    toast.success('Evaluation submitted successfully', {
      description: 'Your scores have been recorded',
    });
  };

  const handleRecommendAward = () => {
    toast.success('Award recommendation submitted', {
      description: 'The recommendation has been sent for approval',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bid Evaluation</h1>
        <p className="text-gray-600 mt-1">Evaluate and score submitted bids</p>
      </div>

      {/* Tender Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-semibold">{tender.id}</h2>
                <Badge variant="secondary">Under Evaluation</Badge>
              </div>
              <p className="text-gray-700">{tender.title}</p>
              <p className="text-sm text-gray-500 mt-1">
                {bids.length} bids • Opened on {new Date(tender.openingDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="evaluate">
        <TabsList>
          <TabsTrigger value="evaluate">Evaluate Bids</TabsTrigger>
          <TabsTrigger value="comparison">Comparison Matrix</TabsTrigger>
          <TabsTrigger value="recommend">Recommendation</TabsTrigger>
        </TabsList>

        <TabsContent value="evaluate" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Criteria</CardTitle>
              <CardDescription>Score each bid against the following criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {criteria.map((criterion, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{criterion.name}</span>
                    <Badge variant="outline">{criterion.weight}% (Max: {criterion.maxScore})</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {bids.map((bid) => (
            <Card key={bid.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{bid.vendor}</CardTitle>
                    <CardDescription>
                      Financial Proposal: ${bid.financialProposal.toLocaleString()}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {criteria.map((criterion, index) => (
                  <div key={index} className="space-y-2">
                    <Label htmlFor={`${bid.id}-${criterion.name}`}>
                      {criterion.name} (Weight: {criterion.weight}%)
                    </Label>
                    <div className="flex items-center gap-4">
                      <Input
                        id={`${bid.id}-${criterion.name}`}
                        type="number"
                        min="0"
                        max={criterion.maxScore}
                        placeholder={`Score out of ${criterion.maxScore}`}
                        value={myScores[bid.id]?.[criterion.name] || ''}
                        onChange={(e) => handleScoreChange(bid.id, criterion.name, parseInt(e.target.value) || 0)}
                        className="max-w-xs"
                      />
                      <span className="text-sm text-gray-500">/ {criterion.maxScore}</span>
                    </div>
                  </div>
                ))}

                <div className="pt-4 border-t">
                  <Label htmlFor={`${bid.id}-comments`}>Comments (Optional)</Label>
                  <Textarea
                    id={`${bid.id}-comments`}
                    placeholder="Add your evaluation comments..."
                    rows={2}
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          <div className="flex justify-end">
            <Button onClick={handleSubmitEvaluation}>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Submit My Evaluation
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Comparison Matrix</CardTitle>
              <CardDescription>Aggregated scores from all evaluators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Rank</th>
                      <th className="text-left p-3 font-semibold">Vendor</th>
                      <th className="text-right p-3 font-semibold">Financial</th>
                      {criteria.map((c, i) => (
                        <th key={i} className="text-right p-3 font-semibold">{c.name}</th>
                      ))}
                      <th className="text-right p-3 font-semibold">Total Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bids.sort((a, b) => a.rank - b.rank).map((bid) => (
                      <tr key={bid.id} className={`border-b hover:bg-gray-50 ${bid.rank === 1 ? 'bg-green-50' : ''}`}>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{bid.rank}</span>
                            {bid.rank === 1 && <Award className="w-4 h-4 text-yellow-500" />}
                          </div>
                        </td>
                        <td className="p-3 font-medium">{bid.vendor}</td>
                        <td className="p-3 text-right">${bid.financialProposal.toLocaleString()}</td>
                        <td className="p-3 text-right">{bid.scores.technical}</td>
                        <td className="p-3 text-right">{bid.scores.financial}</td>
                        <td className="p-3 text-right">{bid.scores.experience}</td>
                        <td className="p-3 text-right">
                          <span className="font-bold text-lg">{bid.totalScore}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-900 mb-1">Evaluation Status</p>
                <p className="text-sm text-blue-700">
                  All evaluation committee members have submitted their scores. The system has aggregated results and ranked bidders.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommend" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Award Recommendation</CardTitle>
              <CardDescription>Prepare recommendation for approval</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 mb-1">Recommended Winner</p>
                    <p className="text-lg font-bold text-gray-900">Excellence M&E Partners</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Bid Amount: $8,500 • Total Score: 88.2 (Rank #1)
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recommendation">Recommendation Memo</Label>
                <Textarea
                  id="recommendation"
                  placeholder="Provide detailed justification for the award recommendation..."
                  rows={6}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Attach Evaluation Report</Label>
                <Button variant="outline" type="button">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Upload Signed Report
                </Button>
              </div>

              <div className="pt-4 border-t">
                <Button onClick={handleRecommendAward} className="w-full">
                  Submit Award Recommendation for Approval
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
