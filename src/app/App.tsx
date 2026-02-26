import { useState, useEffect } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router';
import { Toaster } from './components/ui/sonner';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { PurchaseRequisitions } from './pages/PurchaseRequisitions';
import { CreateRequisition } from './pages/CreateRequisition';
import { Tenders } from './pages/Tenders';
import { CreateTender } from './pages/CreateTender';
import { TenderDetails } from './pages/TenderDetails';
import { VendorManagement } from './pages/VendorManagement';
import { VendorPortal } from './pages/VendorPortal';
import { BidEvaluation } from './pages/BidEvaluation';
import { AuditLog } from './pages/AuditLog';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

// Mock user data
const MOCK_USERS = {
  'procurement@actionaid.rw': { role: 'procurement_officer', name: 'Jean-Claude Mugabo', password: 'demo' },
  'requester@actionaid.rw': { role: 'requestor', name: 'Sarah Uwera', password: 'demo' },
  'finance@actionaid.rw': { role: 'finance_officer', name: 'Eric Nkurunziza', password: 'demo' },
  'director@actionaid.rw': { role: 'country_director', name: 'Patricia Mukeshimana', password: 'demo' },
  'auditor@actionaid.rw': { role: 'auditor', name: 'David Habimana', password: 'demo' },
};

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved session
    const savedUser = localStorage.getItem('aa_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (email: string, password: string) => {
    const mockUser = MOCK_USERS[email as keyof typeof MOCK_USERS];
    if (mockUser && mockUser.password === password) {
      const userData = { email, ...mockUser };
      setUser(userData);
      localStorage.setItem('aa_user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aa_user');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout user={user} onLogout={handleLogout} />,
      children: [
        { index: true, element: <Dashboard user={user} /> },
        { path: 'requisitions', element: <PurchaseRequisitions user={user} /> },
        { path: 'requisitions/new', element: <CreateRequisition user={user} /> },
        { path: 'tenders', element: <Tenders user={user} /> },
        { path: 'tenders/new', element: <CreateTender user={user} /> },
        { path: 'tenders/:id', element: <TenderDetails user={user} /> },
        { path: 'vendors', element: <VendorManagement user={user} /> },
        { path: 'vendor-portal', element: <VendorPortal user={user} /> },
        { path: 'evaluations', element: <BidEvaluation user={user} /> },
        { path: 'audit', element: <AuditLog user={user} /> },
        { path: 'reports', element: <Reports user={user} /> },
        { path: 'settings', element: <Settings user={user} /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}
