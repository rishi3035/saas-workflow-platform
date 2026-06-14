import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Approval, Task, User } from '../types';
import { 
  CheckCircle, 
  XCircle, 
  RefreshCcw, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  FileText, 
  History, 
  Info,
  ChevronRight,
  CheckCircle2,
  Lock,
  CornerDownRight
} from 'lucide-react';

interface ApprovalEngineProps {
  selectedTaskId: string | null;
  setSelectedTaskId: (id: string | null) => void;
}

export const ApprovalEngine: React.FC<ApprovalEngineProps> = ({ selectedTaskId, setSelectedTaskId }) => {
  const { 
    tasks, 
    workflows, 
    workflowStages, 
    approvals, 
    currentUser, 
    currentRole, 
    submitApprovalDecision, 
    auditLogs 
  } = usePlatform();

  const [decisionComments, setDecisionComments] = useState('');
  const [successNotice, setSuccessNotice] = useState('');

  // Get tasks that may require review or action
  const pendingReviews = tasks.filter(task => {
    // Show tasks assigned to user OR is eligible for their role review in review status
    if (task.status === 'Completed') return false;
    
    const stage = workflowStages.find(s => s.id === task.current_stage_id);
    const isAssigned = task.assigned_to === currentUser.id;
    const roleMatch = stage?.approver_role === currentRole;

    return isAssigned || roleMatch;
  });

  // Pick focused task
  const activeTaskId = selectedTaskId || (pendingReviews.length > 0 ? pendingReviews[0].id : null);
  const activeTask = tasks.find(t => t.id === activeTaskId);

  const handleDecision = (decision: 'Approved' | 'Rejected' | 'Changes Requested') => {
    if (!activeTask) return;
    
    submitApprovalDecision(activeTask.id, decision, decisionComments || `Reviewed and marked as ${decision}.`);
    setDecisionComments('');
    setSuccessNotice(`Decision submitted: '${decision}' saved successfully.`);
    setTimeout(() => setSuccessNotice(''), 3000);
  };

  // Get workflow details for active task
  const activeWorkflow = activeTask ? workflows.find(w => w.id === activeTask.workflow_id) : null;
  const activeStages = activeTask ? workflowStages.filter(s => s.workflow_id === activeTask.workflow_id).sort((a,b) => a.order - b.order) : [];
  const activeTaskApprovals = activeTask ? approvals.filter(a => a.task_id === activeTask.id) : [];

  return (
    <div id="approval-engine-section" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Column 1: Queue list of pending tasks */}
      <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider mb-1">Your Pending Inbox</h3>
          <p className="text-xs text-gray-400">Claims needing direct actions from your role</p>
        </div>

        <div className="space-y-2 mt-4 overflow-y-auto max-h-[500px] pr-2">
          {pendingReviews.length === 0 ? (
            <div className="py-12 text-center text-gray-400 border border-dashed border-gray-200 rounded-xl">
              <CheckCircle2 className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-gray-900">Queue is Clear</p>
              <p className="text-[10px] text-gray-400 mt-0.5">No outstanding workflows awaiting your credentials.</p>
            </div>
          ) : (
            pendingReviews.map(task => {
              const wf = workflows.find(w => w.id === task.workflow_id);
              const stage = workflowStages.find(s => s.id === task.current_stage_id);
              const isSelected = task.id === activeTaskId;

              return (
                <button
                  id={`review-queue-item-${task.id}`}
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-2 ${
                    isSelected
                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-md shadow-neutral-900/10'
                      : 'bg-white text-gray-600 hover:bg-neutral-50/80 border-gray-150'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`text-[9.5px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      isSelected ? 'bg-neutral-800 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
                    }`}>
                      {wf?.name || 'SaaS flow'}
                    </span>
                    <span className={`text-[9px] font-mono ${isSelected ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {task.priority}
                    </span>
                  </div>

                  <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-neutral-950'}`}>
                    {task.title}
                  </h4>

                  <div className="flex items-center justify-between w-full mt-1 pt-2 border-t border-gray-100/10 text-[10px]">
                    <span className={isSelected ? 'text-neutral-300' : 'text-neutral-500'}>
                      Step: {stage?.stage_name || 'Verification'}
                    </span>
                    <span className={`font-semibold font-mono ${isSelected ? 'text-indigo-200' : 'text-indigo-600'}`}>
                      Due {task.due_date}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Static Section for Completed/Other queue references */}
        <div className="pt-4 border-t border-gray-100">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">My Cleared Reviews</span>
          <div className="space-y-1.5">
            {tasks.filter(t => t.status === 'Completed').slice(0, 3).map(ct => (
              <div key={ct.id} className="flex items-center justify-between text-xs py-1.5 px-2 bg-neutral-50 rounded border border-neutral-100">
                <span className="text-neutral-600 truncate max-w-[150px] font-medium">{ct.title}</span>
                <span className="text-emerald-600 bg-emerald-50 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold uppercase">Done</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Column 2: Active Workspace review panel */}
      <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm lg:col-span-2 space-y-6">
        {activeTask ? (
          <div className="space-y-6">
            {/* Workspace status bar details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">{activeWorkflow?.name}</span>
                <h2 className="text-lg font-bold text-gray-950 mt-1">{activeTask.title}</h2>
                <p className="text-xs text-gray-500 mt-1 font-mono">Workflow ID Reference: {activeTask.workflow_id}</p>
              </div>

              <div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                  activeTask.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                  activeTask.status === 'Review' ? 'bg-orange-50 text-orange-700' :
                  'bg-blue-50 text-blue-700'
                }`}>
                  Status: {activeTask.status}
                </span>
              </div>
            </div>

            {/* Context information */}
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">Core Specifications</span>
              <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/50">
                <p className="text-xs text-neutral-800 leading-relaxed whitespace-pre-line">{activeTask.description}</p>
              </div>
            </div>

            {/* Workflow clear Timeline visualization */}
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">Orchestrator Sequence timeline</span>
              
              <div className="relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100 space-y-4">
                {activeStages.map((stage) => {
                  const aprNode = activeTaskApprovals.find(a => a.stage_id === stage.id);
                  const isActive = activeTask.current_stage_id === stage.id;
                  
                  let statusLabel = 'Locked';
                  let statusColor = 'text-neutral-400 border-neutral-200 bg-white';

                  if (aprNode) {
                    if (aprNode.decision === 'Approved') {
                      statusLabel = 'Completed';
                      statusColor = 'text-emerald-700 border-emerald-500 bg-emerald-50';
                    } else if (aprNode.decision === 'Rejected') {
                      statusLabel = 'Rejected';
                      statusColor = 'text-red-700 border-red-500 bg-red-50';
                    } else if (aprNode.decision === 'Changes Requested') {
                      statusLabel = 'Revision Requested';
                      statusColor = 'text-amber-700 border-amber-500 bg-amber-50';
                    } else {
                      statusLabel = 'Awaiting Sign-off';
                      statusColor = 'text-indigo-700 border-indigo-600 bg-indigo-50 font-bold';
                    }
                  }

                  return (
                    <div key={stage.id} className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      {/* Timeline dot */}
                      <span className={`absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full border-2 ring-4 ring-white ${
                        statusLabel === 'Completed' ? 'bg-emerald-500 border-emerald-500' :
                        isActive ? 'bg-indigo-600 border-indigo-600 animate-pulse' :
                        'bg-gray-300 border-gray-300'
                      }`}></span>

                      <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-bold text-neutral-950">{stage.stage_name}</span>
                          <span className="text-[10px] text-gray-400">({stage.approver_role})</span>
                        </div>
                        {aprNode && aprNode.comments && (
                          <div className="flex items-start gap-1 mt-1 text-[11px] text-gray-500 ml-2 italic">
                            <CornerDownRight className="w-3 h-3 mt-0.5 text-neutral-400 flex-shrink-0" />
                            <span>Remarks: &ldquo;{aprNode.comments}&rdquo;</span>
                          </div>
                        )}
                      </div>

                      <div className="text-right sm:text-right">
                        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColor}`}>
                          {statusLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Decision Submission form if status is Review */}
            {activeTask.status !== 'Completed' ? (
              <div className="border-t border-gray-100 pt-5 space-y-4">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">Submit Official Review Decision</span>

                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50">
                  <div className="flex items-center gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-indigo-950">Active Action Authority: {currentRole}</span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Directives & Review Comments</label>
                    <textarea
                      id="decision-comments"
                      placeholder="Enter verification comments, compliance status, audit values, or revision instructions..."
                      value={decisionComments}
                      onChange={(e) => setDecisionComments(e.target.value)}
                      rows={2}
                      className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>

                  {successNotice && (
                    <div className="bg-emerald-50 text-emerald-700 text-xs font-semibold p-3.5 border border-emerald-100 rounded-lg mt-3">
                      {successNotice}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                    <button
                      id="btn-approve"
                      onClick={() => handleDecision('Approved')}
                      className="bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1 shadow transition-all outline-none"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Approve Request</span>
                    </button>

                    <button
                      id="btn-request-changes"
                      onClick={() => handleDecision('Changes Requested')}
                      className="bg-amber-500 text-white hover:bg-amber-600 font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1 shadow transition-all outline-none"
                    >
                      <RefreshCcw className="w-4 h-4" />
                      <span>Request Changes</span>
                    </button>

                    <button
                      id="btn-reject"
                      onClick={() => handleDecision('Rejected')}
                      className="bg-red-600 text-white hover:bg-red-700 font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1 shadow transition-all outline-none"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject Request</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 p-4 border border-emerald-100 rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-700">This request has reached its target terminal completed state. All clearance stages passed.</span>
              </div>
            )}
          </div>
        ) : (
          <div className="py-20 text-center text-gray-500">
            <CheckCircle className="w-12 h-12 text-neutral-300 mx-auto mb-3 animate-bounce" />
            <p className="font-bold text-base text-gray-900">Your Action Desk is Clear</p>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">Select any pending request from the left inbox thread or submit a request via the Tasks area to initiate a verification stage.</p>
          </div>
        )}

        {/* Audit Log Stream Panel */}
        <div className="border-t border-gray-150 pt-6 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <History className="w-4 h-4 text-indigo-600" />
              <span>General Flow Dispatch Logs</span>
            </h4>
            <span className="text-[10px] text-gray-400 uppercase font-bold">Audit Log Ledger</span>
          </div>

          <div className="bg-neutral-50 rounded-xl border border-neutral-100 p-4 overflow-y-auto max-h-[180px] space-y-3 font-mono text-[11px]">
            {auditLogs.map((log) => (
              <div key={log.id} className="flex items-start justify-between border-b border-gray-150 pb-2.5 last:border-0 last:pb-0 gap-4">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-indigo-600 font-bold">[{log.action}]</span>
                    <span className="text-gray-950 font-bold text-[10px] px-1 py-0.2 bg-gray-200/60 rounded">
                      BY: {log.user} ({log.role})
                    </span>
                  </div>
                  <p className="text-neutral-500 mt-1 leading-normal text-[10.5px]">{log.details}</p>
                </div>
                <span className="text-neutral-400 text-[10px] whitespace-nowrap">{log.timestamp.substring(11, 19)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
