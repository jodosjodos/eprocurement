import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, CheckCircle2, XCircle, AlertCircle, FileText, Download } from 'lucide-react';
import { toast } from 'sonner';

interface VendorManagementProps {
  user: any;
}

export function VendorManagement({ user }: VendorManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const vendors = [
    {
      id: 'V-001',
      name: 'Rwanda Education Supplies Ltd',
      category: 'Goods',
      registration: 'REG-2024-1234',
      taxClearance: 'Valid until 2026-12-31',
      status: 'approved',
      totalContracts: 8,
      totalValue: 45000,
      rating: 4.5,
    },
    {
      id: 'V-002',
      name: 'East Africa Stationary Co',
      category: 'Goods',
      registration: 'REG-2023-5678',
      taxClearance: 'Expires 2026-06-15',
      status: 'approved',
      totalContracts: 5,
      totalValue: 28000,
      rating: 4.2,
    },
    {
      id: 'V-003',
      name: 'Kigali Construction Ltd',
      category: 'Works',
      registration: 'REG-2025-9012',
      taxClearance: 'Valid until 2027-03-20',
      status: 'pending',
      totalContracts: 0,
      totalValue: 0,
      rating: null,
    },
    {
      id: 'V-004',
      name: 'Unity Trading Ltd',
      category: 'Goods, Services',
      registration: 'REG-2024-3456',
      taxClearance: 'Valid until 2026-09-10',
      status: 'approved',
      totalContracts: 12,
      totalValue: 67000,
      rating: 4.8,
    },
    {
      id: 'V-005',
      name: 'Premier Consultancy Services',
      category: 'Consultancy',
      registration: 'REG-2025-7890',
      taxClearance: 'Expired',
      status: 'suspended',
      totalContracts: 3,
      totalValue: 15000,
      rating: 3.9,
    },
  ];

  const getStatusBadge = (status: string) => {
    const configs: Record<string, { variant: any; label: string; icon: any }> = {
      approved: { variant: 'default', label: 'Approved', icon: CheckCircle2 },
      pending: { variant: 'secondary', label: 'Pending', icon: AlertCircle },
      suspended: { variant: 'destructive', label: 'Suspended', icon: XCircle },
      blacklisted: { variant: 'destructive', label: 'Blacklisted', icon: XCircle },
    };
    const config = configs[status] || { variant: 'outline', label: status, icon: AlertCircle };
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = 
      vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || vendor.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (vendorId: string) => {
    toast.success('Vendor approved successfully');
  };

  const handleReject = (vendorId: string) => {
    toast.success('Vendor registration rejected');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Vendor Management</h1>
        <p className="text-gray-600 mt-1">Manage registered vendors and their compliance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">127</div>
            <div className="text-sm text-gray-600">Total Vendors</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">115</div>
            <div className="text-sm text-gray-600">Approved</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">8</div>
            <div className="text-sm text-gray-600">Pending Review</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">4</div>
            <div className="text-sm text-gray-600">Suspended</div>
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
                placeholder="Search vendors..."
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
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="blacklisted">Blacklisted</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Vendors ({filteredVendors.length})</CardTitle>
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
                  <TableHead>Vendor ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Registration</TableHead>
                  <TableHead>Tax Clearance</TableHead>
                  <TableHead>Contracts</TableHead>
                  <TableHead className="text-right">Total Value</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendors.map((vendor) => (
                  <TableRow key={vendor.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{vendor.id}</TableCell>
                    <TableCell>
                      <div className="font-medium text-gray-900">{vendor.name}</div>
                      {vendor.rating !== null && (
                        <div className="text-xs text-gray-500">
                          Rating: {vendor.rating}/5.0
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{vendor.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">{vendor.registration}</code>
                    </TableCell>
                    <TableCell>
                      <span className={vendor.taxClearance.includes('Expired') ? 'text-red-600 text-sm' : 'text-sm'}>
                        {vendor.taxClearance}
                      </span>
                    </TableCell>
                    <TableCell>{vendor.totalContracts}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${vendor.totalValue.toLocaleString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(vendor.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {vendor.status === 'pending' && (
                          <>
                            <Button variant="ghost" size="sm" onClick={() => handleApprove(vendor.id)}>
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleReject(vendor.id)}>
                              <XCircle className="w-4 h-4 text-red-600" />
                            </Button>
                          </>
                        )}
                        <Button variant="ghost" size="sm">
                          <FileText className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
