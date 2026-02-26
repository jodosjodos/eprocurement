import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Search, Filter, Download, Shield } from 'lucide-react';

interface AuditLogProps {
  user: any;
}

export function AuditLog({ user }: AuditLogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const auditLogs = [
    {
      id: 'AUD-2026-5234',
      timestamp: '2026-02-23 14:32:15',
      user: 'Jean-Claude Mugabo',
      role: 'Procurement Officer',
      action: 'tender_published',
      entity: 'TNT-2026-0008',
      description: 'Published tender: Community Training Materials',
      ipAddress: '192.168.1.45',
    },
    {
      id: 'AUD-2026-5233',
      timestamp: '2026-02-23 11:20:42',
      user: 'Patricia Mukeshimana',
      role: 'Country Director',
      action: 'pr_approved',
      entity: 'PR-2026-0023',
      description: 'Approved purchase requisition for Office Furniture',
      ipAddress: '192.168.1.23',
    },
    {
      id: 'AUD-2026-5232',
      timestamp: '2026-02-23 09:15:33',
      user: 'Eric Nkurunziza',
      role: 'Finance Officer',
      action: 'budget_confirmed',
      entity: 'PR-2026-0023',
      description: 'Confirmed budget availability for PR-2026-0023',
      ipAddress: '192.168.1.67',
    },
    {
      id: 'AUD-2026-5231',
      timestamp: '2026-02-22 16:45:28',
      user: 'Rwanda Education Supplies Ltd',
      role: 'Vendor',
      action: 'bid_submitted',
      entity: 'TNT-2026-0008',
      description: 'Submitted bid for tender TNT-2026-0008',
      ipAddress: '41.138.123.45',
    },
    {
      id: 'AUD-2026-5230',
      timestamp: '2026-02-22 14:12:19',
      user: 'Jean-Claude Mugabo',
      role: 'Procurement Officer',
      action: 'vendor_approved',
      entity: 'V-003',
      description: 'Approved vendor registration: Kigali Construction Ltd',
      ipAddress: '192.168.1.45',
    },
    {
      id: 'AUD-2026-5229',
      timestamp: '2026-02-22 10:30:05',
      user: 'Sarah Uwera',
      role: 'Requestor',
      action: 'pr_created',
      entity: 'PR-2026-0023',
      description: 'Created purchase requisition: Office Furniture - Kigali Office',
      ipAddress: '192.168.1.89',
    },
    {
      id: 'AUD-2026-5228',
      timestamp: '2026-02-21 15:55:47',
      user: 'Jean-Claude Mugabo',
      role: 'Procurement Officer',
      action: 'clarification_answered',
      entity: 'TNT-2026-0007',
      description: 'Answered clarification question for tender TNT-2026-0007',
      ipAddress: '192.168.1.45',
    },
    {
      id: 'AUD-2026-5227',
      timestamp: '2026-02-21 11:28:33',
      user: 'David Habimana',
      role: 'Auditor',
      action: 'report_generated',
      entity: 'RPT-2026-021',
      description: 'Generated audit report for January 2026 procurements',
      ipAddress: '192.168.1.34',
    },
  ];

  const getActionBadge = (action: string) => {
    const configs: Record<string, { variant: any; label: string }> = {
      pr_created: { variant: 'secondary', label: 'PR Created' },
      pr_approved: { variant: 'default', label: 'PR Approved' },
      tender_published: { variant: 'default', label: 'Tender Published' },
      bid_submitted: { variant: 'secondary', label: 'Bid Submitted' },
      vendor_approved: { variant: 'default', label: 'Vendor Approved' },
      budget_confirmed: { variant: 'default', label: 'Budget Confirmed' },
      clarification_answered: { variant: 'secondary', label: 'Clarification' },
      report_generated: { variant: 'outline', label: 'Report Generated' },
    };
    const config = configs[action] || { variant: 'outline', label: action };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Audit Log</h1>
        </div>
        <p className="text-gray-600">Complete, immutable record of all system activities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">1,247</div>
            <div className="text-sm text-gray-600">Total Events (Last 30 Days)</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">45</div>
            <div className="text-sm text-gray-600">Unique Users</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">23</div>
            <div className="text-sm text-gray-600">Tenders Activity</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">98</div>
            <div className="text-sm text-gray-600">PR Actions</div>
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
                placeholder="Search by user, entity, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="pr_created">PR Created</SelectItem>
                <SelectItem value="pr_approved">PR Approved</SelectItem>
                <SelectItem value="tender_published">Tender Published</SelectItem>
                <SelectItem value="bid_submitted">Bid Submitted</SelectItem>
                <SelectItem value="vendor_approved">Vendor Approved</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>System Activity Log ({filteredLogs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className="hover:bg-gray-50">
                    <TableCell className="font-mono text-xs">{log.timestamp}</TableCell>
                    <TableCell className="font-medium">{log.user}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">{log.role}</Badge>
                    </TableCell>
                    <TableCell>{getActionBadge(log.action)}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">{log.entity}</code>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <span className="text-sm text-gray-700">{log.description}</span>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-gray-500">{log.ipAddress}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm font-medium text-amber-900 mb-1">Audit Trail Integrity</p>
            <p className="text-sm text-amber-700">
              This log is append-only and cannot be modified or deleted. All entries are cryptographically protected and retained for 7 years per compliance requirements.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
