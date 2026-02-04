/**
 * Dashboard Data Models
 * Interfaces and types for enterprise dashboard
 */

export interface Holiday {
  id: string;
  date: Date;
  name: string;
  type: 'national' | 'regional' | 'company';
}

export interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  description?: string;
  type: 'meeting' | 'deadline' | 'event';
}

export interface TaskProgress {
  id: string;
  title: string;
  completed: number;
  total: number;
  percentage: number;
  status: 'completed' | 'pending' | 'in-progress';
  dueDate: Date;
  priority: 'high' | 'medium' | 'low';
}

export interface Approval {
  id: string;
  employeeId: string;
  employeeName: string;
  requesterName?: string;
  employeeRole: string;
  type: 'course' | 'leave' | 'task' | 'promotion';
  title?: string;
  description: string;
  requestDate: Date;
  status: 'pending' | 'approved' | 'rejected';
  priority?: 'high' | 'medium' | 'low';
  daysAgo: number;
}

export interface Notification {
  id: string;
  sender: string;
  senderRole: 'admin' | 'manager' | 'hr' | 'system';
  type?: 'alert' | 'deadline' | 'approval' | 'update' | 'message';
  title: string;
  message: string;
  date: Date;
  timestamp?: Date;
  isRead: boolean;
  read?: boolean;
  priority: 'high' | 'normal' | 'low';
  actionUrl?: string;
  hasAttachment: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: Date;
  priority: 'high' | 'normal';
  department?: string;
  type?: 'policy' | 'event' | 'maintenance' | 'holiday' | 'safety' | 'general';
  documentUrl?: string;
  attachment?: string;
  hasDocument: boolean;
}

export interface DashboardUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatar?: string;
  phoneNumber?: string;
}

export interface DashboardData {
  user: DashboardUser;
  holidays: Holiday[];
  events: CalendarEvent[];
  taskProgress: TaskProgress[];
  approvals: Approval[];
  notifications: Notification[];
  announcements: Announcement[];
  unreadNotificationCount: number;
  pendingApprovalsCount: number;
}
