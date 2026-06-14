import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { 
  BarChart3, 
  Settings, 
  Bell, 
  FileCheck2, 
  Columns3, 
  Workflow, 
  FileText,
  UserCheck,
  ShieldCheck,
  Building,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const { currentRole, currentUser, logoutUser } = usePlatform();

  const navItems = [
    { id: 'overview', name: 'Overview', icon: Columns3, roles: ['Admin', 'Manager', 'Employee', 'Executive'] },
    { id: 'workflows', name: 'Workflows', icon: Workflow, roles: ['Admin', 'Manager', 'Employee', 'Executive'] },
    { id: 'tasks', name: 'Tasks', icon: FileText, roles: ['Admin', 'Manager', 'Employee', 'Executive'] },
    { id: 'approvals', name: 'Approvals', icon: FileCheck2, roles: ['Admin', 'Manager', 'Employee', 'Executive'] },
    { id: 'reports', name: 'Reports', icon: BarChart3, roles: ['Admin', 'Manager', 'Executive'] },
    { id: 'notifications', name: 'Notifications', icon: Bell, roles: ['Admin', 'Manager', 'Employee', 'Executive'] },
    { id: 'settings', name: 'Settings', icon: Settings, roles: ['Admin', 'Manager', 'Employee', 'Executive'] },
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(currentRole));

  return (
    <div id="app-sidebar" className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 z-40">
      {/* Platform Branding Header */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-100">
            W
          </div>
          <div>
            <span className="font-bold text-gray-950 tracking-tight text-base">OptimaFlow</span>
            <span className="text-[10px] text-indigo-600 font-medium block -mt-1 uppercase tracking-wider">Enterprise SaaS</span>
          </div>
        </div>
      </div>

      {/* User Context Summary */}
      <div className="px-4 py-4 border-b border-gray-50 bg-gray-50/50 m-2 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
            {currentUser.avatar || 'US'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-950 truncate">{currentUser.name}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10.5px] font-medium bg-neutral-900 text-white uppercase">
                {currentRole}
              </span>
              <span className="text-[11px] text-gray-500 truncate">{currentUser.department || 'Operations'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Main Menu</p>
        {filteredItems.map(item => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              id={`nav-link-${item.id}`}
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
              <span>{item.name}</span>
              {item.id === 'notifications' && (
                <span className="ml-auto bg-indigo-100 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  3
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Organization Meta footer */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-3 px-2">
          <div className="flex items-center gap-1">
            <Building className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-medium">Enterprise Org</span>
          </div>
          <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-mono text-[9.5px]">v1.0.4-MVP</span>
        </div>
        
        <button
          id="btn-sidebar-logout"
          onClick={() => logoutUser()}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit Session</span>
        </button>
      </div>
    </div>
  );
};
