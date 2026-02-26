import { useState } from 'react';
import { Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { Plus, Search, Eye, Download, Calendar, Users } from 'lucide-react';

interface TendersProps {
  user: any;
}

export function Tenders({ user }: TendersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const tenders = [
    {
      id: 'TNT-2026-0008',
      prNumber: 'PR-2026-0021',
      title: 'Community Training Materials',
      method: 'Open Tender',
      estimatedValue: 12500,
      bids: 6,
      publicationDate: '2026-02-10',
      closingDate: '2026-02-28',
      openingDate: '2026-02-28',
      status: 'open',
    },
    {
      id: 'TNT-2026-0007',
      prNumber: 'PR-2026-0019',
      title: 'Solar Power Installation',
      method: 'Open Tender',
      estimatedValue: 18000,
      bids: 4,
      publicationDate: '2026-02-08',
      closingDate: '2026-02-25',
      openingDate: '2026-02-25',
      status: 'open',
    },
    {
      id: 'TNT-2026-0006',
      prNumber: 'PR-2026-0018',
      title: 'Consulting Services - M&E',
      method: 'RFQ',
      estimatedValue: 8500,
      bids: 3,
      publicationDate: '2026-02-05',
      closingDate: '2026-02-24',
      openingDate: '2026-02-24',
      status: 'evaluation',
    },
    {
      id: 'TNT-2026-0005',
      prNumber: 'PR-2026-0016',
      title: 'Vehicle Fleet Management System',
      method: 'Open Tender',
      estimatedValue: 25000,
      bids: 8,
      publicationDate: '2026-01-28',
      closingDate: '2026-02-20',
      openingDate: '2026-02-20',
      status: 'evaluation',
    },
    {
      id: 'TNT-2026-0004',
      prNumber: 'PR-2026-0014',
      title: 'Water & Sanitation Infrastructure',
      method: 'Open Tender',
      estimatedValue: 45000,
      bids: 5,
      publicationDate: '2026-01-20',
      closingDate: '2026-02-15',
      openingDate: '2026-02-15',
      status: 'awarded',
    },
    {
      id: 'TNT-2026-0003',
      prNumber: 'PR-2026-0012',
      title: 'Legal Services - Contract Review',
      method: 'RFQ',
      estimatedValue: 4200,
      bids: 3,
      publicationDate: '2026-01-15',
      closingDate: '2026-02-10',
      openingDate: '2026-02-10',
      status: 'awarded',
    },
  ];

  const getStatusBadge = (status: string) => {
    const configs: Record<string, { variant: any; label: string; color: string }> = {
      draft: { variant: 'outline', label: 'Draft', color: 'text-gray-600' },
      published: { variant: 'default', label: 'Published', color: 'text-blue-600' },
      open: { variant: 'default', label: 'Open for Bids', color: 'text-green-600' },
      closed: { variant: 'secondary', label: 'Closed', color: 'text-gray-600' },
      evaluation: { variant: 'secondary', label: 'Under Evaluation', color: 'text-orange-600' },
      awarded: { variant: 'default', label: 'Awarded', color: 'text-emerald-600' },
      cancelled: { variant: 'destructive', label: 'Cancelled', color: 'text-red-600' },
    };
    const config = configs[status] || { variant: 'outline', label: status, color: 'text-gray-600' };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredTenders = tenders.filter(tender => {
    const matchesSearch = 
      tender.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tender.prNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || tender.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const daysUntilClose = (closingDate: string) => {
    const days = Math.ceil((new Date(closingDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tender Management</h1>
          <p className="text-gray-600 mt-1">Publish and manage procurement tenders</p>
        </div>
        {user.role === 'procurement_officer' && (
          <Link to="/tenders/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Tender
            </Button>
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">5</div>
            <div className="text-sm text-gray-600">Open Tenders</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">2</div>
            <div className="text-sm text-gray-600">Under Evaluation</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">29</div>
            <div className="text-sm text-gray-600">Total Bids Received</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">$113K</div>
            <div className="text-sm text-gray-600">Total Value</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search tenders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="open">Open for Bids</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
                <SelectItem value="evaluation">Under Evaluation</SelectItem>
                <SelectItem value="awarded">Awarded</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Tenders ({filteredTenders.length})</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tender Number</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Est. Value (USD)</TableHead>
                  <TableHead className="text-center">Bids</TableHead>
                  <TableHead>Closing Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTenders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No tenders found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTenders.map((tender) => {
                    const daysLeft = daysUntilClose(tender.closingDate);
                    return (
                      <TableRow key={tender.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{tender.id}</div>
                            <div className="text-xs text-gray-500">PR: {tender.prNumber}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate font-medium text-gray-900">
                            {tender.title}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{tender.method}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          ${tender.estimatedValue.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">{tender.bids}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm">{new Date(tender.closingDate).toLocaleDateString()}</div>
                            {tender.status === 'open' && daysLeft > 0 && (
                              <div className={`text-xs ${daysLeft <= 3 ? 'text-red-600' : 'text-gray-500'}`}>
                                {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(tender.status)}</TableCell>
                        <TableCell className="text-right">
                          <Link to={`/tenders/${tender.id}`}>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
