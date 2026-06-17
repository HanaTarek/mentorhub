import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  employeeNumber: string;
  department: string;
  location: string;
  jobTitle: string;
  role: 'admin' | 'mentor' | 'mentee';
  skills: {
    offered: string[];
    sought: string[];
  };
  availability?: {
    days: string[];
    timeSlots: string[];
  };
  rating?: number;
  totalSessions?: number;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  switchRole: (role: 'mentor' | 'mentee') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@bank.com',
    employeeNumber: 'EEN001',
    department: 'Technology',
    location: 'New York',
    jobTitle: 'Senior Software Engineer',
    role: 'admin',
    skills: { offered: ['React', 'Node.js', 'Leadership'], sought: [] },
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@bank.com',
    employeeNumber: 'EEN002',
    department: 'Technology',
    location: 'San Francisco',
    jobTitle: 'Principal Engineer',
    role: 'mentor',
    skills: { offered: ['Python', 'Machine Learning', 'System Design'], sought: [] },
    availability: { days: ['Monday', 'Wednesday', 'Friday'], timeSlots: ['10:00-11:00', '14:00-15:00'] },
    rating: 4.8,
    totalSessions: 45,
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@bank.com',
    employeeNumber: 'EEN003',
    department: 'Finance',
    location: 'Chicago',
    jobTitle: 'Financial Analyst',
    role: 'mentee',
    skills: { offered: [], sought: ['Data Analysis', 'Python', 'Financial Modeling'] },
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored authentication
    const storedUser = localStorage.getItem('mentor-hub-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Mock authentication - in real app, this would be an API call
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser && password === 'password') {
      setUser(foundUser);
      localStorage.setItem('mentor-hub-user', JSON.stringify(foundUser));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mentor-hub-user');
  };

  const switchRole = (role: 'mentor' | 'mentee') => {
    if (user) {
      const updatedUser = { ...user, role };
      setUser(updatedUser);
      localStorage.setItem('mentor-hub-user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}