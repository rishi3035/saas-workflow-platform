import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Team, Workflow, WorkflowStage, Task, Approval, ApprovalDecision, Notification, AuditLog, TaskStatus } from '../types';
import { SEED_USERS, SEED_TEAMS, SEED_WORKFLOWS, SEED_STAGES, SEED_TASKS, SEED_APPROVALS, SEED_NOTIFICATIONS, SEED_AUDIT_LOGS } from '../data/mockData';

interface PlatformContextProps {
  currentUser: User;
  currentRole: UserRole;
  users: User[];
  teams: Team[];
  workflows: Workflow[];
  workflowStages: WorkflowStage[];
  tasks: Task[];
  approvals: Approval[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  setCurrentUser: (user: User) => void;
  setCurrentRole: (role: UserRole) => void;
  
  // Workflows
  addWorkflow: (name: string, description: string, category: string, stages: { stage_name: string; approver_role: UserRole }[]) => void;
  deleteWorkflow: (id: string) => void;
  
  // Tasks
  addTask: (title: string, description: string, workflowId: string, priority: Task['priority'], dueDate: string) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  
  // Approvals
  submitApprovalDecision: (taskId: string, decision: 'Approved' | 'Rejected' | 'Changes Requested', comments: string) => void;
  
  // Notifications
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  
  // Settings / Admin Panel
  addUser: (name: string, email: string, role: UserRole, department: string) => void;
  addTeam: (team_name: string, memberIds: string[]) => void;
  
  // Auth simulation triggers
  isLoggedIn: boolean;
  loginUser: (email: string, role: UserRole) => boolean;
  logoutUser: () => void;
  signupUser: (name: string, email: string, role: UserRole, department: string) => void;
}

const PlatformContext = createContext<PlatformContextProps | undefined>(undefined);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial values from localStorage or seed fallback
  const [currentUser, setCurrentUserInternal] = useState<User>(() => {
    const saved = localStorage.getItem('saas_current_user');
    return saved ? JSON.parse(saved) : SEED_USERS[0];
  });

  const [currentRole, setCurrentRoleInternal] = useState<UserRole>(() => {
    const saved = localStorage.getItem('saas_current_role');
    return saved ? (saved as UserRole) : 'Admin';
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('saas_is_logged_in');
    return saved === 'true';
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('saas_users');
    return saved ? JSON.parse(saved) : SEED_USERS;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem('saas_teams');
    return saved ? JSON.parse(saved) : SEED_TEAMS;
  });

  const [workflows, setWorkflows] = useState<Workflow[]>(() => {
    const saved = localStorage.getItem('saas_workflows');
    return saved ? JSON.parse(saved) : SEED_WORKFLOWS;
  });

  const [workflowStages, setWorkflowStages] = useState<WorkflowStage[]>(() => {
    const saved = localStorage.getItem('saas_workflow_stages');
    return saved ? JSON.parse(saved) : SEED_STAGES;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('saas_tasks');
    return saved ? JSON.parse(saved) : SEED_TASKS;
  });

  const [approvals, setApprovals] = useState<Approval[]>(() => {
    const saved = localStorage.getItem('saas_approvals');
    return saved ? JSON.parse(saved) : SEED_APPROVALS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('saas_notifications');
    return saved ? JSON.parse(saved) : SEED_NOTIFICATIONS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('saas_audit_logs');
    return saved ? JSON.parse(saved) : SEED_AUDIT_LOGS;
  });

