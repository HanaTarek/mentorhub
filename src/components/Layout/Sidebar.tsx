import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Calendar, 
  MessageCircle, 
  BarChart3, 
  Settings,
  Search,
  Star,
  UserCheck,
  User,
  FolderOpen,
  TrendingUp
} from 'lucide-react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  roles: string[];
}

const navigationItems: NavItem[] = [
  {
    icon: <Home className="h-5 w-5" />,
    label: 'Dashboard',
    href: '/dashboard',
    roles: ['admin', 'mentor', 'mentee']
  },
  {
    icon: <User className="h-5 w-5" />,
    label: 'Profile',
    href: '/profile',
    roles: ['admin', 'mentor', 'mentee']
  },
  {
    icon: <Search className="h-5 w-5" />,
    label: 'Find Mentors',
    href: '/mentors',
    roles: ['mentee']
  },
  {
    icon: <Users className="h-5 w-5" />,
    label: 'My Mentees',
    href: '/mentees',
    roles: ['mentor']
  },
  {
    icon: <FolderOpen className="h-5 w-5" />,
    label: 'My Projects',
    href: '/mentor-projects',
    roles: ['mentor']
  },
  {
    icon: <Star className="h-5 w-5" />,
    label: 'My Reviews',
    href: '/reviews',
    roles: ['mentor']
  },
  {
    icon: <Calendar className="h-5 w-5" />,
    label: 'Sessions',
    href: '/sessions',
    roles: ['mentor', 'mentee']
  },
  {
    icon: <MessageCircle className="h-5 w-5" />,
    label: 'Feedback',
    href: '/feedback',
    roles: ['mentor', 'mentee']
  },
  {
    icon: <TrendingUp className="h-5 w-5" />,
    label: 'Analytics',
    href: '/analytics',
    roles: ['admin']
  },
  {
    icon: <UserCheck className="h-5 w-5" />,
    label: 'User Management',
    href: '/users',
    roles: ['admin']
  },
  {
    icon: <FolderOpen className="h-5 w-5" />,
    label: 'Project Management',
    href: '/projects',
    roles: ['admin']
  },
  {
    icon: <Settings className="h-5 w-5" />,
    label: 'Settings',
    href: '/settings',
    roles: ['admin', 'mentor', 'mentee']
  }
];

export function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const visibleItems = navigationItems.filter(item => 
    item.roles.includes(user.role)
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Navigation</h2>
        <nav className="space-y-2">
          {visibleItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <button
                key={item.href}
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}