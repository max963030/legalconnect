import React from 'react';
import { Search, FileText, Clock, Star, MapPin, Filter } from 'lucide-react';

export function ClientDashboard() {
  const featuredLawyers = [
    {
      name: 'Advocate Rajesh Kumar',
      specialization: 'Property Law',
      rating: 4.9,
      reviews: 156,
      experience: '15 years',
      location: 'Mumbai',
      hourlyRate: '₹2,500',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Gold',
      responseTime: '< 2 hours'
    },
    {
      name: 'Advocate Priya Sharma',
      specialization: 'Family Law',
      rating: 4.8,
      reviews: 203,
      experience: '12 years',
      location: 'Delhi',
      hourlyRate: '₹2,000',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Platinum',
      responseTime: '< 1 hour'
    },
    {
      name: 'Advocate Vikram Singh',
      specialization: 'Corporate Law',
      rating: 4.7,
      reviews: 89,
      experience: '10 years',
      location: 'Bangalore',
      hourlyRate: '₹3,000',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      tier: 'Gold',
      responseTime: '< 3 hours'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Find the Right Legal Expert</h2>
        <p className="text-blue-100">Connect with verified lawyers across India for all your legal needs</p>
      </div>

      {/* Quick Search */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">What legal help do you need?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Select Legal Area</option>
              <option>Property Law</option>
              <option>Family Law</option>
              <option>Corporate Law</option>
              <option>Criminal Law</option>
              <option>Labor Law</option>
              <option>Tax Law</option>
            </select>
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Select City</option>
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Bangalore</option>
              <option>Chennai</option>
              <option>Kolkata</option>
              <option>Pune</option>
            </select>
          </div>
          <div className="flex space-x-2">
            <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Search Lawyers
            </button>
            <button className="px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Popular Legal Services */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Legal Services</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Property Registration', icon: '🏠', price: 'From ₹5,000' },
            { name: 'Divorce Consultation', icon: '⚖️', price: 'From ₹2,000' },
            { name: 'Will Drafting', icon: '📄', price: 'From ₹3,000' },
            { name: 'Legal Notice', icon: '📨', price: 'From ₹1,500' },
            { name: 'Contract Review', icon: '📋', price: 'From ₹2,500' },
            { name: 'Court Appearance', icon: '🏛️', price: 'From ₹8,000' },
            { name: 'Legal Advice', icon: '💬', price: 'From ₹1,000' },
            { name: 'Documentation', icon: '📝', price: 'From ₹1,200' },
          ].map((service, index) => (
            <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-2xl mb-2">{service.icon}</div>
              <div className="font-medium text-gray-900 text-sm mb-1">{service.name}</div>
              <div className="text-xs text-gray-600">{service.price}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Lawyers */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top-Rated Lawyers</h3>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredLawyers.map((lawyer, index) => (
            <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <img
                  src={lawyer.image}
                  alt={lawyer.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{lawyer.name}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      lawyer.tier === 'Platinum' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {lawyer.tier}
                    </span>
                  </div>
                  <div className="text-sm text-blue-600 font-medium">{lawyer.specialization}</div>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{lawyer.rating}</span>
                    <span className="text-sm text-gray-500">({lawyer.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Experience:</span>
                  <span className="font-medium">{lawyer.experience}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{lawyer.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="font-medium text-green-600">{lawyer.responseTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Rate:</span>
                  <span className="font-medium text-blue-600">{lawyer.hourlyRate}/hour</span>
                </div>
              </div>
              
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  Consult Now
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Your Recent Consultations</h3>
            <FileText className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {[
              { lawyer: 'Advocate Kumar', type: 'Property Query', date: '2 days ago', status: 'Completed' },
              { lawyer: 'Advocate Sharma', type: 'Family Law', date: '1 week ago', status: 'In Progress' },
              { lawyer: 'Advocate Patel', type: 'Contract Review', date: '2 weeks ago', status: 'Completed' },
            ].map((consultation, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{consultation.type}</div>
                  <div className="text-sm text-gray-600">{consultation.lawyer}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-900">{consultation.date}</div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    consultation.status === 'Completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {consultation.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Legal Tips & Resources</h3>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-medium text-gray-900">Know Your Rights</h4>
              <p className="text-sm text-gray-600">Understanding property registration process in India</p>
              <button className="text-xs text-blue-600 hover:text-blue-700 mt-1">Read More</button>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-medium text-gray-900">Legal Document Templates</h4>
              <p className="text-sm text-gray-600">Free templates for common legal documents</p>
              <button className="text-xs text-green-600 hover:text-green-700 mt-1">Download</button>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-medium text-gray-900">Legal Aid Programs</h4>
              <p className="text-sm text-gray-600">Government schemes for affordable legal services</p>
              <button className="text-xs text-purple-600 hover:text-purple-700 mt-1">Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}