  // Keep state synced inside localStorage
  useEffect(() => {
    localStorage.setItem('saas_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('saas_current_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('saas_is_logged_in', String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('saas_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('saas_teams', JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem('saas_workflows', JSON.stringify(workflows));
  }, [workflows]);

  useEffect(() => {
    localStorage.setItem('saas_workflow_stages', JSON.stringify(workflowStages));
  }, [workflowStages]);

  useEffect(() => {
    localStorage.setItem('saas_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('saas_approvals', JSON.stringify(approvals));
  }, [approvals]);

  useEffect(() => {
    localStorage.setItem('saas_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('saas_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleInternal(role);
    // Find matching user with same role to stay consistent
    const matchingUser = users.find(u => u.role === role);
    if (matchingUser) {
      setCurrentUserInternal(matchingUser);
    }
  };

  const setCurrentUser = (user: User) => {
    setCurrentUserInternal(user);
    setCurrentRoleInternal(user.role);
  };

  const logAction = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      action,
      user: currentUser.name,
      role: currentRole,
      timestamp: new Date().toISOString(),
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const createNotification = (userId: string, title: string, message: string, type: 'In-App' | 'Email' = 'In-App') => {
    const newNotif: Notification = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      user_id: userId,
      title,
      message,
      status: 'Unread',
      timestamp: new Date().toISOString(),
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Login simulation
  const loginUser = (email: string, role: UserRole): boolean => {
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUser(existing);
      setIsLoggedIn(true);
      logAction('User Login', `Logged in as ${existing.name} (${existing.role})`);
      return true;
    } else {
      // Create user dummy
      const firstPart = email.split('@')[0] || 'User';
      const formattedName = firstPart.replace('.', ' ').split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ');
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: formattedName,
        email: email,
        role: role,
        avatar: firstPart.substring(0, 2).toUpperCase(),
        department: 'General Operations'
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      setIsLoggedIn(true);
      logAction('User Registered & Login', `Registered ${newUser.name} with role ${role}`);
      return true;
    }
  };

  const logoutUser = () => {
    logAction('User Logged Out', `Logged out account: ${currentUser.email}`);
    setIsLoggedIn(false);
  };

  const signupUser = (name: string, email: string, role: UserRole, department: string) => {
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) return;
    
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      avatar: initials || 'US',
      department
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    logAction('Account Created', `Created user ${name} in ${department} as ${role}`);
  };

  // Add Workflow (Admin)
  const addWorkflow = (name: string, description: string, category: string, stages: { stage_name: string; approver_role: UserRole }[]) => {
    const wfId = `wf-${Date.now()}`;
    const newWf: Workflow = {
      id: wfId,
      name,
      description,
      category,
      stagesCount: stages.length
    };

    const newStages: WorkflowStage[] = stages.map((stage, idx) => ({
      id: `stage-${wfId}-${idx}`,
      workflow_id: wfId,
      stage_name: stage.stage_name,
      approver_role: stage.approver_role,
      order: idx + 1
    }));

    setWorkflows(prev => [...prev, newWf]);
    setWorkflowStages(prev => [...prev, ...newStages]);
    logAction('Workflow Configured', `Created workflow "${name}" with ${stages.length} custom approval stages.`);
  };

  // Delete Workflow
  const deleteWorkflow = (id: string) => {
    const workflow = workflows.find(w => w.id === id);
    setWorkflows(prev => prev.filter(w => w.id !== id));
    setWorkflowStages(prev => prev.filter(s => s.workflow_id !== id));
    logAction('Workflow Deleted', `Removed workflow: ${workflow?.name || id}`);
  };

  // Submit new request Task (Employee, Admin, etc.)
  const addTask = (title: string, description: string, workflowId: string, priority: Task['priority'], dueDate: string) => {
    const taskId = `task-${Date.now()}`;
    
    // Find first stage for the workflow
    const wfStages = workflowStages
      .filter(s => s.workflow_id === workflowId)
      .sort((a, b) => a.order - b.order);

    if (wfStages.length === 0) return;

    const firstStage = wfStages[0];
    const secondStage = wfStages[1] || firstStage; // Usually first stage is creator submission, second stage is actual first review

    // Determine assignee. If there's a second stage, assign to users with that role. Else assign to creator.
    const assigneesWithRole = users.filter(u => u.role === secondStage.approver_role);
    const assignedUser = assigneesWithRole.length > 0 ? assigneesWithRole[0].id : currentUser.id;

    const newTask: Task = {
      id: taskId,
      workflow_id: workflowId,
      title,
      description,
      assigned_to: assignedUser,
      created_by: currentUser.id,
      status: secondStage.id !== firstStage.id ? 'Review' : 'Pending',
      priority,
      due_date: dueDate,
      current_stage_id: secondStage.id,
      created_at: new Date().toISOString().split('T')[0]
    };

    // Create approvals records for stages
    const newApprovals: Approval[] = wfStages.map(stage => {
      const isFirst = stage.id === firstStage.id;
      return {
        id: `appr-${taskId}-${stage.id}`,
        task_id: taskId,
        stage_id: stage.id,
        approved_by: isFirst ? currentUser.id : undefined,
        decision: isFirst ? 'Approved' : 'Pending',
        comments: isFirst ? 'Auto-approved on submission' : '',
        timestamp: isFirst ? new Date().toISOString() : undefined
      };
    });

    setTasks(prev => [newTask, ...prev]);
    setApprovals(prev => [...prev, ...newApprovals]);
    logAction('Approval Task Initiated', `Launched request: "${title}" routing to ${secondStage.stage_name}.`);

    // Notify target role users
    users.forEach(u => {
      if (u.role === secondStage.approver_role && u.id !== currentUser.id) {
        createNotification(u.id, 'Approval Task Assigned', `New ${priority} request awaits your review: "${title}".`, 'In-App');
        createNotification(u.id, 'Email Dispatch Alert', `Sent review invite for: "${title}".`, 'Email');
      }
    });
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
    logAction('Task Status Altered', `Moved task ID ${taskId} status to ${status}.`);
  };

  // Submit approval decision (Manager, Exec, Admin)
  const submitApprovalDecision = (taskId: string, decision: 'Approved' | 'Rejected' | 'Changes Requested', comments: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const currentStage = workflowStages.find(s => s.id === task.current_stage_id);
    if (!currentStage) return;

    // Find all stages for this workflow
    const wfStages = workflowStages
      .filter(s => s.workflow_id === task.workflow_id)
      .sort((a, b) => a.order - b.order);

    const currentStageIdx = wfStages.findIndex(s => s.id === task.current_stage_id);

    // Update active approval card
    setApprovals(prev =>
      prev.map(appr =>
        appr.task_id === taskId && appr.stage_id === task.current_stage_id
          ? {
              ...appr,
              approved_by: currentUser.id,
              decision: decision as ApprovalDecision,
              comments,
              timestamp: new Date().toISOString()
            }
          : appr
      )
    );

    let nextStatus: TaskStatus = 'Review';
    let nextStageId = task.current_stage_id;
    let nextAssigneeId = task.assigned_to;
    let logMessage = '';

    if (decision === 'Approved') {
      const hasNextStage = currentStageIdx !== -1 && currentStageIdx < wfStages.length - 1;

      if (hasNextStage) {
        const nextStage = wfStages[currentStageIdx + 1];
        nextStageId = nextStage.id;
        
        // Assign to next role's user
        const potentialAssignees = users.filter(u => u.role === nextStage.approver_role);
        nextAssigneeId = potentialAssignees.length > 0 ? potentialAssignees[0].id : currentUser.id;
        nextStatus = 'Review';
        logMessage = `Approved stage "${currentStage.stage_name}". Advanced to "${nextStage.stage_name}".`;

        // Notify next approver
        potentialAssignees.forEach(u => {
          createNotification(u.id, 'Approval Escalation', `Request "${task.title}" escalated to you for "${nextStage.stage_name}".`, 'In-App');
        });
        
        // Notify owner
        createNotification(task.created_by, 'Request Progress update', `Your request "${task.title}" was approved by ${currentUser.name} and forwarded to ${nextStage.stage_name}.`, 'In-App');
      } else {
        // Fully approved workflow!
        nextStatus = 'Completed';
        nextAssigneeId = task.created_by; // Assign back to sender
        logMessage = `Fully approved. Workflow successfully completed.`;

        // Notify owner
        createNotification(task.created_by, 'Request Completed!', `Success! Your request "${task.title}" has been fully approved.`, 'In-App');
        createNotification(task.created_by, 'Email Despatch: Request Sourced', `Official copy for: "${task.title}" compiled & delivered.`, 'Email');
      }
    } else if (decision === 'Rejected') {
      nextStatus = 'Completed'; // Reached final terminal state but as failed/rejected
      logMessage = `Rejected at stage "${currentStage.stage_name}". Workflow halted.`;
      
      // Notify owner
      createNotification(task.created_by, 'Request Rejected', `Your request "${task.title}" was rejected at "${currentStage.stage_name}" by ${currentUser.name}. Comments: "${comments}"`, 'In-App');
    } else {
      // Changes requested
      nextStatus = 'In Progress';
      nextAssigneeId = task.created_by; // Send back to submitter
      logMessage = `Changes requested at "${currentStage.stage_name}". Returned to submitter.`;

      // Notify owner
      createNotification(task.created_by, 'Revision Requested', `Revision requested on "${task.title}" by ${currentUser.name}: "${comments}"`, 'In-App');
    }

    // Save task updates
    setTasks(prev =>
      prev.map(t =>
        t.id === taskId
          ? {
              ...t,
              status: nextStatus,
              current_stage_id: nextStageId,
              assigned_to: nextAssigneeId
            }
          : t
      )
    );

    logAction('Approval Process Triggered', `[${decision}] on "${task.title}". ${logMessage}`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'Read' } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, status: 'Read' })));
  };

  const addUser = (name: string, email: string, role: UserRole, department: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      avatar: initials || 'US',
      department
    };
    setUsers(prev => [...prev, newUser]);
    logAction('Admin Team Update', `Added teammate ${name} in ${department} as ${role}`);
  };

  const addTeam = (team_name: string, memberIds: string[]) => {
    const newTeam: Team = {
      id: `team-${Date.now()}`,
      team_name,
      members: memberIds
    };
    setTeams(prev => [...prev, newTeam]);
    logAction('Admin Org Configuration', `Created collaborative team "${team_name}" with ${memberIds.length} members.`);
  };

  return (
    <PlatformContext.Provider
      value={{
        currentUser,
        currentRole,
        users,
        teams,
        workflows,
        workflowStages,
        tasks,
        approvals,
        notifications,
        auditLogs,
        setCurrentUser,
        setCurrentRole,
        addWorkflow,
        deleteWorkflow,
        addTask,
        updateTaskStatus,
        submitApprovalDecision,
        markNotificationRead,
        clearAllNotifications,
        addUser,
        addTeam,
        isLoggedIn,
        loginUser,
        logoutUser,
        signupUser
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) throw new Error('usePlatform must be used within a PlatformProvider');
  return context;
};
