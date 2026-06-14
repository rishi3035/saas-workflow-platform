import React, { useState } from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { WorkflowBuilder } from './components/WorkflowBuilder';
import { TaskManager } from './components/TaskManager';
import { ApprovalEngine } from './components/ApprovalEngine';
import { Reports } from './components/Reports';
import { NotificationsCenter } from './components/NotificationsCenter';
import { SettingsPanel } from './components/SettingsPanel';
import { AuthScreen } from './components/AuthScreen';

function AppContent() {
  const { isLoggedIn, currentRole } = usePlatform();
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // If user is logged out, serve secure login gates
  if (!isLoggedIn) {
    return <AuthScreen />;
  }

  // Permission boundary control check
  // E.g. Reports section can only be viewed by Admin, Manager, or Executive
  const canViewReports = ['Admin', 'Manager', 'Executive'].includes(currentRole);
  const correctedSection = activeSection === 'reports' && !canViewReports ? 'overview' : activeSection;

  return (
    <div id="saas-platform-root" className="min-h-screen bg-neutral-50/50 flex text-neutral-900 selection:bg-indigo-100">
      {/* 1. Left corporate sidebar */}
      <Sidebar activeSection={correctedSection} setActiveSection={setActiveSection} />

      {/* 2. Main workflow container area */}
      <div className="flex-1 pl-64 flex flex-col min-w-0">
        {/* Horizontal top navbar */}
        <Header activeSection={correctedSection} setActiveSection={setActiveSection} />

        {/* Dynamic section viewport */}
        <main className="flex-1 p-8 overflow-y-auto max-w-[1600px] w-full mx-auto">
          {correctedSection === 'overview' && (
            <DashboardOverview 
              setActiveSection={setActiveSection} 
              setSelectedTaskId={setSelectedTaskId} 
            />
          )}

          {correctedSection === 'workflows' && (
            <WorkflowBuilder />
          )}

          {correctedSection === 'tasks' && (
            <TaskManager />
          )}

          {correctedSection === 'approvals' && (
            <ApprovalEngine 
              selectedTaskId={selectedTaskId} 
              setSelectedTaskId={setSelectedTaskId} 
            />
          )}

          {correctedSection === 'reports' && canViewReports && (
            <Reports />
          )}

          {correctedSection === 'notifications' && (
            <NotificationsCenter />
          )}

          {correctedSection === 'settings' && (
            <SettingsPanel />
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PlatformProvider>
      <AppContent />
    </PlatformProvider>
  );
}
