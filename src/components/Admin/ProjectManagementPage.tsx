import React, { useState } from 'react';
import { 
  FolderPlus, 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  Users, 
  Target,
  Calendar,
  BarChart3,
  Settings,
  UserPlus,
  UserMinus,
  Eye,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'paused';
  startDate: string;
  endDate: string;
  maxMentors: number;
  maxMentees: number;
  currentMentors: number;
  currentMentees: number;
  goals: string[];
  kpis: {
    name: string;
    target: number;
    current: number;
    unit: string;
  }[];
  assignedMentors: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  }[];
  assignedMentees: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  }[];
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Python Mastery Program',
    description: 'Comprehensive Python training program for finance professionals',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2024-06-30',
    maxMentors: 5,
    maxMentees: 20,
    currentMentors: 3,
    currentMentees: 15,
    goals: [
      'Master Python fundamentals',
      'Learn data analysis with pandas',
      'Build financial models',
      'Complete 3 real-world projects'
    ],
    kpis: [
      { name: 'Completion Rate', target: 85, current: 78, unit: '%' },
      { name: 'Session Hours', target: 200, current: 156, unit: 'hrs' },
      { name: 'Projects Completed', target: 60, current: 45, unit: 'projects' }
    ],
    assignedMentors: [
      {
        id: '2',
        name: 'Michael Chen',
        email: 'michael.chen@bank.com',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        id: '4',
        name: 'David Wilson',
        email: 'david.wilson@bank.com',
        avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ],
    assignedMentees: [
      {
        id: '3',
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@bank.com',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ]
  },
  {
    id: '2',
    name: 'Leadership Development Track',
    description: 'Executive leadership skills development for senior staff',
    status: 'active',
    startDate: '2024-02-01',
    endDate: '2024-08-31',
    maxMentors: 8,
    maxMentees: 25,
    currentMentors: 6,
    currentMentees: 18,
    goals: [
      'Develop leadership competencies',
      'Improve team management skills',
      'Strategic thinking development',
      'Executive presence training'
    ],
    kpis: [
      { name: 'Leadership Assessment Score', target: 4.5, current: 4.2, unit: '/5' },
      { name: 'Team Satisfaction', target: 90, current: 87, unit: '%' },
      { name: 'Promotion Rate', target: 30, current: 25, unit: '%' }
    ],
    assignedMentors: [],
    assignedMentees: []
  },
  {
    id: '3',
    name: 'Data Science Bootcamp',
    description: 'Intensive data science training for analysts',
    status: 'completed',
    startDate: '2023-09-01',
    endDate: '2023-12-31',
    maxMentors: 4,
    maxMentees: 15,
    currentMentors: 4,
    currentMentees: 12,
    goals: [
      'Master statistical analysis',
      'Learn machine learning basics',
      'Build predictive models',
      'Present data insights'
    ],
    kpis: [
      { name: 'Completion Rate', target: 80, current: 92, unit: '%' },
      { name: 'Certification Rate', target: 75, current: 83, unit: '%' },
      { name: 'Job Placement', target: 60, current: 75, unit: '%' }
    ],
    assignedMentors: [],
    assignedMentees: []
  }
];

const availableUsers = [
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@bank.com',
    role: 'mentor',
    skills: ['Python', 'Machine Learning', 'System Design'],
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@bank.com',
    role: 'mentee',
    skills: ['Data Analysis', 'Python', 'Financial Modeling'],
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '4',
    name: 'David Wilson',
    email: 'david.wilson@bank.com',
    role: 'mentor',
    skills: ['Financial Analysis', 'Risk Management', 'Leadership'],
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '5',
    name: 'Lisa Park',
    email: 'lisa.park@bank.com',
    role: 'mentor',
    skills: ['Product Strategy', 'User Research', 'Analytics'],
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export function ProjectManagementPage() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showProjectDetails, setShowProjectDetails] = useState(false);
  const [showAssignUsers, setShowAssignUsers] = useState(false);
  const [assignmentType, setAssignmentType] = useState<'mentor' | 'mentee'>('mentor');

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-blue-600" />;
      case 'paused':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      completed: 'bg-blue-100 text-blue-700',
      paused: 'bg-yellow-100 text-yellow-700'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${styles[status as keyof typeof styles]}`}>
        {getStatusIcon(status)}
        <span className="ml-1 capitalize">{status}</span>
      </span>
    );
  };

  const assignUserToProject = (projectId: string, userId: string, type: 'mentor' | 'mentee') => {
    const user = availableUsers.find(u => u.id === userId);
    if (!user) return;

    setProjects(prev => prev.map(project => {
      if (project.id === projectId) {
        if (type === 'mentor' && project.currentMentors < project.maxMentors) {
          return {
            ...project,
            assignedMentors: [...project.assignedMentors, {
              id: user.id,
              name: user.name,
              email: user.email,
              avatar: user.avatar
            }],
            currentMentors: project.currentMentors + 1
          };
        } else if (type === 'mentee' && project.currentMentees < project.maxMentees) {
          return {
            ...project,
            assignedMentees: [...project.assignedMentees, {
              id: user.id,
              name: user.name,
              email: user.email,
              avatar: user.avatar
            }],
            currentMentees: project.currentMentees + 1
          };
        }
      }
      return project;
    }));
  };

  const removeUserFromProject = (projectId: string, userId: string, type: 'mentor' | 'mentee') => {
    setProjects(prev => prev.map(project => {
      if (project.id === projectId) {
        if (type === 'mentor') {
          return {
            ...project,
            assignedMentors: project.assignedMentors.filter(m => m.id !== userId),
            currentMentors: project.currentMentors - 1
          };
        } else {
          return {
            ...project,
            assignedMentees: project.assignedMentees.filter(m => m.id !== userId),
            currentMentees: project.currentMentees - 1
          };
        }
      }
      return project;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Project Management</h1>
          <p className="text-gray-600">Create and manage mentorship projects with specific goals and KPIs</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowCreateProject(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <FolderPlus className="h-4 w-4" />
            <span>Create Project</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FolderPlus className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
            <p className="text-gray-600 text-sm">Total Projects</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {projects.filter(p => p.status === 'active').length}
            </p>
            <p className="text-gray-600 text-sm">Active Projects</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {projects.reduce((sum, p) => sum + p.currentMentors + p.currentMentees, 0)}
            </p>
            <p className="text-gray-600 text-sm">Total Participants</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Target className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {projects.filter(p => p.status === 'completed').length}
            </p>
            <p className="text-gray-600 text-sm">Completed</p>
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
              placeholder="Search projects by name or description..."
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
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                  {getStatusBadge(project.status)}
                </div>
                <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{project.startDate} - {project.endDate}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Mentors</span>
                  <span className="text-gray-900">{project.currentMentors}/{project.maxMentors}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(project.currentMentors / project.maxMentors) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Mentees</span>
                  <span className="text-gray-900">{project.currentMentees}/{project.maxMentees}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${(project.currentMentees / project.maxMentees) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* KPIs */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Key Performance Indicators</h4>
              <div className="grid grid-cols-1 gap-2">
                {project.kpis.slice(0, 2).map((kpi) => (
                  <div key={kpi.name} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{kpi.name}</span>
                    <span className={`font-medium ${
                      kpi.current >= kpi.target ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {kpi.current}/{kpi.target} {kpi.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setSelectedProject(project);
                    setAssignmentType('mentor');
                    setShowAssignUsers(true);
                  }}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center space-x-1"
                  disabled={project.currentMentors >= project.maxMentors}
                >
                  <UserPlus className="h-3 w-3" />
                  <span>Add Mentor</span>
                </button>
                
                <button
                  onClick={() => {
                    setSelectedProject(project);
                    setAssignmentType('mentee');
                    setShowAssignUsers(true);
                  }}
                  className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors flex items-center space-x-1"
                  disabled={project.currentMentees >= project.maxMentees}
                >
                  <UserPlus className="h-3 w-3" />
                  <span>Add Mentee</span>
                </button>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setSelectedProject(project);
                    setShowProjectDetails(true);
                  }}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Eye className="h-4 w-4" />
                </button>
                
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                  <Settings className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <FolderPlus className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria or create a new project</p>
          <button
            onClick={() => setShowCreateProject(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Project
          </button>
        </div>
      )}

      {/* Assign Users Modal */}
      {showAssignUsers && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Assign {assignmentType === 'mentor' ? 'Mentors' : 'Mentees'} to {selectedProject.name}
            </h3>
            
            <div className="space-y-4">
              {availableUsers
                .filter(user => user.role === assignmentType)
                .filter(user => 
                  assignmentType === 'mentor' 
                    ? !selectedProject.assignedMentors.some(m => m.id === user.id)
                    : !selectedProject.assignedMentees.some(m => m.id === user.id)
                )
                .map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {user.skills.slice(0, 3).map((skill) => (
                            <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => assignUserToProject(selectedProject.id, user.id, assignmentType)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Assign
                    </button>
                  </div>
                ))}
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowAssignUsers(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}