import React from 'react';
import { Bell, Settings, UserCircle, Twitch as Switch } from 'lucide-react';

interface HeaderProps {
  userType: 'client' | 'provider';
  setUserType: (type: 'client' | 'provider') => void;
}

export function Header({ userType, setUserType }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Welcome back, {userType === 'provider' ? 'Advocate Sharma' : 'Priya Patel'}
          </h2>
          <p className="text-gray-500">
            {userType === 'provider' 
              ? 'Manage your legal services and track your performance' 
              : 'Find the right legal services for your needs'
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setUserType(userType === 'provider' ? 'client' : 'provider')}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Switch className="h-4 w-4" />
            <span className="text-sm font-medium">
              Switch to {userType === 'provider' ? 'Client' : 'Provider'}
            </span>
          </button>
          
          <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="h-6 w-6" />
            <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Settings className="h-6 w-6" />
          </button>
          
          <div className="flex items-center space-x-3">
            <UserCircle className="h-8 w-8 text-gray-400" />
            <div className="text-sm">
              <div className="font-medium text-gray-900">
                {userType === 'provider' ? 'Advocate Sharma' : 'Priya Patel'}
              </div>
              <div className="text-gray-500">
                {userType === 'provider' ? 'Gold Tier Provider' : 'Verified Client'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}