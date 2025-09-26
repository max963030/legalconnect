import React from 'react';
import { 
  Edit, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Award, 
  Star,
  Users,
  FileText,
  DollarSign,
  Clock,
  Camera
} from 'lucide-react';

export function ProviderProfile() {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-start space-x-6">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              alt="Advocate Sharma"
              className="w-24 h-24 rounded-full object-cover"
            />
            <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Advocate Rajesh Sharma</h1>
                <p className="text-blue-600 font-medium">Property & Real Estate Law Specialist</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium">4.9</span>
                    <span className="text-gray-500 text-sm">(156 reviews)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs">Gold Tier</span>
                  </div>
                  <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    ✓ Verified
                  </div>
                </div>
              </div>
              
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Edit className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">156</div>
            <div className="text-sm text-gray-600">Cases Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">15</div>
            <div className="text-sm text-gray-600">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">₹45,230</div>
            <div className="text-sm text-gray-600">This Month</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">2.4h</div>
            <div className="text-sm text-gray-600">Avg Response</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              <Edit className="h-5 w-5 text-gray-400 cursor-pointer hover:text-gray-600" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="text-gray-900">Advocate Rajesh Kumar Sharma</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bar Registration No.</label>
                <div className="text-gray-900">MH/1234/2008</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="text-gray-900 flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span>rajesh.sharma@email.com</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <div className="text-gray-900 flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span>+91 98765 43210</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <div className="text-gray-900 flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>Mumbai, Maharashtra</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Admission</label>
                <div className="text-gray-900 flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>March 15, 2008</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Professional Details</h3>
              <Edit className="h-5 w-5 text-gray-400 cursor-pointer hover:text-gray-600" />
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Specializations</label>
                <div className="flex flex-wrap gap-2">
                  {['Property Law', 'Real Estate', 'Civil Litigation', 'Contract Law'].map((spec, index) => (
                    <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Languages</label>
                <div className="text-gray-900">English, Hindi, Marathi, Gujarati</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
                <div className="space-y-2">
                  <div className="text-gray-900">LLB - Government Law College, Mumbai (2007)</div>
                  <div className="text-gray-900">BA - Mumbai University (2004)</div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Professional Bio</label>
                <div className="text-gray-700 leading-relaxed">
                  Experienced property law specialist with over 15 years of practice in Mumbai. 
                  I specialize in property disputes, real estate transactions, and civil litigation. 
                  My approach focuses on providing clear, practical legal solutions while ensuring 
                  clients understand every step of the legal process.
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Service Rates & Availability</h3>
              <Edit className="h-5 w-5 text-gray-400 cursor-pointer hover:text-gray-600" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Consultation Rate</label>
                <div className="text-2xl font-bold text-green-600">₹2,500/hour</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Court Appearance</label>
                <div className="text-2xl font-bold text-green-600">₹8,000/day</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Document Drafting</label>
                <div className="text-2xl font-bold text-green-600">₹3,000/document</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Legal Notice</label>
                <div className="text-2xl font-bold text-green-600">₹1,500/notice</div>
              </div>
            </div>
            
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Available Hours</label>
              <div className="text-gray-900">Monday - Friday: 9:00 AM - 6:00 PM</div>
              <div className="text-gray-900">Saturday: 10:00 AM - 2:00 PM</div>
              <div className="text-gray-600">Sunday: Closed</div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm text-gray-600">Client Rating</span>
                </div>
                <span className="font-medium">4.9/5.0</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-400" />
                  <span className="text-sm text-gray-600">Response Time</span>
                </div>
                <span className="font-medium">2.4 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-green-400" />
                  <span className="text-sm text-gray-600">Success Rate</span>
                </div>
                <span className="font-medium">94%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-purple-400" />
                  <span className="text-sm text-gray-600">Repeat Clients</span>
                </div>
                <span className="font-medium">67%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reviews</h3>
            <div className="space-y-4">
              {[
                { name: 'Priya Kumar', rating: 5, comment: 'Excellent service, very professional and helpful.' },
                { name: 'Amit Singh', rating: 5, comment: 'Resolved my property dispute efficiently.' },
                { name: 'Rekha Patel', rating: 4, comment: 'Good advice and reasonable rates.' },
              ].map((review, index) => (
                <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{review.name}</span>
                    <div className="flex items-center space-x-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All Reviews
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Completion</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Profile Progress</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <div className="text-xs text-gray-600">
                Complete your profile to increase visibility and attract more clients.
              </div>
              <ul className="text-xs space-y-1">
                <li className="text-green-600">✓ Basic Information</li>
                <li className="text-green-600">✓ Professional Details</li>
                <li className="text-green-600">✓ Service Rates</li>
                <li className="text-amber-600">○ Add Portfolio/Cases</li>
                <li className="text-amber-600">○ Upload Certifications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}