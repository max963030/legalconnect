import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ProviderList } from './components/ProviderList';
import { ServiceRequests } from './components/ServiceRequests';
import { IncentiveTracker } from './components/IncentiveTracker';
import { ClientDashboard } from './components/ClientDashboard';
import { ProviderProfile } from './components/ProviderProfile';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [userType, setUserType] = useState<'client' | 'provider'>('provider');

  const renderContent = () => {
    if (userType === 'client') {
      switch (activeView) {
        case 'dashboard':
          return <ClientDashboard />;
        case 'providers':
          return <ProviderList />;
        case 'requests':
          return <ServiceRequests />;
        default:
          return <ClientDashboard />;
      }
    } else {
      switch (activeView) {
        case 'dashboard':
          return <Dashboard />;
        case 'profile':
          return <ProviderProfile />;
        case 'requests':
          return <ServiceRequests />;
        case 'incentives':
          return <IncentiveTracker />;
        default:
          return <Dashboard />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView}
          userType={userType}
        />
        <div className="flex-1 ml-64">
          <Header userType={userType} setUserType={setUserType} />
          <main className="p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;