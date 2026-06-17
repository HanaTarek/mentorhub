import React from 'react';
import { Star, MapPin, Calendar, ThumbsUp } from 'lucide-react';

interface MentorCardProps {
  mentor: {
    id: string;
    name: string;
    title: string;
    department: string;
    location: string;
    skills: string[];
    rating: number;
    totalSessions: number;
    avatar: string;
    endorsements?: number;
  };
  onClick: () => void;
}

export function MentorCard({ mentor, onClick }: MentorCardProps) {
  return (
    <div 
      className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <img
          src={mentor.avatar}
          alt={mentor.name}
          className="w-16 h-16 rounded-full object-cover group-hover:scale-105 transition-transform"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {mentor.name}
            </h3>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">{mentor.rating}</span>
              <span className="text-sm text-gray-500">({mentor.totalSessions})</span>
            </div>
          </div>
          
          <p className="text-gray-600 mb-1">{mentor.title}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
            <span>{mentor.department}</span>
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>{mentor.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {mentor.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full font-medium"
              >
                {skill}
              </span>
            ))}
            {mentor.skills.length > 3 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                +{mentor.skills.length - 3} more
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{mentor.totalSessions} sessions</span>
              </div>
              {mentor.endorsements && (
                <div className="flex items-center space-x-1">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{mentor.endorsements} endorsements</span>
                </div>
              )}
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
              View Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}