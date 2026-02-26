import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  FileText, 
  Gavel, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  TrendingUp,
  DollarSign,
  Users,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router';

interface DashboardProps {
  user: any;
}

export function Dashboard({ user }: DashboardProps) {
  const stats = [
    {
      title: 'Active Requisitions',
      value: '12',
      change: '+3 this week',
      icon: FileText,
      color: 'blue',
      href: '/requisitions',
    },
    {
      title: 'Open Tenders',
      value: '5',
      change: '2 closing soon',
      icon: Gavel,
      color: 'purple',
      href: '/tenders',
    },
    {
      title: 'Pending Approvals',
      value: '8',
      change: '3 overdue',
      icon: Clock,
      color: 'orange',
      href: '/requisitions',
    },
    {
      title: 'Active Vendors',
      value: '127',
      change: '+12 this month',
      icon: Users,
      color: 'green',
      href: '/vendors',
    },
  ];

  const recentRequisitions = [
    {
      id: 'PR-2026-0023',
      title: 'Office Furniture - Kigali Office',
      requestor: 'Sarah Uwera',
      amount: 4500,
      status: 'approved',
      date: '2026-02-20',
    },
    {
      id: 'PR-2026-0022',
      title: 'IT Equipment - Training Centre',
      requestor: 'Jean Mutoni',
      amount: 8200,
      status: 'pending',
      date: '2026-02-19',
    },
    {
      id: 'PR-2026-0021',
      title: 'Program Supplies - Bugesera District',
      requestor: 'Eric Nkurunziza',
      amount: 12500,
      status: 'in_tender',
      date: '2026-02-18',
    },
    {
      id: 'PR-2026-0020',
      title: 'Vehicle Maintenance Services',
      requestor: 'David Habimana',
      amount: 2800,
      status: 'approved',
      date: '2026-02-17',
    },
  ];

  const activeTenders = [
    {
      id: 'TNT-2026-0008',
      title: 'Community Training Materials',
      method: 'Open Tender',
      bids: 6,
      closing: '2026-02-28',
      status: 'open',
    },
    {
      id: 'TNT-2026-0007',
      title: 'Solar Power Installation',
      method: 'Open Tender',
      bids: 4,
      closing: '2026-02-25',
      status: 'open',
    },
    {
      id: 'TNT-2026-0006',
      title: 'Consulting Services - M&E',
      method: 'RFQ',
      bids: 3,
      closing: '2026-02-24',
      status: 'evaluation',
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      approved: { variant: 'default', label: 'Approved' },
      pending: { variant: 'secondary', label: 'Pending' },
      in_tender: { variant: 'outline', label: 'In Tender' },
      rejected: { variant: 'destructive', label: 'Rejected' },
      open: { variant: 'default', label: 'Open' },
      evaluation: { variant: 'secondary', label: 'Evaluation' },
    };
    const config = variants[status] || { variant: 'outline', label: status };
    return <Badge variant={config.variant as any}>{config.label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="text-gray-600 mt-1">Here's what's happening with your procurement activities</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colors = {
            blue: 'bg-blue-100 text-blue-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600',
            green: 'bg-green-100 text-green-600',
          }[stat.color];

          return (
            <Link key={stat.title} to={stat.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${colors}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.change}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Requisitions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Purchase Requisitions</CardTitle>
            <Link to="/requisitions">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRequisitions.map((req) => (
                <div key={req.id} className="flex items-start justify-between pb-4 border-b last:border-0 last:pb-0">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">{req.id}</span>
                      {getStatusBadge(req.status)}
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{req.title}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>by {req.requestor}</span>
                      <span>•</span>
                      <span>{new Date(req.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm font-semibold text-gray-900">
                      ${req.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Tenders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Active Tenders</CardTitle>
            <Link to="/tenders">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeTenders.map((tender) => (
                <div key={tender.id} className="pb-4 border-b last:border-0 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-900">{tender.id}</span>
                        {getStatusBadge(tender.status)}
                      </div>
                      <p className="text-sm text-gray-700">{tender.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{tender.method} • {tender.bids} bids</span>
                    <span>Closes: {new Date(tender.closing).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      {(user.role === 'requestor' || user.role === 'procurement_officer') && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {user.role === 'requestor' && (
                <Link to="/requisitions/new">
                  <Button className="w-full" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    New Purchase Requisition
                  </Button>
                </Link>
              )}
              {user.role === 'procurement_officer' && (
                <>
                  <Link to="/tenders/new">
                    <Button className="w-full" variant="outline">
                      <Gavel className="w-4 h-4 mr-2" />
                      Create Tender
                    </Button>
                  </Link>
                  <Link to="/vendors">
                    <Button className="w-full" variant="outline">
                      <Users className="w-4 h-4 mr-2" />
                      Manage Vendors
                    </Button>
                  </Link>
                </>
              )}
              <Link to="/reports">
                <Button className="w-full" variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Reports
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
