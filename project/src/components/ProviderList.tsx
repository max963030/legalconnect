import React, { useState } from 'react';
import { Search, Filter, Star, MapPin, Clock, Award } from 'lucide-react';

export function ProviderList() {
  const [filters, setFilters] = useState({
    specialization: '',
    location: '',
    priceRange: '',
    rating: '',
  });

  const lawyers = [
    {
      id: 1,
      name: 'Advocate Rajesh Kumar',
      specialization: 'Property Law',
      rating: 4.9,
      reviews: 156,
      experience: '15 years',
      location: 'Mumbai, Maharashtra',
      hourlyRate: 2500,
      responseTime: '< 2 hours',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Gold',
      verified: true,
      languages: ['English', 'Hindi', 'Marathi'],
      completedCases: 234
    },
    {
      id: 2,
      name: 'Advocate Priya Sharma',
      specialization: 'Family Law',
      rating: 4.8,
      reviews: 203,
      experience: '12 years',
      location: 'New Delhi, Delhi',
      hourlyRate: 2000,
      responseTime: '< 1 hour',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Platinum',
      verified: true,
      languages: ['English', 'Hindi', 'Punjabi'],
      completedCases: 312
    },
    {
      id: 3,
      name: 'Advocate Vikram Singh',
      specialization: 'Corporate Law',
      rating: 4.7,
      reviews: 89,
      experience: '10 years',
      location: 'Bangalore, Karnataka',
      hourlyRate: 3000,
      responseTime: '< 3 hours',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Gold',
      verified: true,
      languages: ['English', 'Hindi', 'Kannada'],
      completedCases: 145
    },
    {
      id: 4,
      name: 'Advocate Meera Patel',
      specialization: 'Criminal Law',
      rating: 4.6,
      reviews: 127,
      experience: '8 years',
      location: 'Ahmedabad, Gujarat',
      hourlyRate: 1800,
      responseTime: '< 4 hours',
      image: 'https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Silver',
      verified: true,
      languages: ['English', 'Hindi', 'Gujarati'],
      completedCases: 89
    },
    {
      id: 5,
      name: 'Advocate Arjun Reddy',
      specialization: 'Labor Law',
      rating: 4.5,
      reviews: 74,
      experience: '6 years',
      location: 'Chennai, Tamil Nadu',
      hourlyRate: 1500,
      responseTime: '< 5 hours',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Silver',
      verified: true,
      languages: ['English', 'Tamil', 'Telugu'],
      completedCases: 67
    }
  ];

  return (
    <div className="space-y-6">
      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or specialization..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={filters.specialization}
            onChange={(e) => setFilters({...filters, specialization: e.target.value})}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Specializations</option>
            <option value="property">Property Law</option>
            <option value="family">Family Law</option>
            <option value="corporate">Corporate Law</option>
            <option value="criminal">Criminal Law</option>
            <option value="labor">Labor Law</option>
          </select>

          <select
            value={filters.location}
            onChange={(e) => setFilters({...filters, location: e.target.value})}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Locations</option>
            <option value="mumbai">Mumbai</option>
            <option value="delhi">Delhi</option>
            <option value="bangalore">Bangalore</option>
            <option value="chennai">Chennai</option>
            <option value="ahmedabad">Ahmedabad</option>
          </select>

          <button className="flex items-center space-x-2 px-4 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="h-5 w-5" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="text-gray-600">
          Showing <span className="font-medium">{lawyers.length}</span> verified lawyers
        </div>
        <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
          <option>Sort by: Best Match</option>
          <option>Sort by: Rating</option>
          <option>Sort by: Price (Low to High)</option>
          <option>Sort by: Price (High to Low)</option>
          <option>Sort by: Experience</option>
        </select>
      </div>

      {/* Lawyer Cards */}
      <div className="space-y-6">
        {lawyers.map((lawyer) => (
          <div key={lawyer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-start space-y-4 lg:space-y-0 lg:space-x-6">
              {/* Lawyer Photo and Basic Info */}
              <div className="flex items-start space-x-4 lg:w-1/3">
                <img
                  src={lawyer.image}
                  alt={lawyer.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-gray-900">{lawyer.name}</h3>
                    {lawyer.verified && (
                      <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                        ✓ Verified
                      </div>
                    )}
                  </div>
                  <div className="text-blue-600 font-medium">{lawyer.specialization}</div>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{lawyer.rating}</span>
                    <span className="text-gray-500 text-sm">({lawyer.reviews} reviews)</span>
                  </div>
                  <div className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${
                    lawyer.tier === 'Platinum' ? 'bg-purple-100 text-purple-700' :
                    lawyer.tier === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    <Award className="h-3 w-3 inline mr-1" />
                    {lawyer.tier} Tier
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 lg:w-1/3">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{lawyer.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>{lawyer.experience} experience</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Languages: </span>
                    <span>{lawyer.languages.join(', ')}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Cases completed: </span>
                    <span className="font-medium">{lawyer.completedCases}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Response time: </span>
                    <span className="text-green-600 font-medium">{lawyer.responseTime}</span>
                  </div>
                </div>
              </div>

              {/* Pricing and Actions */}
              <div className="lg:w-1/3">
                <div className="text-right lg:text-left">
                  <div className="text-2xl font-bold text-blue-600">
                    ₹{lawyer.hourlyRate.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">per hour</div>
                  
                  <div className="mt-4 space-y-2">
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      Book Consultation
                    </button>
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                        View Profile
                      </button>
                      <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                        Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Reviews Preview */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="text-sm">
                <span className="font-medium text-gray-900">"</span>
                <span className="text-gray-600">
                  Excellent service and very professional. Helped me resolve my property dispute quickly.
                </span>
                <span className="font-medium text-gray-900">"</span>
                <span className="text-gray-500 ml-2">- Recent client review</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
          Load More Lawyers
        </button>
      </div>
    </div>
  );
}