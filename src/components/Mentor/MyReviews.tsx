import React, { useState } from 'react';
import { 
  Star, 
  Search, 
  Filter, 
  Calendar, 
  User, 
  MessageCircle,
  ThumbsUp,
  Award,
  TrendingUp,
  Eye,
  Download
} from 'lucide-react';

interface Review {
  id: string;
  mentee: {
    name: string;
    avatar: string;
    jobTitle: string;
    department: string;
  };
  rating: number;
  comment: string;
  date: string;
  sessionTopic: string;
  skillRatings: {
    [key: string]: number;
  };
  helpful: boolean;
  response?: string;
}

const mockReviews: Review[] = [
  {
    id: '1',
    mentee: {
      name: 'Emily Rodriguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      jobTitle: 'Financial Analyst',
      department: 'Finance'
    },
    rating: 5,
    comment: 'Excellent session! Michael explained complex Python concepts clearly and provided practical examples. The hands-on coding exercises were very helpful. Looking forward to our next session on data analysis.',
    date: '2024-01-10',
    sessionTopic: 'Python Fundamentals',
    skillRatings: {
      'Technical Knowledge': 5,
      'Communication': 5,
      'Patience': 5,
      'Preparation': 4
    },
    helpful: true
  },
  {
    id: '2',
    mentee: {
      name: 'Alex Thompson',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      jobTitle: 'Data Analyst',
      department: 'Analytics'
    },
    rating: 4,
    comment: 'Very helpful with machine learning fundamentals. Michael provided great resources and explained algorithms step by step. Would appreciate more time for Q&A in future sessions.',
    date: '2024-01-08',
    sessionTopic: 'Machine Learning Basics',
    skillRatings: {
      'Technical Knowledge': 5,
      'Communication': 4,
      'Patience': 4,
      'Preparation': 4
    },
    helpful: true,
    response: 'Thank you for the feedback! I\'ll make sure to allocate more time for Q&A in our upcoming sessions.'
  },
  {
    id: '3',
    mentee: {
      name: 'James Wilson',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
      jobTitle: 'Junior Developer',
      department: 'Technology'
    },
    rating: 5,
    comment: 'Outstanding mentorship! The system design session was incredibly insightful. Michael broke down complex architectural patterns into digestible concepts. The real-world examples were particularly valuable.',
    date: '2024-01-05',
    sessionTopic: 'System Design Patterns',
    skillRatings: {
      'Technical Knowledge': 5,
      'Communication': 5,
      'Patience': 5,
      'Preparation': 5
    },
    helpful: true
  },
  {
    id: '4',
    mentee: {
      name: 'Sarah Kim',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      jobTitle: 'Business Analyst',
      department: 'Operations'
    },
    rating: 4,
    comment: 'Good session on data analysis techniques. Michael was knowledgeable and patient. The session could have been more interactive, but overall very informative.',
    date: '2024-01-03',
    sessionTopic: 'Data Analysis with Python',
    skillRatings: {
      'Technical Knowledge': 4,
      'Communication': 4,
      'Patience': 5,
      'Preparation': 4
    },
    helpful: false
  },
  {
    id: '5',
    mentee: {
      name: 'David Park',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      jobTitle: 'Software Engineer',
      department: 'Technology'
    },
    rating: 5,
    comment: 'Exceptional mentoring session! Michael\'s expertise in Python and machine learning is evident. He provided excellent career guidance and technical insights. Highly recommend!',
    date: '2023-12-28',
    sessionTopic: 'Career Development & Python',
    skillRatings: {
      'Technical Knowledge': 5,
      'Communication': 5,
      'Patience': 5,
      'Preparation': 5
    },
    helpful: true,
    response: 'Thank you for the kind words! It was great discussing your career goals and technical aspirations.'
  }
];

export function MyReviews() {
  const [reviews] = useState<Review[]>(mockReviews);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRating, setSelectedRating] = useState('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showReviewDetails, setShowReviewDetails] = useState(false);

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.mentee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.sessionTopic.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = selectedRating === 'all' || review.rating.toString() === selectedRating;

    return matchesSearch && matchesRating;
  });

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;
  const helpfulReviews = reviews.filter(r => r.helpful).length;

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / totalReviews) * 100
  }));

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'sm') => {
    const sizeClasses = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6'
    };

    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${sizeClasses[size]} ${
              i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const exportReviews = () => {
    console.log('Exporting reviews...');
    // In a real app, this would generate and download a report
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Reviews</h1>
          <p className="text-gray-600">View and manage feedback from your mentees</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={exportReviews}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{averageRating.toFixed(1)}</p>
            <p className="text-gray-600 text-sm">Average Rating</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <MessageCircle className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{totalReviews}</p>
            <p className="text-gray-600 text-sm">Total Reviews</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <ThumbsUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{helpfulReviews}</p>
            <p className="text-gray-600 text-sm">Helpful Reviews</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round((helpfulReviews / totalReviews) * 100)}%
            </p>
            <p className="text-gray-600 text-sm">Helpful Rate</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rating Distribution */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 w-12">
                  <span className="text-sm font-medium">{rating}</span>
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-8">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search reviews by mentee name or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Rating Filter */}
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <img
                  src={review.mentee.avatar}
                  alt={review.mentee.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{review.mentee.name}</h4>
                  <p className="text-sm text-gray-600">{review.mentee.jobTitle}</p>
                  <p className="text-xs text-gray-500">{review.mentee.department}</p>
                </div>
              </div>
              <div className="text-right">
                {renderStars(review.rating)}
                <p className="text-sm text-gray-500 mt-1">{review.date}</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Session: {review.sessionTopic}</span>
              </div>
              <p className="text-gray-800 leading-relaxed">{review.comment}</p>
            </div>

            {review.response && (
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                <p className="text-sm font-medium text-blue-800 mb-1">Your Response:</p>
                <p className="text-blue-700">{review.response}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                {review.helpful && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-sm">Marked as helpful</span>
                  </div>
                )}
              </div>
              
              <button
                onClick={() => {
                  setSelectedReview(review);
                  setShowReviewDetails(true);
                }}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <Star className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters</p>
        </div>
      )}

      {/* Review Details Modal */}
      {showReviewDetails && selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Review Details</h3>
              <button
                onClick={() => setShowReviewDetails(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedReview.mentee.avatar}
                  alt={selectedReview.mentee.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{selectedReview.mentee.name}</h4>
                  <p className="text-gray-600">{selectedReview.mentee.jobTitle}</p>
                  <p className="text-sm text-gray-500">{selectedReview.mentee.department}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">Session Topic</p>
                  <p className="text-gray-900">{selectedReview.sessionTopic}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Date</p>
                  <p className="text-gray-900">{selectedReview.date}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Overall Rating</p>
                {renderStars(selectedReview.rating, 'lg')}
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Skill Ratings</p>
                <div className="space-y-2">
                  {Object.entries(selectedReview.skillRatings).map(([skill, rating]) => (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="text-gray-900">{skill}</span>
                      {renderStars(rating)}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Review</p>
                <p className="text-gray-900 leading-relaxed">{selectedReview.comment}</p>
              </div>

              {selectedReview.response && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Your Response</p>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-blue-700">{selectedReview.response}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}