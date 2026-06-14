import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { UserRole } from '../types';
import { ShieldCheck, Mail, Lock, User, Building, AlertCircle, Info, ArrowRight } from 'lucide-react';

export const AuthScreen: React.FC = () => {
  const { loginUser, signupUser } = usePlatform();

  // Screens toggle
  const [screen, setScreen] = useState<'login' | 'signup' | 'forgot'>('login');

  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123'); // Default mock
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('Employee');
  const [dept, setDept] = useState('Operations');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  // Bypass Quick Login Configurator
  const bypassUsers: { role: UserRole; name: string; email: string; avatar: string }[] = [
    { role: 'Admin', name: 'Sarah Connor', email: 'sarah.connor@enterprise.io', avatar: 'SC' },
    { role: 'Manager', name: 'Michael Scott', email: 'michael.scott@enterprise.io', avatar: 'MS' },
    { role: 'Employee', name: 'Jim Halpert', email: 'jim.halpert@enterprise.io', avatar: 'JH' },
    { role: 'Executive', name: 'David Wallace', email: 'david.wallace@enterprise.io', avatar: 'DW' }
  ];

  const handleBypass = (u: typeof bypassUsers[0]) => {
    loginUser(u.email, u.role);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (!email.trim()) {
      setErrorMsg('Please specify your registered enterprise email.');
      return;
    }

    const success = loginUser(email, role);
    if (!success) {
      setErrorMsg('No active profile matches that address inside this workspace.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (!name.trim() || !email.trim()) {
      setErrorMsg('Full name and email are mandatory.');
      return;
    }

    signupUser(name, email, role, dept);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (!email.trim()) {
      setErrorMsg('Please indicate your email destination.');
      return;
    }

    setInfoMsg(`A simulation passkey reset token has been scheduled to ${email}. Check simulated outbox logs!`);
    setEmail('');
  };

  return (
    <div id="auth-portal-screen" className="min-h-screen bg-neutral-950 flex flex-col justify-center py-12 px-6 lg:px-8 relative overflow-hidden">
      {/* Visual glowing space accent background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-900/25 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Top corporate branding logo */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-indigo-500/20">
          W
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-white tracking-tight">
          OptimaFlow Hub
        </h2>
        <p className="mt-2 text-xs text-neutral-400 max-w">
          SaaS Workflow Optimization & Process Automation Platform MVP
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-neutral-900/90 backdrop-blur-md py-8 px-6 shadow-2xl border border-neutral-800 rounded-2xl space-y-6">
          {/* Card Title based on active tab view */}
          <div>
            <h3 className="text-lg font-bold text-white">
              {screen === 'login' ? 'Access Workspace Account' : 
               screen === 'signup' ? 'Create Teammate Profile' : 
               'Recover Access Key'}
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              {screen === 'login' ? 'Authenticating across secure organizational namespaces' : 
               screen === 'signup' ? 'Join corporate teams and claim role authorization levels' : 
               'Request cryptographic password reset confirmation link'}
            </p>
          </div>

          {/* Form wrapper */}
          {screen === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Business Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                  <input
                    id="auth-login-email"
                    type="email"
                    required
                    placeholder="e.g. sarah.connor@enterprise.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-white font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Access Passcode</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                  <input
                    id="auth-login-pass"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-white font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Claim Target Sandbox Permission</label>
                <select
                  id="auth-login-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full text-xs p-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-indigo-400 font-bold"
                >
                  <option value="Admin">Admin (Access Settings & Builder)</option>
                  <option value="Manager">Manager (Review & Sign Actions)</option>
                  <option value="Employee">Employee (Claim Requests)</option>
                  <option value="Executive">Executive (Dashboard analytics)</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  id="btn-auth-goto-forgot"
                  type="button"
                  onClick={() => { setErrorMsg(''); setScreen('forgot'); }}
                  className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
                >
                  Forgot Key?
                </button>
                <button
                  id="btn-auth-goto-signup"
                  type="button"
                  onClick={() => { setErrorMsg(''); setScreen('signup'); }}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Join Workspace Organization
                </button>
              </div>

              {errorMsg && (
                <div className="bg-red-950 border border-red-900 text-red-200 text-xs font-semibold p-3 rounded-lg flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                id="btn-auth-login-submit"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1 shadow-md shadow-indigo-600/15 cursor-pointer"
              >
                <span>Authorize Credentials</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          {screen === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Teammate Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                  <input
                    id="auth-signup-name"
                    type="text"
                    required
                    placeholder="e.g. Creed Bratton"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-white font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Business Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                  <input
                    id="auth-signup-email"
                    type="email"
                    required
                    placeholder="e.g. creed@enterprise.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-white font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Target Role Clearance</label>
                  <select
                    id="auth-signup-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full text-xs p-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-semibold focus:outline-none"
                  >
                    <option value="Employee">Employee</option>
                    <option value="Manager">Manager</option>
                    <option value="Admin">Admin</option>
                    <option value="Executive">Executive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Department Name</label>
                  <div className="relative">
                    <Building className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-neutral-500" />
                    <input
                      id="auth-signup-dept"
                      type="text"
                      placeholder="e.g. Finance"
                      value={dept}
                      onChange={(e) => setDept(e.target.value)}
                      className="w-full text-xs pl-8 pr-2 py-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-white font-semibold flex items-center justify-center align-middle"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="btn-auth-goto-login-fr-signup"
                  type="button"
                  onClick={() => { setErrorMsg(''); setScreen('login'); }}
                  className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
                >
                  Already have profile? Enter Workspace
                </button>
              </div>

              {errorMsg && (
                <div className="bg-red-950 border border-red-900 text-red-200 text-xs font-semibold p-3 rounded-lg">
                  {errorMsg}
                </div>
              )}

              <button
                id="btn-auth-signup-submit"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all"
              >
                Incorporate Account
              </button>
            </form>
          )}

          {screen === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-neutral-400 uppercase mb-1.5">Registered Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                  <input
                    id="auth-forgot-email"
                    type="email"
                    required
                    placeholder="Enter your company email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:outline-none text-white font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  id="btn-auth-forgot-goto-login"
                  type="button"
                  onClick={() => { setErrorMsg(''); setInfoMsg(''); setScreen('login'); }}
                  className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
                >
                  Return to authorization
                </button>
              </div>

              {errorMsg && (
                <div className="bg-red-950 border border-red-900 text-red-200 text-xs font-semibold p-3 rounded-lg">
                  {errorMsg}
                </div>
              )}

              {infoMsg && (
                <div className="bg-indigo-950 border border-indigo-900 text-indigo-200 text-xs font-semibold p-3 rounded-lg flex items-start gap-1.5">
                  <Info className="w-4 h-4 flex-shrink-0 text-indigo-400 mt-0.5" />
                  <span className="leading-relaxed">{infoMsg}</span>
                </div>
              )}

              <button
                id="btn-auth-forgot-submit"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all"
              >
                Deploy Passcode Recovery Token
              </button>
            </form>
          )}

          {/* Sandbox Role Bypass Panel */}
          <div className="border-t border-neutral-800 pt-5 mt-4">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-3 text-center">
              Evaluator Quick Bypass Sandbox
            </span>

            <div className="grid grid-cols-2 gap-2">
              {bypassUsers.map(u => (
                <button
                  id={`btn-bypass-${u.role}`}
                  key={u.role}
                  onClick={() => handleBypass(u)}
                  className="flex items-center gap-2 p-2 bg-neutral-950 hover:bg-neutral-800/80 border border-neutral-800 hover:border-neutral-700 rounded-xl transition-all text-left group"
                >
                  <div className="w-7 h-7 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-[10px] font-bold text-indigo-400 font-mono group-hover:scale-105 transition-all">
                    {u.avatar}
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-extrabold text-white truncate">{u.name}</span>
                    <span className="block text-[8.5px] text-neutral-400 -mt-0.5">{u.role} Gateway</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
