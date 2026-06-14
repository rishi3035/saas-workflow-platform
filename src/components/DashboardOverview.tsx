import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Task, Workflow } from '../types';
import { 
  Workflow as WorkflowIcon, 
  FileClock, 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  ArrowRight,
  TrendingUpIcon, 
  Building2,
  Users2,
  AlertCircle
} from 'lucide-react';

interface DashboardOverviewProps {
  setActiveSection: (sec: string) => void;
  setSelectedTaskId: (id: string | null) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ setActiveSection, setSelectedTaskId }) => {
  const { tasks, workflows, currentRole, currentUser, approvals, workflowStages } = usePlatform();

  // Metrics calculations
  const activeTasks = tasks.filter(t => t.status !== 'Completed');
  const pendingApprovalsCount = approvals.filter(
    a => a.decision === 'Pending' && 
    (tasks.find(t => t.id === a.task_id)?.assigned_to === currentUser.id)
  ).length;

  const tasksDueSoon = tasks.filter(t => t.status !== 'Completed' && (t.priority === 'High' || t.priority === 'Urgent')).length;
  const completedTasksCount = tasks.filter(t => t.status === 'Completed').length;
  
  const completionRate = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  // Filter tasks based on role view for active preview
  const getRelevantTasks = (): Task[] => {
    switch (currentRole) {
      case 'Employee':
        // Requests requested by this employee
        return tasks.filter(t => t.created_by === currentUser.id);
      case 'Manager':
        // Tasks assigned to this manager or pending their approval
        return tasks.filter(t => t.assigned_to === currentUser.id);
      case 'Admin':
        // See everything
        return tasks;
      case 'Executive':
        // See high value items
        return tasks.filter(t => t.priority === 'High' || t.priority === 'Urgent');
      default:
        return tasks;
    }
  };

  const filteredTasks = getRelevantTasks().slice(0, 4);

  // Status breakdown count for SVG Donut or Progress bar
  const statusCounts = {
    Pending: tasks.filter(t => t.status === 'Pending').length,
    InProgress: tasks.filter(t => t.status === 'In Progress').length,
    Review: tasks.filter(t => t.status === 'Review').length,
    Completed: tasks.filter(t => t.status === 'Completed').length,
  };

  return (
    <div id="overview-section" className="space-y-6">
      {/* Alert Header Banner */}
      <div className="bg-indigo-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-xl border border-indigo-950">
        <div className="relative z-10 max-w-2xl">
          <span className="bg-indigo-800 text-indigo-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            SaaS Workflow Engine Sandbox
          </span>
          <h2 className="text-2xl font-bold tracking-tight mt-3 text-white">
            Welcome back, {currentUser.name}!
          </h2>
          <p className="text-indigo-200 text-sm mt-1 mb-4 leading-relaxed">
            You are operating the portal with <strong className="text-white font-semibold underline">{currentRole} permission</strong>.
            Use the top role switcher at any time to roleplay actions and unlock permission-gated flows in-memory!
          </p>
          <div className="flex flex-wrap gap-3">
            {currentRole === 'Employee' && (
              <button
                id="banner-btn-submit-req"
                onClick={() => setActiveSection('tasks')}
                className="bg-white text-indigo-950 hover:bg-neutral-100 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow"
              >
                <span>Submit New Approval Request</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentRole === 'Manager' && (
              <button
                id="banner-btn-review"
                onClick={() => setActiveSection('approvals')}
                className="bg-white text-indigo-950 hover:bg-neutral-100 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow"
              >
                <span>Process Pending Reviews ({pendingApprovalsCount})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentRole === 'Admin' && (
              <button
                id="banner-btn-configure"
                onClick={() => setActiveSection('workflows')}
                className="bg-white text-indigo-950 hover:bg-neutral-100 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow"
              >
                <span>Configure New Workflow</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentRole === 'Executive' && (
              <button
                id="banner-btn-analytics"
                onClick={() => setActiveSection('reports')}
                className="bg-white text-indigo-950 hover:bg-neutral-100 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow"
              >
                <span>Inspect Enterprise Turnaround Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Decorative background grid */}
        <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-12 translate-y-12">
          <WorkflowIcon className="w-64 h-64 text-white" />
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1 */}
        <div id="kpi-card-workflows" className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Workflows</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <WorkflowIcon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900 leading-tight">{workflows.length}</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Automated frameworks</p>
          </div>
        </div>

        {/* Card 2 */}
        <div id="kpi-card-approvals" className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Pending Approvals</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <FileClock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900 leading-tight">{pendingApprovalsCount}</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Awaiting your choice</p>
          </div>
        </div>

        {/* Card 3 */}
        <div id="kpi-card-due" className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">High Priority Tasks</span>
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900 leading-tight">{tasksDueSoon}</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">High/Urgent rating</p>
          </div>
        </div>

        {/* Card 4 */}
        <div id="kpi-card-completed" className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Completed Tasks</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900 leading-tight">{completedTasksCount}</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Archived successfully</p>
          </div>
        </div>

        {/* Card 5 */}
        <div id="kpi-card-rate" className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Completion Rate</span>
            <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center text-violet-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900 leading-tight">{completionRate}%</h3>
            <div className="w-full bg-gray-100 rounded-full h-1 mt-1.5 overflow-hidden">
              <div 
                className="bg-indigo-600 h-full rounded-full transition-all duration-300" 
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Graphs & Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core status charts */}
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm lg:col-span-2">
          <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Workflow State Breakdown</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">
              <span className="text-xs font-bold text-gray-500 uppercase">Pending</span>
              <p className="text-xl font-bold text-gray-900 mt-1">{statusCounts.Pending}</p>
              <div className="w-full h-1 bg-yellow-400 mt-2 rounded"></div>
            </div>
            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">
              <span className="text-xs font-bold text-gray-500 uppercase">In Progress</span>
              <p className="text-xl font-bold text-gray-900 mt-1">{statusCounts.InProgress}</p>
              <div className="w-full h-1 bg-indigo-500 mt-2 rounded"></div>
            </div>
            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">
              <span className="text-xs font-bold text-gray-500 uppercase">In Review</span>
              <p className="text-xl font-bold text-gray-900 mt-1">{statusCounts.Review}</p>
              <div className="w-full h-1 bg-orange-400 mt-2 rounded"></div>
            </div>
            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">
              <span className="text-xs font-bold text-gray-500 uppercase">Completed</span>
              <p className="text-xl font-bold text-gray-900 mt-1">{statusCounts.Completed}</p>
              <div className="w-full h-1 bg-emerald-500 mt-2 rounded"></div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Active Stages Visualization</h4>
            <div className="flex h-8 rounded-lg overflow-hidden border border-gray-100">
              {tasks.map((task, index) => {
                const colors = ['bg-indigo-600', 'bg-violet-500', 'bg-purple-600', 'bg-blue-500', 'bg-emerald-500'];
                const color = colors[index % colors.length];
                return (
                  <div 
                    key={task.id}
                    title={`${task.title} - ${task.status}`} 
                    className={`${color} flex-1 hover:brightness-110 active:opacity-90 cursor-help transition-all duration-150 relative group`}
                  >
                    <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-neutral-900 text-white text-[10px] py-1 px-2 rounded hidden group-hover:block whitespace-nowrap z-50 shadow-md">
                      {task.title.substring(0, 20)}... ({task.status})
                    </div>
                  </div>
                );
              })}
            </div>
            <span className="text-[11px] text-gray-500 block text-right font-medium">Click on Tasks in the menu to inspect individual milestones</span>
          </div>
        </div>

        {/* Team Productivity Summary */}
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Departmenal Load</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>Finance & Procurements</span>
                <span>2 Requests</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '66%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>Creative Division</span>
                <span>1 Request</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-violet-500 h-2 rounded-full" style={{ width: '33%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>Human Resources</span>
                <span>1 Completed</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-100 pt-4 text-center">
            <span className="text-xs text-indigo-600 font-semibold cursor-pointer hover:underline inline-flex items-center gap-1" onClick={() => setActiveSection('reports')}>
              <span>View Organization Turnaround</span>
              <ArrowRight className="w-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Active Context requests */}
      <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider">Active Stream Queue</h3>
            <p className="text-xs text-gray-500 mt-0.5">Relevant items for your currently selected role authorization</p>
          </div>
          <button 
            id="btn-overview-see-all-tasks"
            onClick={() => setActiveSection('tasks')}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Review all tasks
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredTasks.length === 0 ? (
            <div className="py-8 px-6 text-center text-gray-500 text-sm">
              <AlertCircle className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <span>No active requests found for your role profile.</span>
            </div>
          ) : (
            filteredTasks.map(task => {
              const wf = workflows.find(w => w.id === task.workflow_id);
              const curStage = workflowStages.find(s => s.id === task.current_stage_id);
              
              return (
                <div 
                  key={task.id} 
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors duration-150 cursor-pointer"
                  onClick={() => {
                    setSelectedTaskId(task.id);
                    setActiveSection('approvals');
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        task.priority === 'Urgent' ? 'bg-red-50 text-red-700 border border-red-100' :
                        task.priority === 'High' ? 'bg-orange-50 text-orange-700 border border-orange-100' :
                        task.priority === 'Medium' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                        'bg-gray-50 text-gray-700 border border-gray-100'
                      }`}>
                        {task.priority}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">{wf?.name || 'Workflow'}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-950 mt-1 truncate">{task.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{task.description}</p>
                  </div>

                  <div className="flex items-center gap-6 justify-between sm:justify-start">
                    <div className="text-left sm:text-right">
                      <span className="text-[11px] font-bold text-neutral-400 uppercase block tracking-wider">Milestone Stage</span>
                      <span className="text-xs font-semibold text-indigo-700 block mt-0.5 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100/30">
                        {curStage?.stage_name || 'Workflow End'}
                      </span>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[11px] font-bold text-neutral-400 uppercase block tracking-wider font-mono">Due Date</span>
                      <span className="text-xs font-medium text-gray-800 block mt-0.5 font-mono">{task.due_date}</span>
                    </div>

                    <div className="text-right">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                        task.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        task.status === 'Review' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        task.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                        'bg-gray-50 text-gray-700 border border-gray-200'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
