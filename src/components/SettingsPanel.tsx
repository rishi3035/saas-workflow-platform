import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { UserRole } from '../types';
import { 
  Users2, 
  UserPlus2, 
  Trash2, 
  FolderPlus, 
  RefreshCcw, 
  ShieldCheck, 
  AlertTriangle,
  ServerCrash
} from 'lucide-react';

export const SettingsPanel: React.FC = () => {
  const { users, teams, addUser, addTeam, currentRole } = usePlatform();

  // New User State
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('Employee');
  const [newUserDept, setNewUserDept] = useState('Marketing');
  const [successUser, setSuccessUser] = useState('');

  // New Team State
  const [newTeamName, setNewTeamName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [successTeam, setSuccessTeam] = useState('');

  const handleCreateTeammate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    addUser(newUserName, newUserEmail, newUserRole, newUserDept);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserRole('Employee');
    setSuccessUser('New user profile successfully injected.');
    setTimeout(() => setSuccessUser(''), 3000);
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim() || selectedMembers.length === 0) return;

    addTeam(newTeamName, selectedMembers);
    setNewTeamName('');
    setSelectedMembers([]);
    setSuccessTeam('Collaborative team created.');
    setTimeout(() => setSuccessTeam(''), 3000);
  };

  const handleWipeDatabase = () => {
    if (window.confirm('Wipe Sandbox memory and clear localStorage state? This will reboot to default seeding values.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleMemberSelectToggle = (id: string) => {
    if (selectedMembers.includes(id)) {
      setSelectedMembers(prev => prev.filter(m => m !== id));
    } else {
      setSelectedMembers(prev => [...prev, id]);
    }
  };

  return (
    <div id="settings-panel-section" className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* Box 1: Team Directory List */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-50 pb-3">
            <Users2 className="w-4 h-4 text-indigo-600" />
            <span>Corporate Directory</span>
          </h3>

          <div className="overflow-y-auto max-h-[300px] divide-y divide-gray-100 pr-2">
            {users.map(u => (
              <div key={u.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-indigo-600">
                    {u.avatar || 'US'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-950">{u.name}</h4>
                    <span className="text-[10px] text-gray-400 font-mono">{u.email}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block text-[9px] font-bold bg-neutral-900 text-white rounded px-2 py-0.5 uppercase">
                    {u.role}
                  </span>
                  <span className="text-[10px] text-gray-500 block mt-0.5 font-medium">{u.department}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Box 1.5: Active Teams list */}
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider border-b border-gray-50 pb-3">
            Active Squad Circles
          </h3>

          <div className="space-y-2 max-h-[220px] overflow-y-auto">
            {teams.map(team => (
              <div key={team.id} className="p-3 bg-neutral-50/50 rounded-xl border border-neutral-100/80">
                <h4 className="text-xs font-bold text-gray-900">{team.team_name}</h4>
                <div className="flex flex-wrap gap-1 mt-2">
                  {team.members.map(mid => {
                    const usr = users.find(u => u.id === mid);
                    return usr ? (
                      <span key={mid} className="text-[10px] bg-white border border-neutral-200 text-neutral-600 px-1.5 py-0.5 rounded font-medium">
                        {usr.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Box 2: Create Teammates, Squads and Reset triggers */}
      <div className="col-span-1 space-y-6">
        {/* Permission Protection */}
        {currentRole !== 'Admin' && (
          <div className="bg-amber-50 p-4 border border-amber-100 rounded-xl flex items-start gap-2 text-amber-900 mb-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-[11px] leading-relaxed">
              <strong className="block font-bold">Limited Access Warning</strong>
              Only users with corporate <strong>Admin level clearances</strong> can register new employees, modify teams, or reboot databases. 
              Switch your profile at the top of the header to edit settings.
            </div>
          </div>
        )}

        <div className={`space-y-6 ${currentRole !== 'Admin' ? 'opacity-50 pointer-events-none' : ''}`}>
          {/* User Creator Form */}
          <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-50 pb-3">
              <UserPlus2 className="w-4 h-4 text-indigo-600" />
              <span>Incorporate New Employee</span>
            </h3>

            <form onSubmit={handleCreateTeammate} className="space-y-3.5 mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Employee Name</label>
                  <input
                    id="set-input-name"
                    type="text"
                    required
                    placeholder="e.g. Creed Bratton"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="w-full text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-600 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Company Email</label>
                  <input
                    id="set-input-email"
                    type="email"
                    required
                    placeholder="e.g. creed@enterprise.io"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    className="w-full text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-600 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">SaaS Authorization Access</label>
                  <select
                    id="set-select-role"
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                    className="w-full text-xs border border-gray-200 rounded-lg p-2 focus:outline-none font-semibold text-gray-700 bg-white"
                  >
                    <option value="Employee">Employee Level</option>
                    <option value="Manager">Manager Reviewer</option>
                    <option value="Executive">Executive Board Signoff</option>
                    <option value="Admin">System Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Deportment Category</label>
                  <input
                    id="set-input-dept"
                    type="text"
                    placeholder="e.g. HR, Sales, Design"
                    value={newUserDept}
                    onChange={(e) => setNewUserDept(e.target.value)}
                    className="w-full text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-600 bg-white"
                  />
                </div>
              </div>

              {successUser && (
                <div className="text-[11px] bg-emerald-50 text-emerald-700 p-2.5 rounded-lg border border-emerald-100 font-semibold">
                  {successUser}
                </div>
              )}

              <button
                id="btn-settings-add-user"
                type="submit"
                className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs py-2 rounded-lg transition-all"
              >
                Incorporate Teammate
              </button>
            </form>
          </div>

          {/* Collaborative team creator */}
          <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-50 pb-3">
              <FolderPlus className="w-4 h-4 text-indigo-600" />
              <span>Configure Collaborating Teams</span>
            </h3>

            <form onSubmit={handleCreateTeam} className="space-y-4 mt-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Collaborative Team Name</label>
                <input
                  id="set-team-name"
                  type="text"
                  required
                  placeholder="e.g. Sales Division, IT Admins"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-600 bg-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">Enlist Members to Squad</label>
                <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto border border-gray-150 p-2 rounded-lg bg-neutral-50/50">
                  {users.map(u => {
                    const isChecked = selectedMembers.includes(u.id);
                    return (
                      <button
                        id={`btn-select-team-member-${u.id}`}
                        key={u.id}
                        type="button"
                        onClick={() => handleMemberSelectToggle(u.id)}
                        className={`text-left text-[11px] p-2 rounded-lg border flex items-center justify-between font-semibold transition-all ${
                          isChecked
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-800 shadow-sm'
                            : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                        }`}
                      >
                        <span className="truncate">{u.name}</span>
                        {isChecked && (
                          <span className="text-xs">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {successTeam && (
                <div className="text-[11px] bg-emerald-50 text-emerald-700 p-2 rounded-lg border border-emerald-100 font-semibold">
                  {successTeam}
                </div>
              )}

              <button
                id="btn-settings-create-team"
                type="submit"
                className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs py-2 rounded-lg transition-all"
              >
                Assemble Corporate Team
              </button>
            </form>
          </div>
        </div>

        {/* Sandbox Danger wipes database reset */}
        <div className="bg-red-50/50 p-6 rounded-xl border border-red-200/60 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-red-950 uppercase tracking-wider flex items-center gap-1.5">
            <ServerCrash className="w-4 h-4 text-red-600" />
            <span>Sandbox Administrative Controls</span>
          </h3>
          <p className="text-xs text-red-900 leading-relaxed font-semibold">
            Clear all compiled workloads, tasks, notifications, custom teams and local states stored in-memory inside the browser cache space.
          </p>
          <button
            id="btn-wipe-database"
            onClick={handleWipeDatabase}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 shadow transition-all outline-none"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            <span>Wipe Sandbox & Restore Seeds</span>
          </button>
        </div>
      </div>
    </div>
  );
};
