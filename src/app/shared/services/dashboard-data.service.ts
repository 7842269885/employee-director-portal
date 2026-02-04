/**
 * Dashboard Dummy Data Service
 * Provides mock data for dashboard components
 */

import { Injectable, signal, Signal } from '@angular/core';
import {
  Holiday,
  CalendarEvent,
  TaskProgress,
  Approval,
  Notification,
  Announcement,
  DashboardUser,
  DashboardData
} from '../models/dashboard.models';

@Injectable({
  providedIn: 'root'
})
export class DashboardDataService {
  readonly dashboardData = signal<DashboardData | null>(null);

  constructor() {
    this.initializeDummyData();
  }

  getDashboardData(): Signal<DashboardData | null> {
    return this.dashboardData;
  }

  private initializeDummyData(): void {
    const user: DashboardUser = {
      id: 'USR001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@company.com',
      role: 'Senior Software Engineer',
      department: 'Engineering',
      avatar: 'RK',
      phoneNumber: '+91 98765 43210'
    };

    const holidays: Holiday[] = [
      { id: 'H001', date: new Date(2026, 1, 26), name: 'Republic Day', type: 'national' },
      { id: 'H002', date: new Date(2026, 2, 8), name: 'Maha Shivaratri', type: 'national' },
      { id: 'H003', date: new Date(2026, 2, 29), name: 'Holi', type: 'national' },
      { id: 'H004', date: new Date(2026, 3, 2), name: 'Good Friday', type: 'national' },
      { id: 'H005', date: new Date(2026, 3, 14), name: 'Dr. Ambedkar Jayanti', type: 'national' },
      { id: 'H006', date: new Date(2026, 7, 15), name: 'Independence Day', type: 'national' },
      { id: 'H007', date: new Date(2026, 8, 2), name: 'Janmashtami', type: 'national' }
    ];

    const events: CalendarEvent[] = [
      {
        id: 'E001',
        date: new Date(2026, 1, 10),
        title: 'Team Standup',
        description: 'Daily standup meeting',
        type: 'meeting'
      },
      {
        id: 'E002',
        date: new Date(2026, 1, 15),
        title: 'Project Deadline',
        description: 'Q1 Project Submission',
        type: 'deadline'
      },
      {
        id: 'E003',
        date: new Date(2026, 1, 20),
        title: 'Company Event',
        description: 'Annual Team Building',
        type: 'event'
      }
    ];

    const taskProgress: TaskProgress[] = [
      {
        id: 'T001',
        title: 'Website Redesign',
        completed: 85,
        total: 100,
        percentage: 85,
        status: 'in-progress',
        dueDate: new Date(2026, 2, 15),
        priority: 'high'
      },
      {
        id: 'T002',
        title: 'API Development',
        completed: 45,
        total: 50,
        percentage: 90,
        status: 'in-progress',
        dueDate: new Date(2026, 2, 10),
        priority: 'high'
      },
      {
        id: 'T003',
        title: 'Database Migration',
        completed: 30,
        total: 30,
        percentage: 100,
        status: 'completed',
        dueDate: new Date(2026, 1, 28),
        priority: 'medium'
      },
      {
        id: 'T004',
        title: 'Code Review',
        completed: 0,
        total: 10,
        percentage: 0,
        status: 'pending',
        dueDate: new Date(2026, 2, 5),
        priority: 'low'
      }
    ];

    const approvals: Approval[] = [
      {
        id: 'A001',
        employeeId: 'E001',
        employeeName: 'Alice Johnson',
        employeeRole: 'Software Engineer',
        type: 'course',
        description: 'AWS Solutions Architect Certification',
        requestDate: new Date(2026, 0, 25),
        status: 'pending',
        daysAgo: 9
      },
      {
        id: 'A002',
        employeeId: 'E002',
        employeeName: 'Bob Smith',
        employeeRole: 'Product Manager',
        type: 'leave',
        description: 'Annual Leave Request - 5 days',
        requestDate: new Date(2026, 0, 28),
        status: 'pending',
        daysAgo: 6
      },
      {
        id: 'A003',
        employeeId: 'E003',
        employeeName: 'Carol Lee',
        employeeRole: 'HR Manager',
        type: 'promotion',
        description: 'Promotion to Senior HR Manager',
        requestDate: new Date(2026, 0, 20),
        status: 'approved',
        daysAgo: 14
      },
      {
        id: 'A004',
        employeeId: 'E004',
        employeeName: 'David Brown',
        employeeRole: 'QA Engineer',
        type: 'task',
        description: 'Special Project Assignment',
        requestDate: new Date(2026, 0, 22),
        status: 'rejected',
        daysAgo: 12
      }
    ];

    const notifications: Notification[] = [
      {
        id: 'N001',
        sender: 'Admin',
        senderRole: 'admin',
        title: 'System Maintenance',
        message: 'Scheduled maintenance on database servers tonight from 11 PM to 1 AM',
        date: new Date(Date.now() - 2 * 60 * 60 * 1000),
        isRead: false,
        priority: 'high',
        hasAttachment: false
      },
      {
        id: 'N002',
        sender: 'HR Department',
        senderRole: 'hr',
        title: 'Policy Update',
        message: 'New Remote Work Policy effective from Feb 1, 2026',
        date: new Date(Date.now() - 5 * 60 * 60 * 1000),
        isRead: false,
        priority: 'normal',
        hasAttachment: true
      },
      {
        id: 'N003',
        sender: 'Your Manager',
        senderRole: 'manager',
        title: 'Performance Review',
        message: 'Your Q4 performance review is scheduled for Feb 10, 2026',
        date: new Date(Date.now() - 24 * 60 * 60 * 1000),
        isRead: true,
        priority: 'normal',
        hasAttachment: false
      },
      {
        id: 'N004',
        sender: 'System',
        senderRole: 'system',
        title: 'Task Assigned',
        message: 'You have been assigned a new task: Frontend Bug Fixes',
        date: new Date(Date.now() - 48 * 60 * 60 * 1000),
        isRead: true,
        priority: 'normal',
        hasAttachment: false
      }
    ];

    const announcements: Announcement[] = [
      {
        id: 'AN001',
        title: 'Annual Company Summit 2026',
        description: 'Join us for our biggest annual event. Network with colleagues and leaders.',
        date: new Date(2026, 2, 15),
        priority: 'high',
        type: 'event',
        department: 'All',
        attachment: 'summit_2026_details.pdf',
        hasDocument: true
      },
      {
        id: 'AN002',
        title: 'New Benefits Program',
        description: 'Enhanced health insurance and wellness benefits now available',
        date: new Date(2026, 1, 28),
        priority: 'high',
        type: 'policy',
        department: 'All',
        attachment: 'benefits_guide_2026.pdf',
        hasDocument: true
      },
      {
        id: 'AN003',
        title: 'Office Renovation Complete',
        description: 'Our new office space is ready. Check out the upgraded facilities!',
        date: new Date(2026, 1, 20),
        priority: 'normal',
        type: 'event',
        department: 'Engineering',
        hasDocument: false
      }
    ];

    const data: DashboardData = {
      user,
      holidays,
      events,
      taskProgress,
      approvals,
      notifications,
      announcements,
      unreadNotificationCount: 2,
      pendingApprovalsCount: 2
    };

    this.dashboardData.set(data);
  }

  /**
   * Simulates approval action
   */
  approveRequest(approvalId: string): void {
    const data = this.dashboardData();
    if (data) {
      const approval = data.approvals.find(a => a.id === approvalId);
      if (approval) {
        approval.status = 'approved';
        this.dashboardData.set({ ...data });
      }
    }
  }

  /**
   * Simulates rejection action
   */
  rejectRequest(approvalId: string): void {
    const data = this.dashboardData();
    if (data) {
      const approval = data.approvals.find(a => a.id === approvalId);
      if (approval) {
        approval.status = 'rejected';
        this.dashboardData.set({ ...data });
      }
    }
  }

  /**
   * Mark notification as read
   */
  markNotificationAsRead(notificationId: string): void {
    const data = this.dashboardData();
    if (data) {
      const notification = data.notifications.find(n => n.id === notificationId);
      if (notification && !notification.isRead) {
        notification.isRead = true;
        data.unreadNotificationCount = Math.max(0, data.unreadNotificationCount - 1);
        this.dashboardData.set({ ...data });
      }
    }
  }
}
