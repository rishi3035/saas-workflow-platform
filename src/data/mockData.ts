import { User, Team, Workflow, WorkflowStage, Task, Approval, Notification, AuditLog } from '../types';

export const SEED_USERS: User[] = [
  {
    id: 'user-admin-1',
    name: 'Sarah Connor',
    email: 'sarah.connor@enterprise.io',
    role: 'Admin',
    avatar: 'SC',
    department: 'Operations'
  },
  {
    id: 'user-manager-1',
    name: 'Michael Scott',
    email: 'michael.scott@enterprise.io',
    role: 'Manager',
    avatar: 'MS',
    department: 'Sales & Region'
  },
  {
    id: 'user-manager-2',
    name: 'Angela Martin',
    email: 'angela.martin@enterprise.io',
    role: 'Manager',
    avatar: 'AM',
    department: 'Finance'
  },
  {
    id: 'user-employee-1',
    name: 'Jim Halpert',
    email: 'jim.halpert@enterprise.io',
    role: 'Employee',
    avatar: 'JH',
    department: 'Sales'
  },
  {
    id: 'user-employee-2',
    name: 'Pam Beesly',
    email: 'pam.beesly@enterprise.io',
    role: 'Employee',
    avatar: 'PB',
    department: 'Marketing'
  },
  {
    id: 'user-exec-1',
    name: 'David Wallace',
    email: 'david.wallace@enterprise.io',
    role: 'Executive',
    avatar: 'DW',
    department: 'Executive Board'
  }
];

export const SEED_TEAMS: Team[] = [
  {
    id: 'team-1',
    team_name: 'Regional Sales',
    members: ['user-manager-1', 'user-employee-1']
  },
  {
    id: 'team-2',
    team_name: 'Finance & Accounts',
    members: ['user-manager-2']
  },
  {
    id: 'team-3',
    team_name: 'Creative & Marketing',
    members: ['user-employee-2']
  }
];

export const SEED_WORKFLOWS: Workflow[] = [
  {
    id: 'wf-1',
    name: 'Capital Expenditure Request',
    description: 'Approval route for high-value items, custom enterprise tooling, or workspace capital upgrades.',
    category: 'Finance',
    stagesCount: 4
  },
  {
    id: 'wf-2',
    name: 'Employee Offboarding Clearance',
    description: 'Checklist workflow for returning operational hardware, terminating SaaS accounts, and issuing final pay packages.',
    category: 'Human Resources',
    stagesCount: 3
  },
  {
    id: 'wf-3',
    name: 'Content Marketing Approval',
    description: 'Editorial process for cross-publishing public-facing blogs, advertising brochures, and official press releases.',
    category: 'Marketing',
    stagesCount: 3
  }
];

export const SEED_STAGES: WorkflowStage[] = [
  // CapEx Request
  {
    id: 'stage-1-1',
    workflow_id: 'wf-1',
    stage_name: 'Employee Draft Submission',
    approver_role: 'Employee',
    order: 1
  },
  {
    id: 'stage-1-2',
    workflow_id: 'wf-1',
    stage_name: 'Department Manager Review',
    approver_role: 'Manager',
    order: 2
  },
  {
    id: 'stage-1-3',
    workflow_id: 'wf-1',
    stage_name: 'Finance Controller Audit',
    approver_role: 'Manager',
    order: 3
  },
  {
    id: 'stage-1-4',
    workflow_id: 'wf-1',
    stage_name: 'Completed Procurement',
    approver_role: 'Admin',
    order: 4
  },

  // Employee Offboarding
  {
    id: 'stage-2-1',
    workflow_id: 'wf-2',
    stage_name: 'Hardware Asset Recovery',
    approver_role: 'Admin',
    order: 1
  },
  {
    id: 'stage-2-2',
    workflow_id: 'wf-2',
    stage_name: 'HR Contract Deactivation',
    approver_role: 'Manager',
    order: 2
  },
  {
    id: 'stage-2-3',
    workflow_id: 'wf-2',
    stage_name: 'Final Accounts Clearance',
    approver_role: 'Executive',
    order: 3
  },

  // Content Marketing
  {
    id: 'stage-3-1',
    workflow_id: 'wf-3',
    stage_name: 'Copywriter Draft Submission',
    approver_role: 'Employee',
    order: 1
  },
  {
    id: 'stage-3-2',
    workflow_id: 'wf-3',
    stage_name: 'Editor Design Review',
    approver_role: 'Manager',
    order: 2
  },
  {
    id: 'stage-3-3',
    workflow_id: 'wf-3',
    stage_name: 'Executive CMO Signoff',
    approver_role: 'Executive',
    order: 3
  }
];

