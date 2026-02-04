import { Injectable } from '@angular/core';
import { Leave, LeaveBalance } from '../models/models';

@Injectable({ providedIn: 'root' })
export class LeaveService {
  // Mock leave balance for current employee
  private balance: LeaveBalance[] = [
    { type: 'annual', total: 20, used: 8, available: 12 },
    { type: 'sick', total: 10, used: 2, available: 8 },
    { type: 'casual', total: 8, used: 1, available: 7 }
  ];

  // Mock leave requests
  private leaves: Leave[] = [
    {
      id: 'L001',
      employeeId: 'E999',
      employeeName: 'Mock Employee',
      type: 'annual',
      fromDate: '2025-11-10',
      toDate: '2025-11-12',
      days: 2,
      reason: 'Vacation',
      status: 'approved',
      appliedDate: '2025-10-20',
      approvedBy: 'Admin'
    },
    {
      id: 'L002',
      employeeId: 'E999',
      employeeName: 'Mock Employee',
      type: 'sick',
      fromDate: '2026-01-15',
      toDate: '2026-01-15',
      days: 1,
      reason: 'Fever',
      status: 'pending',
      appliedDate: '2026-01-14'
    }
  ];

  // Mock all leave requests (for admin)
  private allLeaves: Leave[] = [
    ...this.leaves,
    {
      id: 'L003',
      employeeId: 'E001',
      employeeName: 'Alice Johnson',
      type: 'annual',
      fromDate: '2026-02-05',
      toDate: '2026-02-10',
      days: 5,
      reason: 'Summer trip',
      status: 'pending',
      appliedDate: '2026-01-20'
    },
    {
      id: 'L004',
      employeeId: 'E002',
      employeeName: 'Bob Smith',
      type: 'casual',
      fromDate: '2026-02-15',
      toDate: '2026-02-15',
      days: 1,
      reason: 'Personal work',
      status: 'approved',
      appliedDate: '2026-01-15',
      approvedBy: 'Admin'
    }
  ];

  getBalance(): LeaveBalance[] {
    return this.balance;
  }

  getEmployeeLeaves(employeeId: string): Leave[] {
    return this.leaves.filter(l => l.employeeId === employeeId);
  }

  getAllLeaves(): Leave[] {
    return this.allLeaves;
  }

  applyLeave(leave: Omit<Leave, 'id' | 'appliedDate' | 'status'>): Leave {
    const newLeave: Leave = {
      ...leave,
      id: 'L' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    this.leaves.push(newLeave);
    this.allLeaves.push(newLeave);
    return newLeave;
  }

  updateLeaveStatus(leaveId: string, status: 'approved' | 'rejected', approvedBy?: string): void {
    const leave = this.allLeaves.find(l => l.id === leaveId);
    if (leave) {
      leave.status = status;
      if (approvedBy) leave.approvedBy = approvedBy;
    }
  }
}
