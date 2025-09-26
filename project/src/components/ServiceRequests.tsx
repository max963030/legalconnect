import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, Eye, MessageSquare, Star } from 'lucide-react';

export function ServiceRequests() {
  const [activeTab, setActiveTab] = useState('active');

  const requests = [
    {
      id: 'REQ-001',
      client: 'Rahul Kumar',
      type: 'Property Dispute Consultation',
      description: 'Need legal advice regarding property ownership dispute with neighbor',
      status: 'pending',
      budget: '₹5,000',
      timeline: 'ASAP',
      location: 'Mumbai',
      createdAt: '2 hours ago',
      urgency: 'high'
    },
    {
      id: 'REQ-002',
      client: 'Anita Singh',
      type: 'Divorce Proceedings',
      description: 'Require assistance with mutual consent divorce documentation',
      status: 'in-progress',
      budget: '₹15,000',
      timeline: '2 weeks',
      location: 'Delhi',
      createdAt: '1 day ago',
      urgency: 'medium'
    },
    {
      id: 'REQ-003',
      client: 'Vikram Patel',
      type: 'Contract Review',
      description: 'Need review of employment contract before signing',
      status: 'completed',
      budget: '₹3,000',
      timeline: '3 days',
      location: 'Bangalore',
      createdAt: '3 days ago',
      urgency: 'low'
    },
    {
      id: 'REQ-004',
      client: 'Priya Sharma',
      type: 'Legal Notice Drafting',
      description: 'Draft legal notice for recovery of pending payment',
      status: 'pending',
      budget: '₹2,500',
      timeline: '1 week',
      location: 'Chennai',
      createdAt: '5 hours ago',
      urgency: 'medium'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const filteredRequests = requests.filter(request => {
    if (activeTab === 'active') return request.status === 'pending' || request.status === 'in-progress';
    if (activeTab === 'completed') return request.status === 'completed';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Service Requests</h2>
        <div className="bg-white rounded-lg p-1 shadow-sm">
          <div className="flex space-x-1">
            {['active', 'completed', 'all'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'active' && (
                  <span className="ml-2 bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs">
                    {requests.filter(r => r.status === 'pending' || r.status === 'in-progress').length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Request Cards */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div
            key={request.id}
            className={`bg-white rounded-lg shadow-sm border-l-4 p-6 ${getUrgencyColor(request.urgency)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getStatusIcon(request.status)}
                  <h3 className="text-lg font-semibold text-gray-900">{request.type}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {request.status.replace('-', ' ')}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">Client</div>
                    <div className="font-medium">{request.client}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Budget</div>
                    <div className="font-medium text-green-600">{request.budget}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Timeline</div>
                    <div className="font-medium">{request.timeline}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Location</div>
                    <div className="font-medium">{request.location}</div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{request.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">Request ID: {request.id}</span>
                    <span className="text-sm text-gray-500">Created {request.createdAt}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      request.urgency === 'high' ? 'bg-red-100 text-red-700' :
                      request.urgency === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {request.urgency.toUpperCase()} PRIORITY
                    </span>
                  </div>
                </div>
              </div>

              <div className="ml-6 flex flex-col space-y-2">
                {request.status === 'pending' && (
                  <>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      Accept Request
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      Send Quote
                    </button>
                  </>
                )}
                
                {request.status === 'in-progress' && (
                  <>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                      Mark Complete
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>Message</span>
                    </button>
                  </>
                )}

                {request.status === 'completed' && (
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-yellow-500 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <div className="text-xs text-gray-600">Client Rating: 5.0</div>
                  </div>
                )}

                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm flex items-center space-x-2">
                  <Eye className="h-4 w-4" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No {activeTab} requests found
          </h3>
          <p className="text-gray-600">
            {activeTab === 'active' 
              ? 'New service requests will appear here when clients reach out to you.'
              : 'Your completed requests will be shown here.'
            }
          </p>
        </div>
      )}
    </div>
  );
}