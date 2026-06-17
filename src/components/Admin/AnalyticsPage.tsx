import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Star, 
  Award, 
  BarChart3,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';

const analyticsData = {
  overview: {
    totalUsers: 248,
    activeUsers: 186,
    totalSessions: 1247,
    avgRating: 4.6,
    growthRate: 12.5
  },
  skillsAnalytics: [
    { skill: 'Python', demand: 85, supply: 12, gap: 73, trend: 'up' },
    { skill: 'Leadership', demand: 78, supply: 8, gap: 70, trend: 'up' },
    { skill: 'Data Analysis', demand: 72, supply: 6, gap: 66, trend: 'up' },
    { skill: 'Machine Learning', demand: 65, supply: 4, gap: 61, trend: 'up' },
    { skill: 'Project Management', demand: 58, supply: 10, gap: 48, trend: 'stable' },
    { skill: 'React', demand: 45, supply: 15, gap: 30, trend: 'down' },
    { skill: 'Financial Analysis', demand: 42, supply: 8, gap: 34, trend: 'stable' },
    { skill: 'System Design', demand: 38, supply: 5, gap: 33, trend: 'up' }
  ],
  departmentStats: [
    { department: 'Technology', mentors: 28, mentees: 85, sessions: 456, avgRating: 4.7 },
    { department: 'Finance', mentors: 15, mentees: 42, sessions: 287, avgRating: 4.5 },
    { department: 'Product', mentors: 12, mentees: 38, sessions: 234, avgRating: 4.6 },
    { department: 'Marketing', mentors: 8, mentees: 28, sessions: 156, avgRating: 4.4 },
    { department: 'Operations', mentors: 4, mentees: 15, sessions: 114, avgRating: 4.8 }
  ],
  monthlyTrends: [
    { month: 'Jan', sessions: 89, users: 156, rating: 4.3 },
    { month: 'Feb', sessions: 124, users: 178, rating: 4.4 },
    { month: 'Mar', sessions: 156, users: 195, rating: 4.5 },
    { month: 'Apr', sessions: 189, users: 212, rating: 4.6 },
    { month: 'May', sessions: 234, users: 235, rating: 4.6 },
    { month: 'Jun', sessions: 267, users: 248, rating: 4.6 }
  ]
};

export function AnalyticsPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [dateRange, setDateRange] = useState('6months');

  const exportData = (format: 'csv' | 'excel') => {
    console.log(`Exporting analytics data as ${format}`);
    // In a real app, this would generate and download the file
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights into platform usage and performance</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => exportData('csv')}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => exportData('excel')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="All">All Departments</option>
            <option value="Technology">Technology</option>
            <option value="Finance">Finance</option>
            <option value="Product">Product</option>
            <option value="Marketing">Marketing</option>
            <option value="Operations">Operations</option>
          </select>
          
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
          
          <button className="px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center space-x-1">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">+{analyticsData.overview.growthRate}%</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.totalUsers}</p>
            <p className="text-gray-600 text-sm">Total Users</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">+8.2%</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.activeUsers}</p>
            <p className="text-gray-600 text-sm">Active Users</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">+24%</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.totalSessions}</p>
            <p className="text-gray-600 text-sm">Total Sessions</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">+0.2</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.avgRating}</p>
            <p className="text-gray-600 text-sm">Avg Rating</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Award className="h-6 w-6 text-orange-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">+15%</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">67</p>
            <p className="text-gray-600 text-sm">Active Mentors</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Gap Analysis */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Skills Gap Analysis</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {analyticsData.skillsAnalytics.slice(0, 6).map((skill) => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{skill.skill}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-red-600 font-medium">Gap: {skill.gap}</span>
                    <div className={`w-2 h-2 rounded-full ${
                      skill.trend === 'up' ? 'bg-red-500' : 
                      skill.trend === 'down' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Demand</span>
                      <span>{skill.demand}</span>
                    </div>
                    <div className="w-full bg-red-100 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${(skill.demand / 100) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Supply</span>
                      <span>{skill.supply}</span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(skill.supply / skill.demand) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Department Performance</h3>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {analyticsData.departmentStats.map((dept) => (
              <div key={dept.department} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{dept.department}</h4>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{dept.avgRating}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Mentors</p>
                    <p className="font-medium text-blue-600">{dept.mentors}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Mentees</p>
                    <p className="font-medium text-green-600">{dept.mentees}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Sessions</p>
                    <p className="font-medium text-purple-600">{dept.sessions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Monthly Trends</h3>
          <TrendingUp className="h-5 w-5 text-gray-400" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Month</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Sessions</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Active Users</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Avg Rating</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Growth</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.monthlyTrends.map((month, index) => {
                const prevMonth = analyticsData.monthlyTrends[index - 1];
                const growth = prevMonth 
                  ? ((month.sessions - prevMonth.sessions) / prevMonth.sessions * 100).toFixed(1)
                  : '0';
                
                return (
                  <tr key={month.month} className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-900">{month.month}</td>
                    <td className="py-3 px-4 text-gray-600">{month.sessions}</td>
                    <td className="py-3 px-4 text-gray-600">{month.users}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-gray-600">{month.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-sm font-medium ${
                        parseFloat(growth) > 0 ? 'text-green-600' : 
                        parseFloat(growth) < 0 ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {parseFloat(growth) > 0 ? '+' : ''}{growth}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}