import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Calendar, 
  MessageCircle, 
  Star, 
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  Award,
  TrendingUp,
  Eye,
  MoreVertical
} from 'lucide-react';

interface Mentee {
  id: string;
  name: string;
  email: string;
  jobTitle: string;
  department: string;
  location: string;
  avatar: string;
  skillsLearning: string[];
  joinDate: string;
  lastSession: string;
  totalSessions: number;
  progress: number;
  status: 'active' | 'inactive' | 'completed';
  nextSession?: {
    date: string;
    time: string;
    skill: string;
  };
}

const mockMentees: Mentee[] = [
  {
    id: '1',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@bank.com',
    jobTitle: 'Financial Analyst',
    department: 'Finance',
    location: 'Chicago',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    skillsLearning: ['Python', 'Data Analysis', 'Financial Modeling'],
    joinDate: '2023-08-10',
    lastSession: '2024-01-12',
    totalSessions: 16,
    progress: 75,
    status: 'active',
    nextSession: {
      date: '2024-01-15',
      time: '14:00',
      skill: 'Python'
    }
  },
  {
    id: '2',
    name: 'James Wilson',
    email: 'james.wilson@bank.com',
    jobTitle: 'Junior Developer',
    department: 'Technology',
    location: 'New York',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    skillsLearning: ['System Design', 'Machine Learning'],
    joinDate: '2023-09-15',
    lastSession: '2024-01-10',
    totalSessions: 12,
    progress: 60,
    status: 'active',
    nextSession: {
      date: '2024-01-16',
      time: '10:00',
      skill: 'System Design'
    }
  },
  {
    id: '3',
    name: 'Alex Thompson',
    email: 'alex.thompson@bank.com',
    jobTitle: 'Data Analyst',
    department: 'Analytics',
    location: 'San Francisco',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    skillsLearning: ['Machine Learning', 'Python'],
    joinDate: '2023-07-20',
    lastSession: '2024-01-08',
    totalSessions: 24,
    progress: 85,
    status: 'active'
  },
  {
    id: '4',
    name: 'Sarah Kim',
    email: 'sarah.kim@bank.com',
    jobTitle: 'Business Analyst',
    department: 'Operations',
    location: 'Seattle',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    skillsLearning: ['Data Analysis', 'SQL'],
    joinDate: '2023-06-01',
    lastSession: '2023-12-15',
    totalSessions: 8,
    progress: 40,
    status: 'inactive'
  }
];

export function MyMentees() {
  const [mentees] = useState<Mentee[]>(mockMentees);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedMentee, setSelectedMentee] = useState<Mentee | null>(null);
  const [showMenteeDetails, setShowMenteeDetails] = useState(false);

  const filteredMentees = mentees.filter(mentee => {
    const matchesSearch = mentee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentee.skillsLearning.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = selectedStatus === 'all' || mentee.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      inactive: 'bg-yellow-100 text-yellow-700',
      completed: 'bg-blue-100 text-blue-700'
    };
    
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${styles[status as keyof typeof styles]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const scheduleSession = (menteeId: string) => {
    console.log('Scheduling session with mentee:', menteeId);
    // In a real app, this would open a scheduling modal
  };

  const sendMessage = (menteeId: string) => {
    console.log('Sending message to mentee:', menteeId);
    // In a real app, this would open a messaging interface
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Mentees</h1>
          <p className="text-gray-600">Manage and track your mentees' progress</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{mentees.length}</p>
            <p className="text-gray-600 text-sm">Total Mentees</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {mentees.filter(m => m.status === 'active').length}
            </p>
            <p className="text-gray-600 text-sm">Active Mentees</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {mentees.reduce((sum, m) => sum + m.totalSessions, 0)}
            </p>
            <p className="text-gray-600 text-sm">Total Sessions</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Award className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(mentees.reduce((sum, m) => sum + m.progress, 0) / mentees.length)}%
            </p>
            <p className="text-gray-600 text-sm">Avg Progress</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search mentees by name, email, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Mentees Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredMentees.map((mentee) => (
          <div key={mentee.id} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <img
                  src={mentee.avatar}
                  alt={mentee.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{mentee.name}</h3>
                  <p className="text-gray-600 text-sm">{mentee.jobTitle}</p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{mentee.department}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{mentee.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              {getStatusBadge(mentee.status)}
            </div>

            {/* Skills Learning */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Learning Skills:</p>
              <div className="flex flex-wrap gap-2">
                {mentee.skillsLearning.map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Overall Progress</span>
                <span className="text-gray-900 font-medium">{mentee.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${mentee.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Session Info */}
            <div className="mb-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Total Sessions: {mentee.totalSessions}</span>
                <span>Last Session: {mentee.lastSession}</span>
              </div>
            </div>

            {/* Next Session */}
            {mentee.nextSession && (
              <div className="mb-4 p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-800">Next Session:</span>
                  <span className="text-green-700">
                    {mentee.nextSession.date} at {mentee.nextSession.time} - {mentee.nextSession.skill}
                  </span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <button
                  onClick={() => scheduleSession(mentee.id)}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center space-x-1"
                >
                  <Calendar className="h-3 w-3" />
                  <span>Schedule</span>
                </button>
                
                <button
                  onClick={() => sendMessage(mentee.id)}
                  className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors flex items-center space-x-1"
                >
                  <MessageCircle className="h-3 w-3" />
                  <span>Message</span>
                </button>
              </div>
              
              <button
                onClick={() => {
                  setSelectedMentee(mentee);
                  setShowMenteeDetails(true);
                }}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredMentees.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No mentees found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters</p>
        </div>
      )}

      {/* Mentee Details Modal */}
      {showMenteeDetails && selectedMentee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Mentee Details</h3>
              <button
                onClick={() => setShowMenteeDetails(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedMentee.avatar}
                  alt={selectedMentee.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{selectedMentee.name}</h4>
                  <p className="text-gray-600">{selectedMentee.jobTitle}</p>
                  <p className="text-sm text-gray-500">{selectedMentee.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">Department</p>
                  <p className="text-gray-900">{selectedMentee.department}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Location</p>
                  <p className="text-gray-900">{selectedMentee.location}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Join Date</p>
                  <p className="text-gray-900">{selectedMentee.joinDate}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Total Sessions</p>
                  <p className="text-gray-900">{selectedMentee.totalSessions}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Skills Learning</p>
                <div className="flex flex-wrap gap-2">
                  {selectedMentee.skillsLearning.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full"
                    style={{ width: `${selectedMentee.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{selectedMentee.progress}% completed</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}