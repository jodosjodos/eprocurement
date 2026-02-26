import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Eye, Download, Star } from 'lucide-react';

interface VendorPortalProps {
  user: any;
}

export function VendorPortal({ user }: VendorPortalProps) {
  const openTenders = [
    {
      id: 'TNT-2026-0008',
      title: 'Community Training Materials',
      category: 'Goods',
      closingDate: '2026-02-28',
      estimatedValue: 12500,
      myBid: 'submitted',
    },
    {
      id: 'TNT-2026-0007',
      title: 'Solar Power Installation',
      category: 'Works',
      closingDate: '2026-02-25',
      estimatedValue: 18000,
      myBid: null,
    },
  ];

  const myBids = [
    {
      id: 'BID-001',
      tender: 'TNT-2026-0008 - Community Training Materials',
      amount: 11800,
      submittedDate: '2026-02-25',
      status: 'submitted',
    },
    {
      id: 'BID-002',
      tender: 'TNT-2026-0006 - Consulting Services',
      amount: 8200,
      submittedDate: '2026-02-20',
      status: 'under_evaluation',
    },
    {
      id: 'BID-003',
      tender: 'TNT-2026-0004 - Vehicle Fleet Management',
      amount: 24500,
      submittedDate: '2026-02-15',
      status: 'unsuccessful',
    },
  ];

  const myContracts = [
    {
      id: 'CON-2026-015',
      title: 'IT Equipment Supply',
      value: 15000,
      startDate: '2026-01-15',
      endDate: '2026-03-15',
      status: 'active',
    },
    {
      id: 'CON-2025-089',
      title: 'Office Furniture',
      value: 8500,
      startDate: '2025-11-01',
      endDate: '2025-12-31',
      status: 'completed',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Vendor Portal</h1>
        <p className="text-gray-600 mt-1">View tenders and manage your bids</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">2</div>
            <div className="text-sm text-gray-600">Open Tenders</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">3</div>
            <div className="text-sm text-gray-600">My Bids</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">2</div>
            <div className="text-sm text-gray-600">Active Contracts</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tenders">
        <TabsList>
          <TabsTrigger value="tenders">Available Tenders</TabsTrigger>
          <TabsTrigger value="bids">My Bids</TabsTrigger>
          <TabsTrigger value="contracts">My Contracts</TabsTrigger>
        </TabsList>

        <TabsContent value="tenders" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Open Tenders</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tender ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Closing Date</TableHead>
                    <TableHead className="text-right">Est. Value</TableHead>
                    <TableHead>My Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {openTenders.map((tender) => (
                    <TableRow key={tender.id}>
                      <TableCell className="font-medium">{tender.id}</TableCell>
                      <TableCell>{tender.title}</TableCell>
                      <TableCell><Badge variant="outline">{tender.category}</Badge></TableCell>
                      <TableCell>{new Date(tender.closingDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">${tender.estimatedValue.toLocaleString()}</TableCell>
                      <TableCell>
                        {tender.myBid ? (
                          <Badge variant="default">Bid Submitted</Badge>
                        ) : (
                          <Badge variant="secondary">Not Submitted</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">View Details</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bids" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>My Submitted Bids</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bid ID</TableHead>
                    <TableHead>Tender</TableHead>
                    <TableHead className="text-right">Bid Amount</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myBids.map((bid) => (
                    <TableRow key={bid.id}>
                      <TableCell className="font-medium">{bid.id}</TableCell>
                      <TableCell>{bid.tender}</TableCell>
                      <TableCell className="text-right font-semibold">${bid.amount.toLocaleString()}</TableCell>
                      <TableCell>{new Date(bid.submittedDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={
                          bid.status === 'submitted' ? 'secondary' :
                          bid.status === 'under_evaluation' ? 'default' :
                          'destructive'
                        }>
                          {bid.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>My Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contract ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell className="font-medium">{contract.id}</TableCell>
                      <TableCell>{contract.title}</TableCell>
                      <TableCell className="text-right font-semibold">${contract.value.toLocaleString()}</TableCell>
                      <TableCell>
                        {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant={contract.status === 'active' ? 'default' : 'secondary'}>
                          {contract.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
