import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Download, TrendingUp, DollarSign, Package, Users } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ReportsProps {
  user: any;
}

export function Reports({ user }: ReportsProps) {
  const procurementByMethod = [
    { method: 'Direct Purchase', count: 45, value: 32000 },
    { method: 'RFQ', count: 28, value: 178000 },
    { method: 'Open Tender', count: 12, value: 425000 },
    { method: 'Framework', count: 8, value: 95000 },
    { method: 'Single Source', count: 3, value: 18000 },
  ];

  const monthlySpend = [
    { month: 'Aug', spend: 52000 },
    { month: 'Sep', spend: 48000 },
    { month: 'Oct', spend: 67000 },
    { month: 'Nov', spend: 71000 },
    { month: 'Dec', spend: 58000 },
    { month: 'Jan', spend: 64000 },
    { month: 'Feb', spend: 73000 },
  ];

  const categorySpend = [
    { category: 'Goods', value: 285000, color: '#3b82f6' },
    { category: 'Services', value: 178000, color: '#10b981' },
    { category: 'Works', value: 145000, color: '#f59e0b' },
    { category: 'Consultancy', value: 92000, color: '#8b5cf6' },
  ];

  const procurementPipeline = [
    { status: 'Draft', count: 8 },
    { status: 'Pending Approval', count: 12 },
    { status: 'Approved', count: 15 },
    { status: 'In Tender', count: 5 },
    { status: 'Under Evaluation', count: 2 },
    { status: 'Awarded', count: 34 },
  ];

  const topVendors = [
    { name: 'Unity Trading Ltd', contracts: 12, value: 67000, performance: 4.8 },
    { name: 'Rwanda Education Supplies', contracts: 8, value: 45000, performance: 4.5 },
    { name: 'East Africa Stationary Co', contracts: 5, value: 28000, performance: 4.2 },
    { name: 'Premier Consultancy Services', contracts: 3, value: 18000, performance: 3.9 },
    { name: 'Kigali Print & Supply', contracts: 6, value: 22000, performance: 4.4 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Procurement performance insights and compliance reports</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-blue-600" />
              <span className="text-xs text-green-600 font-medium">+12% vs last period</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">$748K</div>
            <div className="text-sm text-gray-600">Total Procurement Value (YTD)</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-8 h-8 text-green-600" />
              <span className="text-xs text-green-600 font-medium">+8 this month</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">96</div>
            <div className="text-sm text-gray-600">Completed Procurements</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-purple-600" />
              <span className="text-xs text-green-600 font-medium">+12 new</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">127</div>
            <div className="text-sm text-gray-600">Active Vendors</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <span className="text-xs text-gray-600 font-medium">Average</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">18 days</div>
            <div className="text-sm text-gray-600">Avg. Procurement Cycle</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="methods">By Method</TabsTrigger>
          <TabsTrigger value="vendors">Vendor Performance</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Procurement Spend</CardTitle>
                <CardDescription>Last 7 months trend</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlySpend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
                    <Legend />
                    <Line type="monotone" dataKey="spend" stroke="#3b82f6" strokeWidth={2} name="Spend (USD)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Spend by Category</CardTitle>
                <CardDescription>Distribution of procurement value</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categorySpend}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, value }) => `${category}: $${(value / 1000).toFixed(0)}K`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categorySpend.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="methods" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Procurement by Method</CardTitle>
                  <CardDescription>Volume and value by procurement method</CardDescription>
                </div>
                <Select defaultValue="2026">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2026">2026</SelectItem>
                    <SelectItem value="2025">2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={procurementByMethod}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="method" />
                  <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                  <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="count" fill="#3b82f6" name="Number of Procurements" />
                  <Bar yAxisId="right" dataKey="value" fill="#10b981" name="Total Value (USD)" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-4">
                {procurementByMethod.map((method) => (
                  <div key={method.method} className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">{method.method}</p>
                    <p className="text-xl font-bold text-gray-900">{method.count}</p>
                    <p className="text-sm text-gray-500">${(method.value / 1000).toFixed(0)}K</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Vendors by Contract Value</CardTitle>
              <CardDescription>Performance and engagement summary</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topVendors.map((vendor, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{vendor.name}</p>
                        <p className="text-sm text-gray-500">{vendor.contracts} contracts</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">${vendor.value.toLocaleString()}</p>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <span>Rating:</span>
                        <span className="font-medium text-yellow-600">{vendor.performance}</span>
                        <span>★</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pipeline" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Procurement Pipeline Status</CardTitle>
              <CardDescription>Current requisitions and tenders by status</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={procurementPipeline} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="status" type="category" width={150} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-900 mb-2">Key Insights</p>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 12 requisitions pending approval (review required)</li>
                  <li>• 5 tenders currently open for bidding</li>
                  <li>• 2 evaluations in progress</li>
                  <li>• 34 contracts awarded in current period</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
