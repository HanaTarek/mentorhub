import React from 'react';
import { Users, Calendar, Star, TrendingUp, AlertTriangle, Award } from 'lucide-react';

const statsData = [
  { label: 'Total Users', value: '248', change: '+12%', icon: Users, color: 'blue' },
  { label: 'Active Mentors', value: '67', change: '+8%', icon: Award, color: 'green' },
  { label: 'Sessions This Month', value: '142', change: '+24%', icon: Calendar, color: 'purple' },
  { label: 'Average Rating', value: '4.6', change: '+0.2', icon: Star, color: 'yellow' }
];

const topSkills = [
  { skill: 'Python', mentors: 12, requests: 28 },
  { skill: 'Leadership', mentors: 8, requests: 24 },
  { skill: 'Data Analysis', mentors: 6, requests: 22 },
  { skill: 'Project Management', mentors: 10, requests: 18 },
  { skill: 'Machine Learning', mentors: 4, requests: 16 }
];

const recentActivity = [
  { user: 'Emily Rodriguez', action: 'booked a session', mentor: 'Michael Chen', time: '2 hours ago' },
  { user: 'James Wilson', action: 'completed feedback for', mentor: 'Sarah Johnson', time: '4 hours ago' },
  { user: 'Lisa Park', action: 'joined as a mentor', mentor: '', time: '1 day ago' },
  { user: 'Alex Thompson', action: 'endorsed skill Python for', mentor: 'Michael Chen', time: '2 days ago' }
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor platform activity and manage users</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            yellow: 'bg-yellow-100 text-yellow-600'
          };

          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-green-600 text-sm font-medium">{stat.change}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Analytics */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Skills in Demand</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {topSkills.map((item, index) => (
              <div key={item.skill} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">#{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.skill}</p>
                    <p className="text-sm text-gray-500">{item.mentors} mentors available</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{item.requests}</p>
                  <p className="text-sm text-gray-500">requests</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <AlertTriangle className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                    {activity.mentor && <span className="font-medium"> {activity.mentor}</span>}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left">
            <Users className="h-8 w-8 text-blue-600 mb-2" />
            <h4 className="font-medium text-gray-900">Manage Users</h4>
            <p className="text-sm text-gray-600">Add, edit, or deactivate user accounts</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-left">
            <Award className="h-8 w-8 text-green-600 mb-2" />
            <h4 className="font-medium text-gray-900">Skill Management</h4>
            <p className="text-sm text-gray-600">Update skills database and categories</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-left">
            <TrendingUp className="h-8 w-8 text-purple-600 mb-2" />
            <h4 className="font-medium text-gray-900">Analytics Report</h4>
            <p className="text-sm text-gray-600">Generate detailed usage analytics</p>
          </button>
        </div>
      </div>
    </div>
  );
}