import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { UserRole } from '../types';
import { Bell, Search, ShieldCheck, CheckCircle, RefreshCcw, LogOut } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection }) => {
  const { currentRole, setCurrentRole, currentUser, logoutUser, notifications } = usePlatform();
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  // Formatting active segment title
  const getSectionTitle = () => {
    switch (activeSection) {
      case 'overview':
        return 'Operations Dashboard';
      case 'workflows':
        return 'Workflow Orchestrator';
      case 'tasks':
        return 'Task & Request Flow';
      case 'approvals':
        return 'Approval Center';
      case 'reports':
        return 'Executive Analytics';
      case 'notifications':
        return 'Simulation Feed Alerts';
      case 'settings':
        return 'Platform Governance';
      default:
        return 'OptimaFlow Hub';
    }
  };

  const rolesList: { role: UserRole; label: string; color: string }[] = [
    { role: 'Admin', label: 'Admin Panelists', color: 'bg-indigo-600' },
    { role: 'Manager', label: 'Manager Reviewer', color: 'bg-indigo-600' },
    { role: 'Employee', label: 'Employee Submitter', color: 'bg-indigo-600' },
    { role: 'Executive', label: 'Executive Board', color: 'bg-indigo-600' },
  ];

  const unreadNotifs = notifications.filter(n => n.status === 'Unread');

  return (
    <header id="app-header" className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-30">
      {/* Active Area Title & Meta */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-bold text-gray-950 tracking-tight leading-tight">
            {getSectionTitle()}
          </h1>
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mt-0.5 font-medium">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Platform State Offline Sandbox</span>
            <span className="text-gray-300">•</span>
            <span>UTC: 2026-06-14</span>
          </div>
        </div>
      </div>

      {/* Center Sandbox Interactive Role Switcher */}
      <div className="hidden lg:flex items-center gap-1.5 bg-neutral-100 p-1 rounded-xl border border-neutral-200/60 shadow-inner">
        <span className="text-[10px] font-bold text-neutral-500 uppercase px-2.5 tracking-wider">Demo Role:</span>
        {rolesList.map(r => {
          const isSelected = currentRole === r.role;
          return (
            <button
              id={`role-switch-${r.role}`}
              key={r.role}
              onClick={() => setCurrentRole(r.role)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                isSelected
                  ? 'bg-white text-indigo-700 shadow-sm border border-neutral-200/50 scale-[1.02]'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
              }`}
            >
              {r.role}
            </button>
          );
        })}
      </div>

      {/* Top Right Utilities */}
      <div className="flex items-center gap-4">
        {/* Mobile View Role Selection */}
        <div className="lg:hidden flex">
          <select
            id="mobile-role-selector"
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value as UserRole)}
            className="text-xs font-semibold bg-gray-50 text-gray-800 border border-gray-200 rounded-lg py-1 px-2.5 focus:outline-none"
          >
            <option value="Admin">Admin View</option>
            <option value="Manager">Manager View</option>
            <option value="Employee">Employee View</option>
            <option value="Executive">Exec View</option>
          </select>
        </div>

        {/* Notifications Shortcut Trigger */}
        <div className="relative">
          <button
            id="btn-header-notif"
            onClick={() => setActiveSection('notifications')}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all relative"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            )}
          </button>
        </div>

        {/* Action Logger details status bar */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-neutral-900 text-white text-xs font-semibold rounded-lg hover:bg-neutral-800 cursor-help border border-neutral-800">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[11px] uppercase tracking-wide">{currentRole} Safe-Mode</span>
        </div>
      </div>
    </header>
  );
};
