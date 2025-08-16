import React, { useState } from 'react';
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import AuthPage from './AuthPage';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import HomeView from './views/HomeView';
import RegisterView from './views/RegisterView';
import AssetsView from './views/AssetsView';
import ReportingView from './views/ReportingView';
import VerificationView from './views/VerificationView';
import './AppContent.css';

const AppContent = () => {
  const { user } = useDynamicContext();
  const [activeView, setActiveView] = useState('home');

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'register':
        return <RegisterView />;
      case 'assets':
        return <AssetsView />;
      case 'reporting':
        return <ReportingView />;
      case 'verification':
        return <VerificationView />;
      default:
        return <HomeView />;
    }
  };

  // Show authentication page if user is not connected
  if (!user) {
    return <AuthPage />;
  }

  // Show dashboard if user is authenticated
  return (
    <div className="app">
      <Header />
      <div className="app-body">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <main className="main-content">
          {renderView()}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default AppContent;