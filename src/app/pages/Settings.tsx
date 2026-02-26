import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Switch } from '../components/ui/switch';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { Save, Settings2, DollarSign, Users, Bell, Shield } from 'lucide-react';

interface SettingsProps {
  user: any;
}

export function Settings({ user }: SettingsProps) {
  const [thresholds, setThresholds] = useState({
    directPurchase: 1000,
    rfq: 10000,
    openTender: 10000,
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    prApproval: true,
    tenderPublished: true,
    bidReceived: true,
    evaluationDue: true,
    overdueApprovals: true,
  });

  const handleSaveThresholds = () => {
    toast.success('Procurement thresholds updated successfully');
  };

  const handleSaveNotifications = () => {
    toast.success('Notification preferences updated successfully');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <Settings2 className="w-8 h-8 text-blue-600" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600">Configure procurement thresholds and system parameters</p>
        </div>
      </div>

      <Tabs defaultValue="thresholds">
        <TabsList>
          <TabsTrigger value="thresholds">Procurement Thresholds</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="thresholds" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <CardTitle>Procurement Method Thresholds</CardTitle>
              </div>
              <CardDescription>
                Define value thresholds for different procurement methods (in USD)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="directPurchase">Direct Purchase (Maximum)</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">$</span>
                      <Input
                        id="directPurchase"
                        type="number"
                        value={thresholds.directPurchase}
                        onChange={(e) => setThresholds(prev => ({ ...prev, directPurchase: parseInt(e.target.value) }))}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      Procurements up to this amount can be done directly
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rfq">Request for Quotation (RFQ) Range</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">$</span>
                      <Input
                        id="rfq"
                        type="number"
                        value={thresholds.rfq}
                        onChange={(e) => setThresholds(prev => ({ ...prev, rfq: parseInt(e.target.value) }))}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      From ${thresholds.directPurchase.toLocaleString()} to this amount
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="openTender">Open Tender (Minimum)</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">$</span>
                      <Input
                        id="openTender"
                        type="number"
                        value={thresholds.openTender}
                        onChange={(e) => setThresholds(prev => ({ ...prev, openTender: parseInt(e.target.value) }))}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      Procurements above this amount require open tender
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm font-medium text-amber-900 mb-1">Important Note</p>
                  <p className="text-sm text-amber-700">
                    Threshold changes will apply to all new requisitions. Existing requisitions will retain their original method.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button onClick={handleSaveThresholds}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Thresholds
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Approval Hierarchy</CardTitle>
              <CardDescription>Define approval requirements by procurement value</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { range: 'Up to $5,000', approvers: ['Budget Holder', 'Finance Officer'] },
                  { range: '$5,001 - $20,000', approvers: ['Budget Holder', 'Finance Officer', 'Procurement Officer'] },
                  { range: 'Above $20,000', approvers: ['Budget Holder', 'Finance Officer', 'Procurement Officer', 'Country Director'] },
                ].map((level, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{level.range}</span>
                      <Badge variant="outline">{level.approvers.length} approvers</Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {level.approvers.map((approver, i) => (
                        <Badge key={i} variant="secondary">{approver}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <CardTitle>Active System Users</CardTitle>
              </div>
              <CardDescription>Manage user accounts and role assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Jean-Claude Mugabo', email: 'procurement@actionaid.rw', role: 'Procurement Officer', status: 'active' },
                  { name: 'Sarah Uwera', email: 'requester@actionaid.rw', role: 'Requestor', status: 'active' },
                  { name: 'Eric Nkurunziza', email: 'finance@actionaid.rw', role: 'Finance Officer', status: 'active' },
                  { name: 'Patricia Mukeshimana', email: 'director@actionaid.rw', role: 'Country Director', status: 'active' },
                  { name: 'David Habimana', email: 'auditor@actionaid.rw', role: 'Auditor', status: 'active' },
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{user.role}</Badge>
                      <Badge variant="default">{user.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t">
                <Button variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Add New User
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <CardTitle>Notification Preferences</CardTitle>
              </div>
              <CardDescription>Configure email and system notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={notifications.emailNotifications}
                    onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, emailNotifications: checked }))}
                  />
                </div>

                <div className="pl-4 space-y-4 border-l-2 border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">PR Approval Requests</p>
                      <p className="text-xs text-gray-500">When a requisition requires your approval</p>
                    </div>
                    <Switch
                      checked={notifications.prApproval}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, prApproval: checked }))}
                      disabled={!notifications.emailNotifications}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Tender Published</p>
                      <p className="text-xs text-gray-500">When a new tender is published</p>
                    </div>
                    <Switch
                      checked={notifications.tenderPublished}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, tenderPublished: checked }))}
                      disabled={!notifications.emailNotifications}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Bid Received</p>
                      <p className="text-xs text-gray-500">When a vendor submits a bid</p>
                    </div>
                    <Switch
                      checked={notifications.bidReceived}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, bidReceived: checked }))}
                      disabled={!notifications.emailNotifications}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Evaluation Due</p>
                      <p className="text-xs text-gray-500">Reminder to complete bid evaluations</p>
                    </div>
                    <Switch
                      checked={notifications.evaluationDue}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, evaluationDue: checked }))}
                      disabled={!notifications.emailNotifications}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Overdue Approvals</p>
                      <p className="text-xs text-gray-500">Daily digest of pending approvals</p>
                    </div>
                    <Switch
                      checked={notifications.overdueApprovals}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, overdueApprovals: checked }))}
                      disabled={!notifications.emailNotifications}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button onClick={handleSaveNotifications}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <CardTitle>Compliance Settings</CardTitle>
              </div>
              <CardDescription>Document retention and audit requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-900 mb-1">Document Retention Period</p>
                  <p className="text-3xl font-bold text-blue-600 mb-2">7 Years</p>
                  <p className="text-sm text-gray-600">
                    All procurement records, documents, and audit logs are retained for 7 years as per compliance requirements.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-900 mb-1">Active Compliance Frameworks</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline">ActionAid International Policy</Badge>
                    <Badge variant="outline">FCDO / UK Aid</Badge>
                    <Badge variant="outline">EU Regulations</Badge>
                    <Badge variant="outline">Rwanda Regulatory Context</Badge>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-900 mb-1">Audit Trail Protection</p>
                  <p className="text-sm text-gray-600 mb-2">
                    Audit logs are cryptographically protected and cannot be modified or deleted by any user, including system administrators.
                  </p>
                  <Badge variant="default">Active & Protected</Badge>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-medium text-blue-900 mb-1">System Version</p>
                  <p className="text-sm text-blue-700">
                    e-Procurement System MVP v1.0 • February 2026 • Confidential - Internal Use Only
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
