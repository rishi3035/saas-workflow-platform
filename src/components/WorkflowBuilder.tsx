import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { UserRole, Workflow } from '../types';
import { 
  Plus, 
  Trash2, 
  MoveDown, 
  Settings2, 
  Briefcase, 
  Workflow as WorkflowIcon,
  HelpCircle,
  FileText,
  UserCheck,
  ShieldAlert,
  Info
} from 'lucide-react';

export const WorkflowBuilder: React.FC = () => {
  const { workflows, workflowStages, addWorkflow, deleteWorkflow, currentRole } = usePlatform();
  
  // Builder state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Operations');
  const [stages, setStages] = useState<{ stage_name: string; approver_role: UserRole }[]>([
    { stage_name: 'Employee Submission Draft', approver_role: 'Employee' },
    { stage_name: 'Direct Manager Approval', approver_role: 'Manager' },
    { stage_name: 'Operations Director Sign-off', approver_role: 'Executive' }
  ]);

  const [validationError, setValidationError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle stage creation helper
  const handleAddStage = () => {
    setStages(prev => [...prev, { stage_name: `New Stage Review Stage ${stages.length + 1}`, approver_role: 'Manager' }]);
  };

  const handleRemoveStage = (index: number) => {
    if (stages.length <= 1) {
      setValidationError('A workflow must possess at least 1 processing stage.');
      return;
    }
    setStages(prev => prev.filter((_, idx) => idx !== index));
    setValidationError('');
  };

  const handleStageFieldChange = (index: number, key: 'stage_name' | 'approver_role', value: string) => {
    setStages(prev => prev.map((s, idx) => {
      if (idx === index) {
        return {
          ...s,
          [key]: value as any
        };
      }
      return s;
    }));
  };

  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setSuccessMsg('');

    if (!name.trim()) {
      setValidationError('Please configure a valid name for the workflow.');
      return;
    }

    if (stages.some(s => !s.stage_name.trim())) {
      setValidationError('Please ensure all stages have valid custom labels.');
      return;
    }

    addWorkflow(name, description, category, stages);
    
    // Clear state
    setName('');
    setDescription('');
    setCategory('Operations');
    setStages([
      { stage_name: 'Employee Submission Draft', approver_role: 'Employee' },
      { stage_name: 'Direct Manager Approval', approver_role: 'Manager' },
      { stage_name: 'Operations Director Sign-off', approver_role: 'Executive' }
    ]);

    setSuccessMsg('Workflow framework compiled and seeded successfully!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Safe view message if current user is not admin
  if (currentRole !== 'Admin') {
    return (
      <div className="bg-white rounded-xl border border-dashed border-neutral-300 p-8 text-center max-w-lg mx-auto my-12">
        <ShieldAlert className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
        <h3 className="text-base font-bold text-gray-950">Administrative Permission Required</h3>
        <p className="text-xs text-gray-500 mt-2 leading-relaxed">
          Only administrators can create or edit global corporate flows. 
          Use the <strong>Interactive Role Switcher</strong> at the very top of the application to assume the <strong>Admin role</strong> to access this feature.
        </p>
      </div>
    );
  }

  return (
    <div id="workflow-builder-section" className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      {/* Configuration Form Card */}
      <div className="xl:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Settings2 className="w-4 h-4 text-indigo-600" />
            <span>Process Orchestration Engine</span>
          </h3>

          <form onSubmit={handleCreateWorkflow} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Workflow Label</label>
                <input
                  id="wf-input-name"
                  type="text"
                  placeholder="e.g. Purchase Request, Employee Leave..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Organizational Domain</label>
                <select
                  id="wf-select-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 focus:outline-none"
                >
                  <option value="Operations">Operations</option>
                  <option value="Finance">Finance & Procurements</option>
                  <option value="Human Resources">Human Resources (HR)</option>
                  <option value="Marketing">Creative & Marketing</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">Purpose & Description</label>
              <textarea
                id="wf-input-description"
                placeholder="Give employees guidelines for when this specific automated routing is required..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 focus:outline-none"
              />
            </div>

            {/* Stages Section visual timeline order */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase">Routing Stages Timeline</label>
                  <span className="text-[11px] text-gray-500">Determine sequential order and authorization levels</span>
                </div>
                <button
                  id="btn-wf-add-stage"
                  type="button"
                  onClick={handleAddStage}
                  className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200/50 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Insert Milestone</span>
                </button>
              </div>

              <div className="space-y-3 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-indigo-100">
                {stages.map((stage, idx) => (
                  <div key={idx} className="flex items-center gap-3 relative z-10 bg-white">
                    {/* Circle badge identifier */}
                    <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-xs font-bold text-indigo-700 font-mono shadow-sm">
                      S{idx + 1}
                    </div>

                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 p-3 border border-gray-100 rounded-xl bg-gray-50/50">
                      <div>
                        <input
                          id={`wf-stage-name-${idx}`}
                          type="text"
                          placeholder={`Stage ${idx + 1} Name`}
                          value={stage.stage_name}
                          onChange={(e) => handleStageFieldChange(idx, 'stage_name', e.target.value)}
                          className="w-full text-xs font-semibold bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          id={`wf-stage-role-${idx}`}
                          value={stage.approver_role}
                          onChange={(e) => handleStageFieldChange(idx, 'approver_role', e.target.value)}
                          className="flex-1 text-xs bg-white border border-gray-200 rounded-lg px-2 py-1.5 font-medium text-gray-700 focus:outline-none"
                        >
                          <option value="Employee">Employee (Submitter)</option>
                          <option value="Manager">Manager Reviewer</option>
                          <option value="Executive">Executive Board Signoff</option>
                          <option value="Admin">System Administrator</option>
                        </select>

                        <button
                          id={`btn-wf-stage-delete-${idx}`}
                          type="button"
                          onClick={() => handleRemoveStage(idx)}
                          className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded"
                          title="Delete Milestone"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error and Success notifications */}
            {validationError && (
              <div className="bg-red-50 text-red-700 text-xs font-semibold p-3.5 border border-red-100 rounded-xl flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>{validationError}</span>
              </div>
            )}

            {successMsg && (
              <div className="bg-emerald-50 text-emerald-700 text-xs font-semibold p-3.5 border border-emerald-100 rounded-xl flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                id="btn-wf-compile-submit"
                type="submit"
                className="w-full bg-neutral-950 text-white hover:bg-neutral-900 border border-neutral-900 text-sm font-semibold py-2.5 rounded-xl transition-all"
              >
                Compile & Seed Workflow Configuration
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Side list of active workflows */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm">
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider mb-4 flex items-center gap-2">
            <WorkflowIcon className="w-4 h-4 text-indigo-600" />
            <span>Active Framework Registries</span>
          </h3>

          <div className="space-y-4">
            {workflows.map(wf => {
              const stagesList = workflowStages
                .filter(s => s.workflow_id === wf.id)
                .sort((a, b) => a.order - b.order);

              return (
                <div key={wf.id} className="p-4 border border-gray-100 rounded-xl bg-neutral-50/50 hover:bg-white hover:border-gray-200 transition-all group relative">
                  {/* Delete button option */}
                  <button
                    id={`btn-wf-delete-row-${wf.id}`}
                    onClick={() => deleteWorkflow(wf.id)}
                    className="absolute top-3 right-3 p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded hidden group-hover:block transition-all"
                    title="Remove Workflow"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                      {wf.category}
                    </span>
                    <span className="text-[10px] font-bold text-neutral-400 font-mono">ID: {wf.id}</span>
                  </div>

                  <h4 className="text-sm font-bold text-gray-950 mt-1.5">{wf.name}</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{wf.description}</p>

                  <div className="mt-4 pt-3 border-t border-gray-100/80">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">Sequential Steps</span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {stagesList.map((stage, idx) => (
                        <React.Fragment key={stage.id}>
                          <span className="text-[11px] font-semibold text-neutral-700 bg-white border border-neutral-200 rounded px-1.5 py-0.5" title={`Role: ${stage.approver_role}`}>
                            {stage.stage_name}
                          </span>
                          {idx < stagesList.length - 1 && (
                            <span className="text-neutral-300 text-xs">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