export const SEED_TASKS: Task[] = [
  {
    id: 'task-1',
    workflow_id: 'wf-1',
    title: 'Purchase of 3x MacBook Pro for Dev Team',
    description: 'Hardware upgrade for senior developers. Total cost is $7,500. Required for regional expansion projects.',
    assigned_to: 'user-manager-1', // Assigned to Regional Manager Michael for Review
    created_by: 'user-employee-1', // Jim Halpert
    status: 'Review',
    priority: 'High',
    due_date: '2026-06-20',
    current_stage_id: 'stage-1-2', // Department Manager Review
    created_at: '2026-06-12'
  },
  {
    id: 'task-2',
    workflow_id: 'wf-1',
    title: 'Enterprise CRM Annual Renewal License',
    description: 'Annual Salesforce package seat replenishment for the Sales crew. Total expenditure is $14,200.',
    assigned_to: 'user-manager-2', // Assigned to Finance head Angela for Controller Audit
    created_by: 'user-employee-1',
    status: 'In Progress',
    priority: 'Urgent',
    due_date: '2026-06-18',
    current_stage_id: 'stage-1-3', // Finance Controller Audit (Manager Scott already approved Stage 2)
    created_at: '2026-06-10'
  },
  {
    id: 'task-3',
    workflow_id: 'wf-3',
    title: 'Q3 Product Feature Release Blog Post',
    description: 'Draft describing new automated email action features for the SaaS platform. Public release slated for July.',
    assigned_to: 'user-manager-1', // Micheal Scott Review
    created_by: 'user-employee-2', // Pam Beesly
    status: 'Review',
    priority: 'Medium',
    due_date: '2026-06-25',
    current_stage_id: 'stage-3-2', // Editor Design Review
    created_at: '2026-06-13'
  },
  {
    id: 'task-4',
    workflow_id: 'wf-2',
    title: 'Clearance Protocol - Stanley Hudson',
    description: 'Employee retirement clearance. Full asset return checklist and final severance settlement paperwork.',
    assigned_to: 'user-exec-1', // David Wallace Clearance
    created_by: 'user-admin-1',
    status: 'Completed',
    priority: 'Low',
    due_date: '2026-06-14',
    current_stage_id: 'stage-2-3',
    created_at: '2026-06-08'
  }
];

export const SEED_APPROVALS: Approval[] = [
  // CapEx Request (task 1)
  {
    id: 'appr-1-1',
    task_id: 'task-1',
    stage_id: 'stage-1-1',
    approved_by: 'user-employee-1',
    decision: 'Approved',
    comments: 'Request initiated with draft quote attachments.',
    timestamp: '2026-06-12T10:00:00Z'
  },
  {
    id: 'appr-1-2',
    task_id: 'task-1',
    stage_id: 'stage-1-2',
    decision: 'Pending',
    comments: ''
  },

  // CapEx Request CRM (task 2)
  {
    id: 'appr-2-1',
    task_id: 'task-2',
    stage_id: 'stage-1-1',
    approved_by: 'user-employee-1',
    decision: 'Approved',
    comments: 'Budget calculated according to current headcounts.',
    timestamp: '2026-06-10T09:00:00Z'
  },
  {
    id: 'appr-2-2',
    task_id: 'task-2',
    stage_id: 'stage-1-2',
    approved_by: 'user-manager-1',
    decision: 'Approved',
    comments: 'Crucial for team performance. Approved.',
    timestamp: '2026-06-11T14:30:00Z'
  },
  {
    id: 'appr-2-3',
    task_id: 'task-2',
    stage_id: 'stage-1-3',
    decision: 'Pending',
    comments: ''
  },

  // Content Editorial (task 3)
  {
    id: 'appr-3-1',
    task_id: 'task-3',
    stage_id: 'stage-3-1',
    approved_by: 'user-employee-2',
    decision: 'Approved',
    comments: 'First draft structured and outline submitted.',
    timestamp: '2026-06-13T11:15:00Z'
  },
  {
    id: 'appr-3-2',
    task_id: 'task-3',
    stage_id: 'stage-3-2',
    decision: 'Pending',
    comments: ''
  },

  // Retirement Clearance (task 4 - Completed)
  {
    id: 'appr-4-1',
    task_id: 'task-4',
    stage_id: 'stage-2-1',
    approved_by: 'user-admin-1',
    decision: 'Approved',
    comments: 'Laptop, badge, and corporate token verified as returned.',
    timestamp: '2026-06-08T09:00:00Z'
  },
  {
    id: 'appr-4-2',
    task_id: 'task-4',
    stage_id: 'stage-2-2',
    approved_by: 'user-manager-1',
    decision: 'Approved',
    comments: 'Retirement contract signed and filed.',
    timestamp: '2026-06-10T16:00:00Z'
  },
  {
    id: 'appr-4-3',
    task_id: 'task-4',
    stage_id: 'stage-2-3',
    approved_by: 'user-exec-1',
    decision: 'Approved',
    comments: 'Severance bundle audited. Best wishes to Stanley on his retirement.',
    timestamp: '2026-06-14T08:30:00Z'
  }
];

export const SEED_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'user-manager-1',
    title: 'Pending Asset Approval',
    message: 'Sarah assigned the Purchase of 3x MacBook Pro task to your department queue.',
    status: 'Unread',
    timestamp: '2026-06-12T10:02:00Z',
    type: 'In-App'
  },
  {
    id: 'notif-2',
    user_id: 'user-manager-1',
    title: 'Email Dispatch: Task Assigned',
    message: '[EMAIL SENT] To: michael.scott@enterprise.io - A cap-ex request requires your attention.',
    status: 'Read',
    timestamp: '2026-06-12T10:02:00Z',
    type: 'Email'
  },
  {
    id: 'notif-3',
    user_id: 'user-employee-1',
    title: 'Approval Cleared successfully',
    message: 'Your Sales CRM request has progressed past Department Manager Review Stage.',
    status: 'Unread',
    timestamp: '2026-06-11T14:31:00Z',
    type: 'In-App'
  }
];

export const SEED_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    action: 'Workflow Created',
    user: 'Sarah Connor',
    role: 'Admin',
    timestamp: '2026-06-01T09:00:00Z',
    details: 'Created Capital Expenditure Request with 4 initial processing stages.'
  },
  {
    id: 'log-2',
    action: 'Task Initiated',
    user: 'Jim Halpert',
    role: 'Employee',
    timestamp: '2026-06-10T09:00:00Z',
    details: 'Initiated CapEx request for Enterprise CRM Annual Renewal'
  },
  {
    id: 'log-3',
    action: 'Approval Decision Recorded',
    user: 'Michael Scott',
    role: 'Manager',
    timestamp: '2026-06-11T14:30:00Z',
    details: 'Approved stage 2 for Employee CRM request with remarks "Crucial for performance"'
  }
];
