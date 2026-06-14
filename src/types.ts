export type UserRole = 'Admin' | 'Manager' | 'Employee' | 'Executive';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

export interface Team {
  id: string;
  team_name: string;
  members: string[]; // User IDs
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  category: string;
  stagesCount: number;
}

export interface WorkflowStage {
  id: string;
  workflow_id: string;
  stage_name: string;
  approver_role: UserRole;
  order: number;
}

export type TaskStatus = 'Pending' | 'In Progress' | 'Review' | 'Completed';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Task {
  id: string;
  workflow_id: string;
  title: string;
  description: string;
  assigned_to: string; // User ID
  created_by: string; // User ID
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string;
  current_stage_id: string; // WorkflowStage ID
  created_at: string;
}

export type ApprovalDecision = 'Pending' | 'Approved' | 'Rejected' | 'Changes Requested';

export interface Approval {
  id: string;
  task_id: string;
  stage_id: string;
  approved_by?: string; // User ID
  decision: ApprovalDecision;
  comments: string;
  timestamp?: string;
}

export interface Notification {
  id: string;
  user_id: string;
  message: string;
  status: 'Read' | 'Unread';
  timestamp: string;
  type: 'In-App' | 'Email';
  title: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string; // User name or email
  role: UserRole;
  timestamp: string;
  details?: string;
}
