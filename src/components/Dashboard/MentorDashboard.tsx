import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Star, MessageCircle, Clock, CheckCircle, Settings } from 'lucide-react';

const upcomingSessions = [
  {
    id: '1',
    mentee: 'Emily Rodriguez',
    skill: 'Python',
    date: '2024-01-15',
    time: '14:00',
    status: 'confirmed',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    mentee: 'James Wilson',
    skill: 'System Design',
    date: '2024-01-16',
    time: '10:00',
    status: 'pending',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const recentFeedback = [
  {
    mentee: 'Emily Rodriguez',
    rating: 5,
    comment: 'Excellent session! Michael explained complex concepts clearly.',
    date: '2024-01-10'
  },
  {
    mentee: 'Alex Thompson',
    rating: 4,
    comment: 'Very helpful with machine learning fundamentals.',
    date: '2024-01-08'
  }
];

export function MentorDashboard() {
  const navigate = useNavigate();

  const handleUpdateAvailability = () => {
    navigate('/profile');
  };

  const handleViewMentees = () => {
    navigate('/mentees');
  };

  const handleViewReviews = () => {
    navigate('/reviews');
  };

  const handleScheduleSessions = () => {
    navigate('/sessions');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mentor Dashboard</h1>
          <p className="text-gray-600">Manage your mentoring sessions and track your impact</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleUpdateAvailability}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Settings className="h-4 w-4" />
            <span>Update Availability</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">24</p>
            <p className="text-gray-600 text-sm">Active Mentees</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">8</p>
            <p className="text-gray-600 text-sm">Sessions This Week</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">4.8</p>
            <p className="text-gray-600 text-sm">Average Rating</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <MessageCircle className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">45</p>
            <p className="text-gray-600 text-sm">Total Sessions</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Sessions */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Sessions</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <img
                    src={session.avatar}
                    alt={session.mentee}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{session.mentee}</p>
                    <p className="text-sm text-gray-500">{session.skill}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-1">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{session.time}</span>
                  </div>
                  <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                    session.status === 'confirmed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {session.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Feedback */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Feedback</h3>
            <Star className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentFeedback.map((feedback, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{feedback.mentee}</p>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{feedback.comment}</p>
                <p className="text-xs text-gray-500">{feedback.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Offered */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills You Offer</h3>
        <div className="flex flex-wrap gap-3">
          {['Python', 'Machine Learning', 'System Design'].map((skill) => (
            <div key={skill} className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full">
              <span className="text-blue-700 font-medium">{skill}</span>
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm text-gray-600">12 endorsements</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={handleViewMentees}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
          >
            <Users className="h-8 w-8 text-blue-600 mb-2" />
            <h4 className="font-medium text-gray-900">View My Mentees</h4>
            <p className="text-sm text-gray-600">Manage your current mentees and their progress</p>
          </button>
          <button 
            onClick={handleScheduleSessions}
            className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-left"
          >
            <Calendar className="h-8 w-8 text-green-600 mb-2" />
            <h4 className="font-medium text-gray-900">Schedule Sessions</h4>
            <p className="text-sm text-gray-600">Book new mentoring sessions</p>
          </button>
          <button 
            onClick={handleViewReviews}
            className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-left"
          >
            <Star className="h-8 w-8 text-purple-600 mb-2" />
            <h4 className="font-medium text-gray-900">View Reviews</h4>
            <p className="text-sm text-gray-600">Check feedback from your mentees</p>
          </button>
        </div>
      </div>
    </div>
  );
}