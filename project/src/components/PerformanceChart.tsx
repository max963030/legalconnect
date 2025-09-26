import React from 'react';
import { TrendingUp } from 'lucide-react';

export function PerformanceChart() {
  const monthlyData = [
    { month: 'Jan', earnings: 28000, cases: 12 },
    { month: 'Feb', earnings: 32000, cases: 15 },
    { month: 'Mar', earnings: 35000, cases: 18 },
    { month: 'Apr', earnings: 42000, cases: 21 },
    { month: 'May', earnings: 45000, cases: 23 },
    { month: 'Jun', earnings: 45230, cases: 23 },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Performance Overview</h3>
        <TrendingUp className="h-5 w-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Monthly Earnings Progress</span>
          <span>₹45,230 / ₹50,000 target</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-blue-600 h-3 rounded-full" style={{ width: '90.4%' }}></div>
        </div>
        
        <div className="grid grid-cols-6 gap-2 mt-6">
          {monthlyData.map((data, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-100 rounded-lg p-2 mb-2">
                <div 
                  className="bg-blue-600 rounded"
                  style={{ 
                    height: `${(data.earnings / 50000) * 60}px`,
                    minHeight: '10px'
                  }}
                ></div>
              </div>
              <div className="text-xs text-gray-600">{data.month}</div>
              <div className="text-xs font-medium">₹{(data.earnings / 1000).toFixed(0)}k</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-900">
            Your earnings increased by 12.5% this month! 
          </span>
        </div>
        <p className="text-xs text-blue-700 mt-1">
          Keep up the great work to reach your monthly target of ₹50,000.
        </p>
      </div>
    </div>
  );
}