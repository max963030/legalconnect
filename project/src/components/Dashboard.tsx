import React from 'react';
import { 
  TrendingUp, 
  Users, 
  FileText, 
  DollarSign, 
  Star,
  Award,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { StatCard } from './StatCard';
import { RecentActivity } from './RecentActivity';
import { PerformanceChart } from './PerformanceChart';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Earnings"
          value="₹45,230"
          change="+12.5%"
          changeType="increase"
          icon={DollarSign}
        />
        <StatCard
          title="Active Cases"
          value="23"
          change="+3"
          changeType="increase"
          icon={FileText}
        />
        <StatCard
          title="Client Rating"
          value="4.8/5"
          change="+0.2"
          changeType="increase"
          icon={Star}
        />
        <StatCard
          title="Completed Cases"
          value="156"
          change="+8"
          changeType="increase"
          icon={Users}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {[
              { time: '10:00 AM', client: 'Rahul Kumar', type: 'Property Dispute', status: 'confirmed' },
              { time: '2:30 PM', client: 'Anita Singh', type: 'Divorce Consultation', status: 'pending' },
              { time: '4:00 PM', client: 'Vikram Patel', type: 'Contract Review', status: 'confirmed' },
            ].map((appointment, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{appointment.client}</div>
                  <div className="text-sm text-gray-600">{appointment.type}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{appointment.time}</div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    appointment.status === 'confirmed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {appointment.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Achievement Highlights</h3>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="bg-blue-600 p-2 rounded-full">
                <Star className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-blue-900">Gold Tier Achieved!</div>
                <div className="text-sm text-blue-700">Maintain 4.5+ rating for 3 months</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="bg-green-600 p-2 rounded-full">
                <Users className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-green-900">100 Happy Clients</div>
                <div className="text-sm text-green-700">Milestone reached this month</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="bg-purple-600 p-2 rounded-full">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-purple-900">Top Performer</div>
                <div className="text-sm text-purple-700">Best property lawyer this month</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}