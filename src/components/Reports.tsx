import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { 
  BarChart, 
  Clock, 
  SlidersHorizontal, 
  FileSpreadsheet, 
  CheckCircle, 
  HelpCircle,
  TrendingUp,
  BarChart2,
  CalendarDays,
  Target
} from 'lucide-react';

export const Reports: React.FC = () => {
  const { tasks, workflows } = usePlatform();

  // Filters state
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [workflowFilter, setWorkflowFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('All');

  // Computed Values
  const getFilteredTasksCount = () => {
    // Return mock values depending on filters
    let multiplier = 1.0;
    if (departmentFilter !== 'All') multiplier *= 0.6;
    if (workflowFilter !== 'All') multiplier *= 0.45;
    return Math.max(1, Math.round(tasks.length * multiplier));
  };

  const getFilteredCompletionRate = () => {
    if (departmentFilter === 'Finance') return 88;
    if (departmentFilter === 'Marketing') return 95;
    return 84;
  };

  const getFilteredTurnaround = () => {
    if (departmentFilter === 'Finance') return '14.2 Hours';
    if (departmentFilter === 'Marketing') return '4.8 Hours';
    return '11.5 Hours';
  };

  // Mock metric charts
  const efficiencyMetrics = [
    { label: 'Capital Expenditure Review', code: 'wf-1', speed: '14.2 Hrs', efficiencyValue: 92, active: 4 },
    { label: 'Employee Clearance protocol', code: 'wf-2', speed: '11.5 Hrs', efficiencyValue: 86, active: 2 },
    { label: 'Content Writing & Marketing Approval', code: 'wf-3', speed: '4.8 Hrs', efficiencyValue: 98, active: 3 },
  ];

  return (
    <div id="reports-section" className="space-y-6">
      {/* Analytics filtering toolbar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm">
        <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
          <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider">Metric Dimensions Filter</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Department / Business Unit</label>
            <select
              id="report-filter-dept"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-gray-200 rounded-lg p-2 font-semibold text-gray-700 focus:outline-none"
            >
              <option value="All">All Divisions</option>
              <option value="Finance">Finance & Procurements</option>
              <option value="HR">Human Resources (HR)</option>
              <option value="Marketing">Creative & Marketing</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Workflow Definition Type</label>
            <select
              id="report-filter-wf"
              value={workflowFilter}
              onChange={(e) => setWorkflowFilter(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-gray-200 rounded-lg p-2 font-semibold text-gray-700 focus:outline-none"
            >
              <option value="All">All Operations types</option>
              {workflows.map(w => (
                <option key={w.id} value={w.id}>{w.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Date Range Index</label>
            <select
              id="report-filter-date"
              value={dateRangeFilter}
              onChange={(e) => setDateRangeFilter(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-gray-200 rounded-lg p-2 font-semibold text-gray-700 focus:outline-none"
            >
              <option value="All">All-Time History</option>
              <option value="7">Last 7 Calendar Days</option>
              <option value="30">Last 30 Calendar Days</option>
              <option value="Q2">Q2 Current Financial year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reports analytical dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1 */}
        <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-400 uppercase">Workflow Efficiency Ratio</span>
            <h3 className="text-2xl font-extrabold text-neutral-950 mt-1">{getFilteredCompletionRate()}%</h3>
            <p className="text-[10px] text-emerald-600 font-bold mt-1">↑ +2.4% vs Previous Quarter</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 shadow-sm">
            <Target className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-400 uppercase">Average Approval Speed</span>
            <h3 className="text-2xl font-extrabold text-neutral-950 mt-1">{getFilteredTurnaround()}</h3>
            <p className="text-[10px] text-emerald-600 font-bold mt-1">↓ -1.5 Hours reduction (faster)</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-700 shadow-sm font-mono">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-400 uppercase">Claims Handled Count</span>
            <h3 className="text-2xl font-extrabold text-neutral-950 mt-1">{getFilteredTasksCount()} Runs</h3>
            <p className="text-[10px] text-gray-500 mt-1">Continuous compliance audited</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 shadow-sm font-mono">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Structured breakdowns graphs representation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-gray-50 pb-3">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5">
              <BarChart2 className="w-4 h-4 text-indigo-600" />
              <span>Orchestrator Volume Indexes</span>
            </h3>
            <span className="text-[11px] text-indigo-600 bg-indigo-50 font-semibold px-2 py-0.5 rounded">Continuous Load</span>
          </div>

          <div className="space-y-4">
            {efficiencyMetrics.map(em => (
              <div key={em.code} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-neutral-700">
                  <span>{em.label}</span>
                  <span className="font-mono text-indigo-700">{em.efficiencyValue}% Efficiency Ratio</span>
                </div>
                <div className="w-full bg-neutral-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-2.5 rounded-full" 
                    style={{ width: `${em.efficiencyValue}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[10px] text-neutral-400 font-medium">
                  <span>Avg turnaround: {em.speed}</span>
                  <span>{em.active} requests processed</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-gray-50 pb-3">
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4 text-indigo-600" />
              <span>Teammate SLA Metrics Ledger</span>
            </h3>
            <span className="text-[10px] text-emerald-600 font-bold uppercase">SLA Target met</span>
          </div>

          <div className="divide-y divide-gray-100">
            <div className="flex justify-between items-center py-3 text-xs">
              <span className="font-semibold text-gray-800">Sarah Connor (Operations)</span>
              <span className="font-mono font-bold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded">99.8% Perfect SLA</span>
            </div>
            <div className="flex justify-between items-center py-3 text-xs">
              <span className="font-semibold text-gray-800">Michael Scott (Regional Sales)</span>
              <span className="font-mono font-bold text-amber-600 px-2 py-0.5 bg-amber-50 rounded">88.5% Review Speed</span>
            </div>
            <div className="flex justify-between items-center py-3 text-xs">
              <span className="font-semibold text-gray-800">Angela Martin (Finance Controller)</span>
              <span className="font-mono font-bold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded">96.2% Review Speed</span>
            </div>
            <div className="flex justify-between items-center py-3 text-xs">
              <span className="font-semibold text-gray-800 font-mono">David Wallace (Executive Board)</span>
              <span className="font-mono font-bold text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded">100% Turnaround SLA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
