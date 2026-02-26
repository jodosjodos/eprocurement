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
import { Plus, Search, Filter, FileText, Download, Eye } from 'lucide-react';

interface PurchaseRequisitionsProps {
  user: any;
}

export function PurchaseRequisitions({ user }: PurchaseRequisitionsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const requisitions = [
    {
      id: 'PR-2026-0023',
      title: 'Office Furniture - Kigali Office',
      requestor: 'Sarah Uwera',
      costCentre: 'ADM-001',
      estimatedValue: 4500,
      method: 'RFQ',
      status: 'approved',
      createdDate: '2026-02-20',
      requiredDate: '2026-03-15',
    },
    {
      id: 'PR-2026-0022',
      title: 'IT Equipment - Training Centre',
      requestor: 'Jean Mutoni',
      costCentre: 'PROG-045',
      estimatedValue: 8200,
      method: 'Open Tender',
      status: 'pending_approval',
      createdDate: '2026-02-19',
      requiredDate: '2026-03-10',
    },
    {
      id: 'PR-2026-0021',
      title: 'Program Supplies - Bugesera District',
      requestor: 'Eric Nkurunziza',
      costCentre: 'PROG-067',
      estimatedValue: 12500,
      method: 'Open Tender',
      status: 'in_tender',
      createdDate: '2026-02-18',
      requiredDate: '2026-03-20',
    },
    {
      id: 'PR-2026-0020',
      title: 'Vehicle Maintenance Services',
      requestor: 'David Habimana',
      costCentre: 'LOG-012',
      estimatedValue: 2800,
      method: 'RFQ',
      status: 'approved',
      createdDate: '2026-02-17',
      requiredDate: '2026-03-05',
    },
    {
      id: 'PR-2026-0019',
      title: 'Consultant - Baseline Study',
      requestor: 'Patricia Mukeshimana',
      costCentre: 'PROG-023',
      estimatedValue: 18000,
      method: 'Open Tender',
      status: 'in_tender',
      createdDate: '2026-02-15',
      requiredDate: '2026-04-01',
    },
    {
      id: 'PR-2026-0018',
      title: 'Catering Services - Workshop',
      requestor: 'Sarah Uwera',
      costCentre: 'PROG-045',
      estimatedValue: 950,
      method: 'Direct Purchase',
      status: 'completed',
      createdDate: '2026-02-14',
      requiredDate: '2026-02-28',
    },
    {
      id: 'PR-2026-0017',
      title: 'Medical Supplies - Health Program',
      requestor: 'Jean Mutoni',
      costCentre: 'PROG-089',
      estimatedValue: 15000,
      method: 'Framework',
      status: 'approved',
      createdDate: '2026-02-12',
      requiredDate: '2026-03-25',
    },
    {
      id: 'PR-2026-0016',
      title: 'Printing Services - Annual Report',
      requestor: 'Eric Nkurunziza',
      costCentre: 'ADM-003',
      estimatedValue: 3200,
      method: 'RFQ',
      status: 'returned',
      createdDate: '2026-02-10',
      requiredDate: '2026-03-15',
    },
  ];

  const getStatusBadge = (status: string) => {
    const configs: Record<string, { variant: any; label: string }> = {
      draft: { variant: 'outline', label: 'Draft' },
      submitted: { variant: 'secondary', label: 'Submitted' },
      pending_approval: { variant: 'secondary', label: 'Pending Approval' },
      approved: { variant: 'default', label: 'Approved' },
      in_tender: { variant: 'default', label: 'In Tender' },
      completed: { variant: 'default', label: 'Completed' },
      rejected: { variant: 'destructive', label: 'Rejected' },
      returned: { variant: 'destructive', label: 'Returned' },
    };
    const config = configs[status] || { variant: 'outline', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getMethodBadge = (method: string) => {
    return (
      <Badge variant="outline" className="font-normal">
        {method}
      </Badge>
    );
  };

  const filteredRequisitions = requisitions.filter(req => {
    const matchesSearch = 
      req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.requestor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Purchase Requisitions</h1>
          <p className="text-gray-600 mt-1">Manage and track purchase requests</p>
        </div>
        {(user.role === 'requestor' || user.role === 'procurement_officer') && (
          <Link to="/requisitions/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Requisition
            </Button>
          </Link>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search by ID, title, or requestor..."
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
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="pending_approval">Pending Approval</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="in_tender">In Tender</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="returned">Returned</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Requisitions ({filteredRequisitions.length})</CardTitle>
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
                  <TableHead>PR Number</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Requestor</TableHead>
                  <TableHead>Cost Centre</TableHead>
                  <TableHead className="text-right">Est. Value (USD)</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequisitions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      No requisitions found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRequisitions.map((req) => (
                    <TableRow key={req.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{req.id}</TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium text-gray-900 truncate">{req.title}</div>
                          <div className="text-sm text-gray-500">Due: {new Date(req.requiredDate).toLocaleDateString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>{req.requestor}</TableCell>
                      <TableCell>
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">{req.costCentre}</code>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ${req.estimatedValue.toLocaleString()}
                      </TableCell>
                      <TableCell>{getMethodBadge(req.method)}</TableCell>
                      <TableCell>{getStatusBadge(req.status)}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(req.createdDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <FileText className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
