import React from 'react';
import { Clock, MessageSquare, Star, FileText } from 'lucide-react';

export function RecentActivity() {
  const activities = [
    {
      type: 'review',
      icon: Star,
      title: 'New 5-star review received',
      description: 'From Rajesh Kumar for Property Dispute case',
      time: '2 hours ago',
      color: 'text-yellow-600 bg-yellow-100'
    },
    {
      type: 'message',
      icon: MessageSquare,
      title: 'New message from client',
      description: 'Priya Singh: "Thank you for the consultation"',
      time: '4 hours ago',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      type: 'case',
      icon: FileText,
      title: 'Case completed successfully',
      description: 'Matrimonial dispute resolved',
      time: '1 day ago',
      color: 'text-green-600 bg-green-100'
    },
    {
      type: 'booking',
      icon: Clock,
      title: 'New appointment booked',
      description: 'Contract review scheduled for tomorrow',
      time: '2 days ago',
      color: 'text-purple-600 bg-purple-100'
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <Clock className="h-5 w-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div key={index} className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${activity.color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">
                  {activity.title}
                </div>
                <div className="text-sm text-gray-600">
                  {activity.description}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {activity.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
        View all activities
      </button>
    </div>
  );
}