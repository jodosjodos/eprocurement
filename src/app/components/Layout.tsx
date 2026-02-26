import { Outlet, Link, useLocation } from 'react-router';
import { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  FileText,
  Gavel,
  Users,
  BarChart3,
  Settings as SettingsIcon,
  Bell,
  LogOut,
  Menu,
  X,
  Home,
  ClipboardCheck,
  Shield,
} from 'lucide-react';

interface LayoutProps {
  user: any;
  onLogout: () => void;
}

export function Layout({ user, onLogout }: LayoutProps) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const roleLabel = user.role.split('_').map((w: string) => 
    w.charAt(0).toUpperCase() + w.slice(1)
  ).join(' ');

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home, roles: ['all'] },
    { 
      name: 'Purchase Requisitions', 
      href: '/requisitions', 
      icon: FileText, 
      roles: ['requestor', 'procurement_officer', 'finance_officer', 'country_director', 'auditor'] 
    },
    { 
      name: 'Tenders', 
      href: '/tenders', 
      icon: Gavel, 
      roles: ['procurement_officer', 'country_director', 'auditor'] 
    },
    { 
      name: 'Bid Evaluation', 
      href: '/evaluations', 
      icon: ClipboardCheck, 
      roles: ['procurement_officer', 'auditor'] 
    },
    { 
      name: 'Vendor Management', 
      href: '/vendors', 
      icon: Users, 
      roles: ['procurement_officer', 'auditor'] 
    },
    { 
      name: 'Audit Log', 
      href: '/audit', 
      icon: Shield, 
      roles: ['auditor', 'country_director'] 
    },
    { 
      name: 'Reports', 
      href: '/reports', 
      icon: BarChart3, 
      roles: ['procurement_officer', 'finance_officer', 'country_director', 'auditor'] 
    },
    { 
      name: 'Settings', 
      href: '/settings', 
      icon: SettingsIcon, 
      roles: ['procurement_officer', 'country_director'] 
    },
  ];

  const visibleNavigation = navigation.filter(item => 
    item.roles.includes('all') || item.roles.includes(user.role)
  );

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-gray-900">ActionAid Rwanda</div>
                <div className="text-xs text-gray-500">e-Procurement System</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-100 text-blue-700 text-sm font-medium">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    <div className="text-xs text-gray-500">{roleLabel}</div>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="font-medium">{user.name}</span>
                    <span className="text-xs text-gray-500 font-normal">{user.email}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-[57px] left-0 z-30 h-[calc(100vh-57px)] w-64 bg-white border-r border-gray-200
          transition-transform duration-300 lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <nav className="p-4 space-y-1">
            {visibleNavigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${active 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="bg-white text-xs">MVP v1.0</Badge>
              </div>
              <p className="text-xs text-gray-600">
                Prototype system for demonstration purposes
              </p>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
