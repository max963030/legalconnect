import React from 'react';
import { Gift, Trophy, Target, TrendingUp, Award, Star } from 'lucide-react';

export function IncentiveTracker() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Gold Tier Provider</h2>
            <p className="text-blue-100">You're in the top 15% of all providers!</p>
          </div>
          <Trophy className="h-12 w-12 text-yellow-300" />
        </div>
        <div className="mt-4 flex items-center space-x-6">
          <div>
            <div className="text-sm text-blue-100">Current Tier Points</div>
            <div className="text-xl font-bold">2,450 / 3,000</div>
          </div>
          <div className="flex-1">
            <div className="bg-blue-500 rounded-full h-2">
              <div className="bg-yellow-300 h-2 rounded-full" style={{ width: '81.7%' }}></div>
            </div>
          </div>
          <div className="text-sm text-blue-100">550 to Platinum</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">This Month's Earnings</h3>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">₹45,230</div>
          <div className="text-sm text-green-600 mt-1">+12.5% from last month</div>
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Monthly Target</span>
              <span>90.4%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '90.4%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Quality Score</h3>
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">4.8/5.0</div>
          <div className="text-sm text-green-600 mt-1">Excellent rating</div>
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Based on 156 reviews</span>
              <span>96%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '96%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Response Time</h3>
            <Target className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">2.4h</div>
          <div className="text-sm text-green-600 mt-1">Below 4h target</div>
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Average response</span>
              <span>Excellent</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Active Incentives</h3>
            <Gift className="h-5 w-5 text-green-500" />
          </div>
          <div className="space-y-4">
            <div className="border rounded-lg p-4 bg-green-50">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-green-900">Quality Bonus</div>
                <div className="text-green-700 font-bold">+₹5,000</div>
              </div>
              <div className="text-sm text-green-700">
                Maintain 4.5+ rating for 3 consecutive months
              </div>
              <div className="text-xs text-green-600 mt-1">Achieved this month!</div>
            </div>
            
            <div className="border rounded-lg p-4 bg-blue-50">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-blue-900">Volume Incentive</div>
                <div className="text-blue-700 font-bold">+₹2,500</div>
              </div>
              <div className="text-sm text-blue-700">
                Complete 20+ cases this month (18/20 completed)
              </div>
              <div className="text-xs text-blue-600 mt-1">2 more cases to unlock</div>
            </div>

            <div className="border rounded-lg p-4 bg-purple-50">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-purple-900">Fast Response Bonus</div>
                <div className="text-purple-700 font-bold">+₹1,000</div>
              </div>
              <div className="text-sm text-purple-700">
                Respond to all inquiries within 2 hours
              </div>
              <div className="text-xs text-purple-600 mt-1">Active for 7 days</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Tier Benefits</h3>
            <Award className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-yellow-400 pl-4">
              <div className="font-medium text-gray-900">Gold Tier Benefits</div>
              <ul className="text-sm text-gray-600 mt-1 space-y-1">
                <li>• 15% commission rate (vs 20% basic)</li>
                <li>• Priority listing in search results</li>
                <li>• Dedicated account manager</li>
                <li>• Monthly quality bonus eligibility</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="font-medium text-gray-900 mb-2">Unlock Platinum Tier</div>
              <div className="text-sm text-gray-600">
                <div className="flex justify-between items-center mb-2">
                  <span>Rating: 4.8/5 ✓</span>
                  <span className="text-green-600">Achieved</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span>Cases: 156/100 ✓</span>
                  <span className="text-green-600">Achieved</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span>Tier Points: 2450/3000</span>
                  <span className="text-amber-600">550 more needed</span>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xs text-gray-500 mb-1">Progress to Platinum</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '81.7%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}