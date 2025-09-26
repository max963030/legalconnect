import React from 'react';
import { 
  Home, 
  Users, 
  FileText, 
  Gift, 
  User, 
  Search,
  Scale,
  Award
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  userType: 'client' | 'provider';
}

export function Sidebar({ activeView, setActiveView, userType }: SidebarProps) {
  const providerMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'requests', label: 'Service Requests', icon: FileText },
    { id: 'incentives', label: 'Incentives & Rewards', icon: Gift },
  ];

  const clientMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'providers', label: 'Find Lawyers', icon: Search },
    { id: 'requests', label: 'My Requests', icon: FileText },
  ];

  const menuItems = userType === 'provider' ? providerMenuItems : clientMenuItems;

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-10">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Scale className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">LegalConnect</h1>
            <p className="text-sm text-gray-500">India's Legal Marketplace</p>
          </div>
        </div>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeView === item.id
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}