import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, supabase } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        // Fetch user profile with role
        const storedUser = localStorage.getItem('eprocUser');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      }
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    // Demo login - in production this would authenticate with Supabase
    const demoUsers: User[] = [
      {
        id: '1',
        email: 'requestor@actionaid.rw',
        full_name: 'Jean-Claude Mukiza',
        role: UserRole.REQUESTOR,
        department: 'Program Operations',
        phone: '+250 788 123 456',
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        email: 'procurement@actionaid.rw',
        full_name: 'Grace Uwera',
        role: UserRole.PROCUREMENT_OFFICER,
        department: 'Procurement & Logistics',
        phone: '+250 788 234 567',
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        email: 'finance@actionaid.rw',
        full_name: 'Patrick Habimana',
        role: UserRole.FINANCE_OFFICER,
        department: 'Finance',
        phone: '+250 788 345 678',
        created_at: new Date().toISOString()
      },
      {
        id: '4',
        email: 'director@actionaid.rw',
        full_name: 'Dr. Claudine Ndayisenga',
        role: UserRole.COUNTRY_DIRECTOR,
        department: 'Executive',
        phone: '+250 788 456 789',
        created_at: new Date().toISOString()
      },
      {
        id: '5',
        email: 'vendor@example.rw',
        full_name: 'Rwanda Tech Solutions Ltd',
        role: UserRole.VENDOR,
        phone: '+250 788 567 890',
        created_at: new Date().toISOString()
      }
    ];

    const foundUser = demoUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('eprocUser', JSON.stringify(foundUser));
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    localStorage.removeItem('eprocUser');
  };

  const hasRole = (role: UserRole) => {
    return user?.role === role;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
