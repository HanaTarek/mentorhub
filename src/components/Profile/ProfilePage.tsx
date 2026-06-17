import  { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  User, 
 
  MapPin, 
  Building, 
  Calendar, 
  Star, 
  Award, 
  Edit3, 
  Save, 
  X,
  Plus,
  
  Users
} from 'lucide-react';

const allSkills = [
  'Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Data Analysis',
  'System Design', 'Leadership', 'Project Management', 'Financial Analysis',
  'Risk Management', 'Excel', 'SQL', 'Product Strategy', 'User Research',
  'Analytics', 'Agile', 'DevOps', 'Cloud Computing', 'Cybersecurity'
];

const availabilityDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = [
  '09:00-10:00', '10:00-11:00', '11:00-12:00', '13:00-14:00', 
  '14:00-15:00', '15:00-16:00', '16:00-17:00'
];

export function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    name: user?.name || '',
    jobTitle: user?.jobTitle || '',
    department: user?.department || '',
    location: user?.location || '',
    skillsOffered: user?.skills?.offered || [],
    skillsSought: user?.skills?.sought || [],
    availability: user?.availability || { days: [], timeSlots: [] }
  });

  if (!user) return null;

  const handleSave = () => {
    // In a real app, this would update the user profile via API
    console.log('Saving profile:', editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile({
      name: user.name,
      jobTitle: user.jobTitle,
      department: user.department,
      location: user.location,
      skillsOffered: user.skills?.offered || [],
      skillsSought: user.skills?.sought || [],
      availability: user.availability || { days: [], timeSlots: [] }
    });
    setIsEditing(false);
  };

  const addSkill = (skill: string, type: 'offered' | 'sought') => {
    if (type === 'offered') {
      if (editedProfile.skillsOffered.length < 3 && !editedProfile.skillsOffered.includes(skill)) {
        setEditedProfile(prev => ({
          ...prev,
          skillsOffered: [...prev.skillsOffered, skill]
        }));
      }
    } else {
      if (!editedProfile.skillsSought.includes(skill)) {
        setEditedProfile(prev => ({
          ...prev,
          skillsSought: [...prev.skillsSought, skill]
        }));
      }
    }
  };

  const removeSkill = (skill: string, type: 'offered' | 'sought') => {
    if (type === 'offered') {
      setEditedProfile(prev => ({
        ...prev,
        skillsOffered: prev.skillsOffered.filter(s => s !== skill)
      }));
    } else {
      setEditedProfile(prev => ({
        ...prev,
        skillsSought: prev.skillsSought.filter(s => s !== skill)
      }));
    }
  };

  const toggleAvailability = (day: string, slot: string) => {
    const key = `${day}-${slot}`;
    setEditedProfile(prev => {
      const currentSlots = prev.availability.timeSlots || [];
      const isSelected = currentSlots.includes(key);
      
      return {
        ...prev,
        availability: {
          ...prev.availability,
          timeSlots: isSelected 
            ? currentSlots.filter(s => s !== key)
            : [...currentSlots, key]
        }
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600">Manage your personal information and preferences</p>
        </div>
        <div className="flex space-x-3">
          {isEditing ? (
            <>
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
              >
                <X className="h-4 w-4" />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 border border-gray-200 sticky top-6">
            <div className="text-center">
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=2563eb&color=fff&size=128`}
                alt={user.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h2>
              <p className="text-gray-600 mb-2">{user.jobTitle}</p>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <Building className="h-4 w-4" />
                  <span>{user.department}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{user.location}</span>
                </div>
              </div>
              
              {user.role === 'mentor' && (
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{user.rating || 4.8}</span>
                    </div>
                    <p className="text-gray-500">Rating</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">{user.totalSessions || 45}</span>
                    </div>
                    <p className="text-gray-500">Sessions</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Personal Information</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{user.name}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.jobTitle}
                    onChange={(e) => setEditedProfile(prev => ({ ...prev, jobTitle: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{user.jobTitle}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                {isEditing ? (
                  <select
                    value={editedProfile.department}
                    onChange={(e) => setEditedProfile(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Finance">Finance</option>
                    <option value="Product">Product</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Operations">Operations</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{user.department}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                {isEditing ? (
                  <select
                    value={editedProfile.location}
                    onChange={(e) => setEditedProfile(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="New York">New York</option>
                    <option value="San Francisco">San Francisco</option>
                    <option value="Chicago">Chicago</option>
                    <option value="Seattle">Seattle</option>
                    <option value="Boston">Boston</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{user.location}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <p className="text-gray-900">{user.email}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee Number</label>
                <p className="text-gray-900">{user.employeeNumber}</p>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Skills</span>
            </h3>
            
            {/* Skills Offered */}
            {(user.role === 'mentor' || user.role === 'admin') && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">Skills I Offer</h4>
                  <span className="text-sm text-gray-500">
                    {editedProfile.skillsOffered.length}/3 skills
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {editedProfile.skillsOffered.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {skill}
                      {isEditing && (
                        <button
                          onClick={() => removeSkill(skill, 'offered')}
                          className="ml-2 text-blue-500 hover:text-blue-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                
                {isEditing && editedProfile.skillsOffered.length < 3 && (
                  <div className="border-t border-gray-200 pt-3">
                    <p className="text-sm text-gray-600 mb-2">Add skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {allSkills
                        .filter(skill => !editedProfile.skillsOffered.includes(skill))
                        .map((skill) => (
                          <button
                            key={skill}
                            onClick={() => addSkill(skill, 'offered')}
                            className="inline-flex items-center px-3 py-1 border border-gray-300 text-gray-700 rounded-full text-sm hover:border-blue-300 hover:bg-blue-50 transition-colors"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            {skill}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {/* Skills Sought */}
            {(user.role === 'mentee' || user.role === 'admin') && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Skills I'm Learning</h4>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {editedProfile.skillsSought.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                    >
                      {skill}
                      {isEditing && (
                        <button
                          onClick={() => removeSkill(skill, 'sought')}
                          className="ml-2 text-green-500 hover:text-green-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                
                {isEditing && (
                  <div className="border-t border-gray-200 pt-3">
                    <p className="text-sm text-gray-600 mb-2">Add skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {allSkills
                        .filter(skill => !editedProfile.skillsSought.includes(skill))
                        .map((skill) => (
                          <button
                            key={skill}
                            onClick={() => addSkill(skill, 'sought')}
                            className="inline-flex items-center px-3 py-1 border border-gray-300 text-gray-700 rounded-full text-sm hover:border-green-300 hover:bg-green-50 transition-colors"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            {skill}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Availability Section - Only for Mentors */}
          {(user.role === 'mentor' || user.role === 'admin') && (
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Availability</span>
              </h3>
              
              {isEditing ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">Select your available time slots:</p>
                  <div className="overflow-x-auto">
                    <table className="w-full border border-gray-200 rounded-lg">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Time</th>
                          {availabilityDays.map(day => (
                            <th key={day} className="px-4 py-2 text-center text-sm font-medium text-gray-700">
                              {day.slice(0, 3)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {timeSlots.map(slot => (
                          <tr key={slot} className="border-t border-gray-200">
                            <td className="px-4 py-2 text-sm text-gray-900">{slot}</td>
                            {availabilityDays.map(day => {
                              const key = `${day}-${slot}`;
                              const isSelected = editedProfile.availability.timeSlots?.includes(key);
                              return (
                                <td key={day} className="px-4 py-2 text-center">
                                  <button
                                    onClick={() => toggleAvailability(day, slot)}
                                    className={`w-6 h-6 rounded border-2 transition-colors ${
                                      isSelected
                                        ? 'bg-blue-600 border-blue-600'
                                        : 'border-gray-300 hover:border-blue-300'
                                    }`}
                                  >
                                    {isSelected && (
                                      <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                      </div>
                                    )}
                                  </button>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div>
                  {user.availability?.timeSlots?.length ? (
                    <div className="space-y-2">
                      {availabilityDays.map(day => {
                        const daySlots = user.availability?.timeSlots?.filter(slot => slot.startsWith(day)) || [];
                        if (daySlots.length === 0) return null;
                        
                        return (
                          <div key={day} className="flex items-center space-x-3">
                            <span className="font-medium text-gray-900 w-20">{day}:</span>
                            <div className="flex flex-wrap gap-2">
                              {daySlots.map(slot => (
                                <span
                                  key={slot}
                                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm"
                                >
                                  {slot.split('-')[1]}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500">No availability set</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}