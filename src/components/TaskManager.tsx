import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Task, TaskPriority, TaskStatus } from '../types';
import { 
  FileText, 
  Plus, 
  Search, 
  Calendar, 
  User, 
  Workflow as WorkflowIcon,
  Filter,
  CheckSquare,
  AlertTriangle,
  Info,
  ChevronRight,
  UserCheck2,
  Trash
} from 'lucide-react';

export const TaskManager: React.FC = () => {
  const { tasks, workflows, workflowStages, users, addTask, currentRole, currentUser } = usePlatform();
  
  // Controls
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchText, setSearchText] = useState('');

  // Submit request form state
  const [reqTitle, setReqTitle] = useState('');
  const [reqDescription, setReqDescription] = useState('');
  const [reqWorkflowId, setReqWorkflowId] = useState('');
  const [reqPriority, setReqPriority] = useState<TaskPriority>('Medium');
  const [reqDueDate, setReqDueDate] = useState('2026-06-30');
  const [formErr, setFormErr] = useState('');

  // Initialize form options
  React.useEffect(() => {
    if (workflows.length > 0 && !reqWorkflowId) {
      setReqWorkflowId(workflows[0].id);
    }
  }, [workflows]);

  const handleSubmitRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr('');

    if (!reqTitle.trim()) {
      setFormErr('Please configure a valid name for the request.');
      return;
    }
    if (!reqDescription.trim()) {
      setFormErr('Description is required for compliance routing.');
      return;
    }
    if (!reqWorkflowId) {
      setFormErr('Select a targeting workflow pipeline.');
      return;
    }

    addTask(reqTitle, reqDescription, reqWorkflowId, reqPriority, reqDueDate);

    // Reset Form
    setReqTitle('');
    setReqDescription('');
    setReqPriority('Medium');
    setReqDueDate('2026-06-30');
    setShowSubmitModal(false);
  };

  // Filter calculations
  const filteredTasks = tasks.filter(task => {
    const priorityMatch = filterPriority === 'All' || task.priority === filterPriority;
    const statusMatch = filterStatus === 'All' || task.status === filterStatus;
    
    const term = searchText.toLowerCase();
    const searchMatch = !term || 
      task.title.toLowerCase().includes(term) || 
      task.description.toLowerCase().includes(term);

    // Employees can see tasks they created. Others may inspect depending on admin levels
    const ownershipMatch = currentRole !== 'Employee' || task.created_by === currentUser.id;

    return priorityMatch && statusMatch && searchMatch && ownershipMatch;
  });

  return (
    <div id="task-manager-section" className="space-y-6">
      {/* Search and trigger header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            id="task-search-input"
            type="text"
            placeholder="Search request tags, descriptions..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-indigo-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Priority filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-500 uppercase">Priority:</span>
            <select
              id="task-filter-priority"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="text-xs bg-slate-50 border border-gray-200 rounded-lg py-1.5 px-2 font-semibold text-gray-700"
            >
              <option value="All">All Levels</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-500 uppercase">Status:</span>
            <select
              id="task-filter-status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-xs bg-slate-50 border border-gray-200 rounded-lg py-1.5 px-2 font-semibold text-gray-700"
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Quick submission trigger */}
          <button
            id="btn-task-open-modal"
            onClick={() => setShowSubmitModal(true)}
            className="bg-indigo-600 text-white hover:bg-indigo-700 font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all outline-none"
          >
            <Plus className="w-4 h-4" />
            <span>Initiate Request</span>
          </button>
        </div>
      </div>

      {/* Task table / grid list */}
      <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider">Active Workspace Runlist</h3>
          <span className="text-xs text-gray-500 font-mono">Found {filteredTasks.length} matching requests</span>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredTasks.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <AlertTriangle className="w-10 h-10 text-orange-400 mx-auto mb-3" />
              <p className="font-semibold text-sm">No match operations found.</p>
              <p className="text-xs text-gray-400 mt-1">Try relaxing filters or submit a new workflow request to seed live logs.</p>
            </div>
          ) : (
            filteredTasks.map(task => {
              const wf = workflows.find(w => w.id === task.workflow_id);
              const owner = users.find(u => u.id === task.created_by);
              const currentAssignee = users.find(u => u.id === task.assigned_to);
              const currentStage = workflowStages.find(s => s.id === task.current_stage_id);

              return (
                <div key={task.id} className="p-6 hover:bg-neutral-50/50 transition-all duration-150 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Task meta info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded uppercase">
                        {wf?.name || 'SaaS Request'}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono font-medium">Task ID: {task.id}</span>
                    </div>

                    <h4 className="text-base font-bold text-gray-950 truncate leading-snug">{task.title}</h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{task.description}</p>

                    {/* Metadata stack */}
                    <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-gray-50 text-[11px] text-neutral-500">
                      <div className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Sponsor:</span>
                        <strong className="text-neutral-700 font-semibold">{owner?.name || 'Teammate'}</strong>
                      </div>

                      <div className="flex items-center gap-1">
                        <UserCheck2 className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Current Custody:</span>
                        <strong className="text-neutral-700 font-semibold">{currentAssignee?.name || 'Unassigned'}</strong>
                      </div>

                      <div className="flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Created: {task.created_at}</span>
                      </div>
                    </div>
                  </div>

                  {/* Operational controls status */}
                  <div className="flex flex-wrap lg:flex-nowrap items-center gap-6 justify-between lg:justify-end border-t lg:border-t-0 border-gray-100 pt-4 lg:pt-0">
                    <div className="text-left lg:text-right min-w-[120px]">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Active Step</span>
                      <span className="inline-block text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded px-2.5 py-0.5 mt-1 leading-normal">
                        {currentStage?.stage_name || 'Terminal Finished'}
                      </span>
                    </div>

                    <div className="text-left lg:text-right min-w-[90px]">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-mono">Limit Date</span>
                      <span className="text-xs font-semibold text-neutral-800 block mt-1 font-mono">{task.due_date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold leading-normal border ${
                        task.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        task.status === 'Review' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        task.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        'bg-neutral-50 text-neutral-700 border-neutral-200'
                      }`}>
                        {task.status}
                      </span>

                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                        task.priority === 'Urgent' ? 'bg-red-950 text-red-100' :
                        task.priority === 'High' ? 'bg-orange-500 text-white' :
                        task.priority === 'Medium' ? 'bg-slate-700 text-white' :
                        'bg-slate-200 text-slate-800'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Initiation Request Modal overlay */}
      {showSubmitModal && (
        <div id="submit-request-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-neutral-900 text-white">
              <h3 className="text-sm font-bold uppercase tracking-wider">Configure Approval Invitation</h3>
              <button
                id="btn-modal-close"
                onClick={() => setShowSubmitModal(false)}
                className="text-neutral-400 hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitRequestSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Request Title</label>
                <input
                  id="req-input-title"
                  type="text"
                  placeholder="e.g. Replenish Adobe License, AWS Cloud Grant..."
                  value={reqTitle}
                  onChange={(e) => setReqTitle(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Workflow Template Route</label>
                <select
                  id="req-select-wf"
                  value={reqWorkflowId}
                  onChange={(e) => setReqWorkflowId(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-indigo-600 focus:outline-none font-semibold text-gray-800"
                >
                  {workflows.map(wf => (
                    <option key={wf.id} value={wf.id}>{wf.name} ({wf.category})</option>
                  ))}
                </select>
                <span className="text-[10px] text-gray-500 mt-1 block">Determines the approval sequence stages & roles automatically.</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Urgency Rating</label>
                  <select
                    id="req-select-priority"
                    value={reqPriority}
                    onChange={(e) => setReqPriority(e.target.value as TaskPriority)}
                    className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                  >
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                    <option value="Urgent">Urgent Block</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Limit Due Date</label>
                  <input
                    id="req-input-due"
                    type="date"
                    value={reqDueDate}
                    onChange={(e) => setReqDueDate(e.target.value)}
                    className="w-full text-xs border border-gray-200 rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Statement of Purpose / Specifications</label>
                <textarea
                  id="req-input-desc"
                  placeholder="Enter context, items list, estimated pricing, links or attachments details..."
                  value={reqDescription}
                  onChange={(e) => setReqDescription(e.target.value)}
                  rows={3}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              {formErr && (
                <div className="bg-red-50 text-red-700 text-xs font-semibold p-3 rounded-lg border border-red-100 flex items-center gap-1.5Packed">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{formErr}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-150">
                <button
                  id="btn-modal-cancel"
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  id="btn-modal-submit-workflow"
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg text-xs font-semibold"
                >
                  Confirm & Initiate Route
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
